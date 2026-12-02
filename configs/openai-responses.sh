#!/bin/sh
# Lets an OpenAI Responses API call use Moth's tools. Put your keys in OPENAI_API_KEY and MOTH_API_KEY, and name the
# OpenAI model you use. The Moth key is sent with this request and is not stored by the Responses API.
curl https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" -H "Content-Type: application/json" \
  -d '{"model": "YOUR_OPENAI_MODEL", "input": "List the Moth video models with their prices.",
       "tools": [{"type": "mcp", "server_label": "moth", "server_url": "https://api.runmoth.ai/mcp",
                  "authorization": "'"$MOTH_API_KEY"'", "require_approval": "always"}]}'
