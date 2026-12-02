#!/bin/sh
# Adds Moth's MCP server to Claude Code. Put your key in MOTH_API_KEY first.
# Add --scope user to use Moth in every project. Without it the server is added for the current project only.
claude mcp add --transport http moth https://api.runmoth.ai/mcp \
  --header "Authorization: Bearer $MOTH_API_KEY"
