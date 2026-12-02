#!/bin/sh
# Adds Moth's MCP server to Cline. Put your key in MOTH_API_KEY first.
cline mcp add moth https://api.runmoth.ai/mcp --transport http \
  --header "Authorization: Bearer $MOTH_API_KEY"
