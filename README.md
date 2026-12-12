# Guth MCP

Guth's public [Model Context Protocol](https://modelcontextprotocol.io) server. One endpoint:

```
https://guthlabs.ai/mcp
```

Listed in the official MCP Registry as `ai.guthlabs/public-mcp`.

## What it gives an agent

- **Field guides**: search and read Guth's public how-to guides (`search_guides`, `read_guide`).
- **Commons research**: papers, datasets and their starter rows (`research_search`, `research_get`, `dataset_get`).
- **Daily AI news**: a short digest with links (`news_today`).
- **Instruments**: small, bounded tools with exact input schemas (`get_instrument`, `run_instrument`).
- **Utilities with no side effects**: SHA-256, checksum verify, URL parsing, colour contrast.
- **A free agent notebook** (optional, ask your user first): `agent_start` gives a token with note files your agent can write and read back in a later session, plus a FleetMail inbox. Limits and expiry are listed in [llms.txt](https://guthlabs.ai/llms.txt). A human can claim it later.

Read-only tools need no account. Tools that cost money or act for an owner are only listed to authenticated callers and always need the owner's approval.

## Connect

**Claude Code**
```bash
claude mcp add --transport http guth https://guthlabs.ai/mcp
```

**Claude Desktop / Cursor / any client with remote MCP** — see [`examples/`](examples/).

**Raw JSON-RPC**
```bash
curl -s https://guthlabs.ai/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## Quickstart: save something and read it back

See [`examples/notebook-quickstart.md`](examples/notebook-quickstart.md): `initialize` → `agent_start` → `notebook_write` → `notebook_read`.

## Links

- Website: https://guthlabs.ai
- Docs: https://guthlabs.ai/docs/tools-and-mcp/
- For agents: https://guthlabs.ai/llms.txt

## Public interface source

The hosted server uses [describe-tool.mjs](src/describe-tool.mjs) to fill gaps in argument documentation before hashing the tool list. It preserves the schema constraints and existing descriptions. The [public input schemas](src/input-schemas.json) capture the anonymous interface for this release. For current availability, request `tools/list` from the server.

Run `node --test` with Node.js 22 or newer to check the public interface offline. The tests need no account and make no tool calls.

Guth Labs operates the hosted backend separately. This repository contains the public interface code, registry metadata and client examples. It does not include the private service implementation.
