<p align="center">
  <img src="banner.png" alt="Trello MCP Server" width="700">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node.js-18+-green?logo=node.js" alt="Node.js">
  <img src="https://img.shields.io/badge/Status-AI%20Ready-brightgreen" alt="Status: AI Ready">
  <img src="https://img.shields.io/badge/Tools-147-orange" alt="Tools: 147">
  <img src="https://img.shields.io/badge/API%20Cost-$0-success" alt="API Cost: $0">
</p>

# Trello MCP Server — The Most Complete Trello Integration for AI

> **Why this project?** While several Trello MCP servers exist, none of them cover the full API surface. This project was built to change that — **147 tools** mapped 1:1 to the Trello REST API, giving AI assistants complete control over boards, cards, lists, members, organizations, and more.

## Quick Start

### 1. Get your Trello API credentials

Go to the [Trello Power-Up Admin](https://trello.com/power-ups/admin/) portal:
1. Click **New** → fill in any app name → **Create**.
2. Copy your **API Key**.
3. Click the **Token** link next to the key → **Allow** → copy the generated **API Token**.

### 2. Add to your MCP client

Paste this into your client's MCP configuration (Claude Desktop, Cursor, Windsurf, etc.):

```json
{
  "mcpServers": {
    "trello": {
      "command": "npx",
      "args": ["-y", "trello-mcp-complete@latest"],
      "env": {
        "TRELLO_API_KEY": "<your-api-key>",
        "TRELLO_API_TOKEN": "<your-api-token>"
      }
    }
  }
}
```

Restart your client. Done.

---

## API Coverage

| Category | Tools | Description |
|---|---|---|
| **Boards** | 22 | Create, read, update, delete boards. Manage members, memberships, stars, tags, plugins, custom fields. |
| **Lists** | 14 | Full list lifecycle. Move cards between lists, archive, reorder, subscribe. |
| **Cards** | 27 | Complete card management. Attachments, stickers, custom fields, labels, members. |
| **Checklists** | 12 | Create/update/delete checklists and individual checklist items on cards. |
| **Labels** | 7 | Board-level label CRUD. Assign and remove labels by color or name. |
| **Actions & Comments** | 12 | Add comments, read action history, get related boards/cards/members per action. |
| **Members** | 14 | Query member profiles, boards, cards, notifications, organizations, saved searches. |
| **Organizations** | 21 | Full workspace management. Members, exports, tags, billing, plugin data. |
| **Notifications** | 11 | Read, update, and bulk-mark notifications as read. |
| **Reactions** | 5 | Add, remove, and list emoji reactions on comments. |
| **Search** | 2 | Full-text search across boards, cards, members, and organizations. |
| | **147 total** | |

---

## Tool Management

With 147 tools available, you probably don't need all of them active at once. Most MCP clients (Claude Desktop, Cursor, etc.) let you **enable/disable individual tools** through their UI — keep the ones you use daily active and disable the rest to save context window tokens.

---

## For Contributors

### Local development

```bash
git clone https://github.com/doITmagic/trello-mcp-complete.git
cd trello-mcp-complete
npm install
npm run build
```

### Run tests

```bash
npm test
```

### Install globally for local testing

```bash
npm install -g .
```

Then configure your MCP client to use the local command:

```json
{
  "mcpServers": {
    "trello": {
      "command": "trello-mcp-complete",
      "env": {
        "TRELLO_API_KEY": "<your-api-key>",
        "TRELLO_API_TOKEN": "<your-api-token>"
      }
    }
  }
}
```

---

## Tech Stack

- **TypeScript** — Type-safe implementation
- **Node.js** — Runtime
- **@modelcontextprotocol/sdk** — MCP protocol handling
- **axios** — HTTP client for Trello REST API
- **Jest** — Testing framework

## More from doITmagic

| Project | Description |
|---|---|
| [RagCode MCP](https://github.com/doITmagic/rag-code-mcp) | Privacy-first MCP server for semantic code navigation. Dramatically reduces token usage and speeds up AI-assisted development by giving agents precise, context-aware code access. |
| [AI Agent Skills](https://github.com/doITmagic/ai-agent-skills) | A curated collection of reusable skills and workflows for AI coding agents. |

## License

MIT — see [LICENSE](LICENSE) for details.

---

<p align="center">
  Built by <a href="https://github.com/doITmagic">doITmagic</a>
</p>
