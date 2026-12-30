---
title: AI assistants
description: Connect Claude, ChatGPT, Cursor, VS Code or another AI assistant to CommunityDragon, so it looks things up in the real game files.
order: 72
---

# AI assistants

An AI assistant knows an old patch by heart at best, and it likes to invent paths of files. Connect it to CommunityDragon and it looks things up in the files of the patch you mean: numbers, texts, pictures, sounds, 3D models and this documentation. It is free, and you need no key and no account.

The address is:

```text
https://www.communitydragon.org/mcp
```

It speaks the [Model Context Protocol](https://modelcontextprotocol.io/), which most assistants understand.

## Connect it

| Assistant | How |
| --- | --- |
| Claude | Settings → Connectors → Add custom connector, and paste the address. [Claude's own page about it](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) |
| Claude Code | `claude mcp add --transport http communitydragon https://www.communitydragon.org/mcp` |
| Codex | `codex mcp add communitydragon --url https://www.communitydragon.org/mcp` |
| ChatGPT | Turn on developer mode, add a custom MCP server with this address, and choose no authentication. [OpenAI's page about it](https://developers.openai.com/api/docs/guides/developer-mode) |
| Cursor | The first example below, in `.cursor/mcp.json` |
| VS Code | The second example, in `.vscode/mcp.json` |

For Cursor, and many others that have a file with `mcpServers`:

```json
{
  "mcpServers": {
    "communitydragon": { "url": "https://www.communitydragon.org/mcp" }
  }
}
```

For VS Code:

```json
{
  "servers": {
    "communitydragon": { "type": "http", "url": "https://www.communitydragon.org/mcp" }
  }
}
```

## What you can ask

- "What does Ahri's Q do on the test server, and what did it do in 13.1?"
- "Which champions got weaker in this patch?"
- "Write a page that shows all Star Guardian skins with their splash arts."
- "Where are the icons of VALORANT's ranks?"
- "Show Elementalist Lux in 3D on my page."
- "Which TFT items give attack speed, and how much?"

If the assistant answers without looking, say "use CommunityDragon".

## What it can do

It can only read. These are its tools:

| Tool | What it does |
| --- | --- |
| `look_up` | Finds a champion, ability, item, rune, augment, skin, trait, agent, weapon, fighter, move or card by its name, and returns its finished entry with real numbers and its picture |
| `what_changed` | What a patch changed, or every patch that changed one thing |
| `versions` | The versions of each game, and which one is live |
| `find_files` | Finds files of a version by words in their path |
| `list_folder` | What is in a folder |
| `read_json` | A part of a JSON file, however big the file is |
| `search_text` | Finds a text inside the files of the newest version of a game |
| `search_docs`, `read_docs` | These pages |

It covers League of Legends, TFT, VALORANT, 2XKO and Legends of Runeterra, in every version and language we have. Finished entries start at [11.1 for League](league/ability-numbers.md); older patches have only their files.

> [!NOTE]
> Assistants still make mistakes with what they read. Check numbers that matter in the file the assistant names: every answer has its address.

## In your own program

Any MCP library works, with streamable HTTP as the transport. The server keeps no sessions, so you can also send one request without a library:

```bash
curl https://www.communitydragon.org/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc": "2.0", "id": 1, "method": "tools/call",
       "params": {"name": "look_up", "arguments": {"name": "trinity force", "version": "14.1"}}}'
```

For a program that knows what it wants, the [files themselves](league/README.md) and the [short links](cdn.md) are faster.

- An answer has at most about 20 KB. When there is more, it says how to ask for the rest.
- More than about 15 requests per second get `429`. Wait a moment and try again.
- We write down which tool was used and how long it took, not what was asked.

## Without a connection

An assistant that can only open pages can start at [llms.txt](https://www.communitydragon.org/llms.txt), a list of these pages. Each of them is there as Markdown too, with `.md` behind its address.
