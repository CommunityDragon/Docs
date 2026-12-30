---
title: AI 助手
description: 把 Claude、ChatGPT、Cursor、VS Code 等 AI 助手接入 CommunityDragon，让它直接查询真实的游戏文件。
order: 72
---

# AI 助手

AI 助手最多记得某个旧版本，还常常编造文件路径。把它接入 CommunityDragon，它就能在你指定版本的文件里查询：数值、文本、图片、音频、3D 模型，以及这份文档。完全免费，不需要密钥，也不需要账号。

地址是：

```text
https://www.communitydragon.cn/mcp
```

它使用大多数助手都支持的 [MCP 协议](https://modelcontextprotocol.io/)。

## 接入方法

| 助手 | 方法 |
| --- | --- |
| Cherry Studio、Trae 等 | 在 MCP 设置里添加服务器，类型选“可流式传输的 HTTP”（Streamable HTTP），填入上面的地址 |
| Claude Code | `claude mcp add --transport http communitydragon https://www.communitydragon.cn/mcp` |
| Codex | `codex mcp add communitydragon --url https://www.communitydragon.cn/mcp` |
| Claude | 设置 → Connectors → Add custom connector，粘贴地址。[Claude 的官方说明](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) |
| ChatGPT | 打开开发者模式，用这个地址添加自定义 MCP 服务器，身份验证选“无”。[OpenAI 的官方说明](https://developers.openai.com/api/docs/guides/developer-mode) |
| Cursor | 把下面第一个例子写进 `.cursor/mcp.json` |
| VS Code | 把第二个例子写进 `.vscode/mcp.json` |

Cursor，以及其他使用 `mcpServers` 配置文件的助手：

```json
{
  "mcpServers": {
    "communitydragon": { "url": "https://www.communitydragon.cn/mcp" }
  }
}
```

VS Code：

```json
{
  "servers": {
    "communitydragon": { "type": "http", "url": "https://www.communitydragon.cn/mcp" }
  }
}
```

## 可以问什么

- “测试服里阿狸的 Q 是什么效果？13.1 版本时又是什么？”
- “这个版本削弱了哪些英雄？”
- “写一个网页，展示所有星之守护者皮肤的原画。”
- “无畏契约的段位图标在哪里？”
- “在我的网页上用 3D 展示大元素使拉克丝。”
- “云顶之弈里哪些装备加攻击速度，加多少？”

如果助手没有查询就直接回答，请告诉它“用 CommunityDragon 查”。

## 它能做什么

它只能读取。工具如下：

| 工具 | 作用 |
| --- | --- |
| `look_up` | 按名称查找英雄、技能、装备、符文、海克斯、皮肤、羁绊、武器、招式或卡牌，返回带真实数值和图片的完整条目 |
| `what_changed` | 某个版本改了什么，或者某个英雄、装备等在哪些版本里改过 |
| `versions` | 每个游戏有哪些版本，正式服是哪一个 |
| `find_files` | 用路径里的词查找某个版本的文件 |
| `list_folder` | 列出文件夹的内容 |
| `read_json` | 读取 JSON 文件的一部分，文件再大也可以 |
| `search_text` | 在英雄联盟和云顶之弈的文件里搜索文本 |
| `search_docs`、`read_docs` | 搜索和阅读这份文档 |

它支持英雄联盟、云顶之弈、无畏契约、2XKO 和符文大地传说，包括我们收录的所有版本和语言。英雄联盟的完整条目[从 11.1 开始](league/ability-numbers.md)，更早的版本只有文件。

> [!NOTE]
> 助手读到了正确的内容，也仍然可能答错。重要的数值请到它给出的文件里核对：每个回答都带有文件地址。

## 在你自己的程序里使用

任何 MCP 库都可以，传输方式选 Streamable HTTP。服务器不保存会话，所以不用库也能直接发送请求：

```bash
curl https://www.communitydragon.cn/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc": "2.0", "id": 1, "method": "tools/call",
       "params": {"name": "look_up", "arguments": {"name": "三相之力", "language": "zh_cn"}}}'
```

如果程序已经知道自己要什么，直接读取[文件](league/README.md)或使用[短链接](cdn.md)会更快。

- 每个回答最多约 20 KB。内容更多时，回答里会说明怎样获取其余部分。
- 每秒超过约 15 个请求会返回 `429`，稍等片刻再试即可。
- 我们只记录使用了哪个工具、用了多长时间，不记录问题内容。

## 不接入也能用

只能打开网页的助手可以从 [llms.txt](https://www.communitydragon.cn/llms.txt) 开始，它列出了所有文档页面。每个页面都有 Markdown 版本，在地址后面加 `.md` 即可。
