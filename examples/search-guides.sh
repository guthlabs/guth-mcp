#!/bin/sh
# Search Guth's public field guides (read-only, no account).
curl -s https://guthlabs.ai/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_guides","arguments":{"query":"agent memory"}}}'
