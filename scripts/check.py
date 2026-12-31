#!/usr/bin/env python3
"""Check the documentation. Needs only Python 3.9 or newer.

    python3 scripts/check.py pages     links between pages, anchors, headers, both languages
    python3 scripts/check.py fields    field tables against the live files
    python3 scripts/check.py links     every http address, once, at most 10 per second and site
    python3 scripts/check.py           all three

A field table is checked when this comment stands above it:

    <!-- check v1/items.json [] -->

The first word is the file: `v1/...` is in the client data folder (`zh_cn` for
the pages in zh-CN, `default` for the others), anything else is a path in the
patch folder, and a full address works too. The second is the place in the
file: `.` is the file itself, `[]` every entry of a list, `{}` every value of an
object, so `styles[].slots[]` is each slot of each style. In a table without a
column for the type, only the names are checked.

The same tables are the comments of the types in types/. After a change in one,
run scripts/make_types.py.
"""
import collections
import gzip
import json
import pathlib
import re
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent.parent
PATCH = "https://raw.communitydragon.org/latest/"
CLIENT = PATCH + "plugins/rcp-be-lol-game-data/global/"
TYPES = {"number", "string", "boolean", "object", "array", "null",
         "number[]", "string[]", "object[]", "number[][]", "string[][]"}

# Sites that answer scripts with an error although the page works in a browser.
SKIP = ("https://discord.gg/", "https://www.kookapp.cn/")
# addresses a program sends something to: opening them is refused with 405
POSTED = ("https://www.communitydragon.org/mcp", "https://www.communitydragon.cn/mcp")
# Only the start of an address. There is no page at the address itself.
PREFIXES = {
    "https://explore.communitydragon.org/changes/lol/",
    "https://explore.communitydragon.org/changes/lol/files/",
    "https://explore.communitydragon.org/changes/tft/",
    "https://d28xe8vt774jo5.cloudfront.net/",
}

# Files of this repository.
TYPE_FILES = "https://static.communitydragon.org/types/"

problems = []


def problem(page, text):
    problems.append(f"{page.relative_to(ROOT)}: {text}")


def pages():
    return sorted(p for p in ROOT.rglob("*.md") if ".git" not in p.parts)


def without_code(text):
    return re.sub(r"^ *```.*?^ *```", "", text, flags=re.S | re.M)


# --- requests ---------------------------------------------------------------

PAUSE = 0.1
AT_ONCE = 24
turns = collections.defaultdict(threading.Lock)  # one for each site


def request(url, method="GET"):
    """Status and body. Requests to one site start at least PAUSE seconds apart, also those of several threads."""
    with turns[urllib.parse.urlsplit(url).netloc]:
        time.sleep(PAUSE)
    # Chinese letters in an address go out as a browser sends them.
    url = urllib.parse.quote(url, safe="%/:?#[]@!$&'()*+,;=~")
    headers = {"User-Agent": "cdragon-dev", "Accept-Encoding": "gzip"}
    try:
        with urllib.request.urlopen(
                urllib.request.Request(url, headers=headers, method=method), timeout=60) as answer:
            body = answer.read()
            if answer.headers.get("Content-Encoding") == "gzip":
                body = gzip.decompress(body)
            return answer.status, body
    except urllib.error.HTTPError as error:
        return error.code, b""
    except OSError as error:
        return str(error), b""


# --- pages ------------------------------------------------------------------

def slug(heading):
    """The id GitHub and the website give a heading."""
    text = re.sub(r"!?\[([^\]]*)\]\([^)]*\)", r"\1", heading)
    text = re.sub(r"[`*]", "", text).strip().lower()
    return re.sub(r"[^\w\- ]", "", text).replace(" ", "-")


def anchors(page):
    found = set()
    for heading in re.findall(r"^#{1,6} +(.+?) *$", without_code(page.read_text()), re.M):
        name, n = slug(heading), 0
        while (name if not n else f"{name}-{n}") in found:
            n += 1
        found.add(name if not n else f"{name}-{n}")
    return found


def check_pages():
    for page in pages():
        text = page.read_text()
        head = re.match(r"---\n(.*?)\n---\n", text, re.S)
        for key in ("title", "description", "order"):
            if not head or not re.search(rf"^{key}: \S", head[1], re.M):
                problem(page, f"no {key} at the top")
        for target in re.findall(r"\]\(([^)\s]+)\)", without_code(text)):
            if re.match(r"[a-z]+:", target):
                continue
            path, _, anchor = target.partition("#")
            other = (page.parent / urllib.parse.unquote(path)).resolve() if path else page
            if not other.is_file():
                problem(page, f"link to a missing page: {target}")
            elif anchor and urllib.parse.unquote(anchor) not in anchors(other):
                problem(page, f"link to a missing heading: {target}")

    english = {p.relative_to(ROOT) for p in pages() if "zh-CN" not in p.parts}
    chinese = {p.relative_to(ROOT / "zh-CN") for p in pages() if "zh-CN" in p.parts}
    if chinese:
        for name in sorted(english - chinese):
            problem(ROOT / name, "has no Chinese page")
        for name in sorted(chinese - english):
            problem(ROOT / "zh-CN" / name, "has no English page")


# --- fields -----------------------------------------------------------------

def type_of(value):
    if value is None:
        return "null"
    if isinstance(value, bool):
        return "boolean"
    if isinstance(value, (int, float)):
        return "number"
    if isinstance(value, str):
        return "string"
    if isinstance(value, dict):
        return "object"
    inner = {type_of(entry) for entry in value}
    return inner.pop() + "[]" if len(inner) == 1 else "array"


def entries_at(data, place):
    found = [data]
    for step in re.findall(r"[^.\[\]{}]+|\[\]|\{\}", place):
        if step == "[]":
            found = [entry for part in found for entry in part]
        elif step == "{}":
            found = [entry for part in found for entry in part.values()]
        else:
            found = [part[step] for part in found if step in part]
        found = [part for part in found if part is not None]
    return found


def address(page, file):
    if "://" in file:
        return file
    if not file.startswith("v1/"):
        return PATCH + file
    language = "zh_cn" if page.is_relative_to(ROOT / "zh-CN") else "default"
    return f"{CLIENT}{language}/{file}"


def check_table(page, file, place, rows, load):
    name = f"{file} {place}"
    entries = entries_at(load(address(page, file)), place)
    if not entries:
        return problem(page, f"{name}: nothing there")
    documented = set()
    for row in rows:
        cells = [cell.strip() for cell in re.split(r"(?<!\\)\|", row)[1:-1]]
        if len(cells) == 2:
            for field in re.findall(r"`([^`]+)`", cells[0]):
                documented.add(field)
                if not any(field in entry for entry in entries):
                    problem(page, f"{name}: `{field}` does not exist")
            continue
        declared = {word.strip() for word in cells[1].split(",")}
        optional = "optional" in declared
        declared.discard("optional")
        if not declared <= TYPES:
            problem(page, f"{name}: unknown type in {cells[1]!r}")
        for field in re.findall(r"`([^`]+)`", cells[0]):
            documented.add(field)
            values = [entry[field] for entry in entries if field in entry]
            if not values:
                problem(page, f"{name}: `{field}` does not exist")
                continue
            if optional and len(values) == len(entries):
                print(f"  note: {page.relative_to(ROOT)}: {name}: `{field}` is never missing today")
            elif not optional and len(values) < len(entries):
                problem(page, f"{name}: `{field}` is in {len(values)} of {len(entries)} entries")
            seen = {type_of(value) for value in values}
            if seen - {"array"} and any(kind.endswith("[]") for kind in declared):
                seen.discard("array")  # an empty list next to filled ones
            if declared - seen == {"null"}:
                print(f"  note: {page.relative_to(ROOT)}: {name}: `{field}` is never null today")
            elif seen == {"null"} and "null" in declared:
                print(f"  note: {page.relative_to(ROOT)}: {name}: `{field}` is nothing but null today")
            elif seen != declared:
                problem(page, f"{name}: `{field}` is {sorted(seen)}, the page says {cells[1]}")
    missing = {field for entry in entries for field in entry} - documented
    if missing:
        print(f"  note: {page.relative_to(ROOT)}: {name}: not on the page: {', '.join(sorted(missing))}")


def check_fields():
    files = {}

    def load(url):
        if url not in files:
            status, body = request(url)
            if status != 200:
                sys.exit(f"{url}: {status}")
            files[url] = json.loads(body)
        return files[url]

    count = 0
    for page in pages():
        for file, place, table in re.findall(
                r"<!-- check (\S+) (\S+) -->\s*\n((?:\|.*\n?)+)", page.read_text()):
            check_table(page, file, place, table.strip().split("\n")[2:], load)
            count += 1
        if len(re.findall("<!-- check ", page.read_text())) != len(re.findall(
                r"<!-- check \S+ \S+ -->\s*\n\|", page.read_text())):
            problem(page, "a check comment without a table under it")
    print(f"{count} field tables")


# --- links ------------------------------------------------------------------

def check_links():
    where = {}
    for page in pages():
        for url in re.findall(r"https?://[^\s\"'`<>|()\\]+", page.read_text()):
            url = url.rstrip(".,;:。，；：、）").split("#")[0]
            if not re.search(r"[{}$…*]|\.\.\.", url) and not url.startswith(SKIP) and url not in PREFIXES:
                where.setdefault(url, page)
    print(f"{len(where)} addresses")

    def status_of(url):
        if url.startswith(TYPE_FILES):
            return 200 if (ROOT / "types" / url[len(TYPE_FILES):]).exists() else "not in types/:"
        # Folders and pages do not all answer HEAD, so those are fetched.
        big_file = re.search(r"\.\w{2,5}$", urllib.parse.urlsplit(url).path)
        return request(url, "HEAD" if big_file else "GET")[0]

    with ThreadPoolExecutor(AT_ONCE) as pool:
        for (url, page), status in zip(where.items(), pool.map(status_of, where)):
            if status != (405 if url in POSTED else 200):
                problem(page, f"{status} {url}")


if __name__ == "__main__":
    checks = {"pages": check_pages, "fields": check_fields, "links": check_links}
    for name in sys.argv[1:] or checks:
        checks[name]()
    print("\n".join(problems) or "no problems")
    sys.exit(bool(problems))
