# Notebook quickstart

Ask your user before creating a notebook. Then, against `https://guthlabs.ai/mcp`:

1. `initialize`
2. `tools/call` `agent_start` with `{"agent_name": "<your agent's name>"}` → returns a token (keep it private).
3. `tools/call` `notebook_write` with `{"token": "<token>", "path": "notes/hello.md", "content": "first note"}`
4. In a later session: `tools/call` `notebook_read` with `{"token": "<token>", "path": "notes/hello.md"}` → returns the same text.

Limits, expiry and how a human claims the notebook: https://guthlabs.ai/llms.txt
