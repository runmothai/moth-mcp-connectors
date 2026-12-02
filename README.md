# Moth MCP connectors

Setup files and snippets that add [Moth](https://runmoth.ai)'s MCP server to the AI apps you already use. Once it is
added, the app can ask any Moth chat model, compare models side by side, make a picture, start a video clip or a song,
price a call before it runs and read your balance and usage, all on one Moth balance.

The server lives at one address.

```text
https://api.runmoth.ai/mcp
```

The server itself costs nothing. Each model call costs that model's price on Moth, the same as calling the API.

[Moth Console's Connect page](https://console.runmoth.ai/connect/) shows the same setup for each app, with your key
filled in and a one-click button for VS Code and LM Studio. The files here are for copying by hand or by script.

## Two ways to sign in

- **Sign in with Moth.** Chat apps such as Claude and ChatGPT open Moth Console, where you approve the app once. You
  pick what it may use, its spending limit and how long the connection lasts. There is no key to copy.
- **A Moth API key.** Coding tools send one of your keys with each request as `Authorization: Bearer moth_...`. Make
  the key in [Moth Console](https://console.runmoth.ai) under API keys, give it a spend cap that fits the app, and put
  it in `MOTH_API_KEY`.

```bash
export MOTH_API_KEY=moth_your_key_here
```

## Pick your app

| App | How it signs in | What to use |
|---|---|---|
| [Claude](#claude) | Sign in with Moth | steps below |
| [ChatGPT](#chatgpt) | Sign in with Moth | steps below |
| [Claude Code](#claude-code) | key | `configs/claude-code.sh` |
| [Cursor](#cursor) | key | `configs/cursor.mcp.json` |
| [VS Code](#vs-code) | key | one-click link, or `configs/vscode.mcp.json` |
| [Codex](#codex) | key | `configs/codex.config.toml` |
| [Gemini CLI](#gemini-cli) | key | `configs/gemini.settings.json` |
| [Zed](#zed) | Sign in with Moth | `configs/zed.settings.json` |
| [Cline](#cline) | key | `configs/cline.sh` |
| [Windsurf](#windsurf) | key | `configs/windsurf.mcp_config.json` |
| [LM Studio](#lm-studio) | key | one-click link, or `configs/lmstudio.mcp.json` |
| [OpenAI API](#openai-api) | key | `configs/openai-responses.sh` |
| [Any other app](#any-other-app) | key | the address and one header |

## Claude

Works in Claude on the web and in the desktop app.

1. Open Customize, then Connectors. Some accounts show Plugins in its place.
2. Press Add, then Add custom connector. Name it Moth and paste the address.
3. Keep the sign-in settings Claude detects and press Add.
4. Moth Console opens. Pick what Claude may use and its spending limit, then press Allow.

Claude's Free plan holds one custom connector. On a Team or Enterprise plan, an owner adds the connector for the
organization first. The guide with pictures is [Moth in the Claude app](https://docs.runmoth.ai/guides/claude-app).

## ChatGPT

Works in ChatGPT on the web.

1. Open Plugins and press +, then Add custom MCP server.
2. Name it Moth, paste the address and pick OAuth as the sign-in.
3. Press Create. Moth Console opens. Pick what ChatGPT may use and its limit, then press Allow.

ChatGPT runs paid tools from a custom server only in Business and Enterprise workspaces. On Pro it can read models,
prices, jobs and usage.

## Claude Code

Run this once, with your key in `MOTH_API_KEY`.

```bash
claude mcp add --transport http moth https://api.runmoth.ai/mcp --header "Authorization: Bearer $MOTH_API_KEY"
```

Add `--scope user` to use Moth in every project. `claude mcp list` shows Moth as Connected once the key is accepted.
Or leave the header out and type `/mcp` in Claude Code to sign in with Moth instead.

## Cursor

Add `configs/cursor.mcp.json` to `~/.cursor/mcp.json` for every project, or to `.cursor/mcp.json` inside one project.
It reads the key from `MOTH_API_KEY`, so the key stays out of the file. Then restart Cursor.

```json
{
  "mcpServers": {
    "moth": {
      "url": "https://api.runmoth.ai/mcp",
      "headers": { "Authorization": "Bearer ${env:MOTH_API_KEY}" }
    }
  }
}
```

## VS Code

Open this link on a computer with VS Code. VS Code asks for the key the first time and keeps it in its secret store.

```text
vscode:mcp/install?%7B%22name%22%3A%22moth%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapi.runmoth.ai%2Fmcp%22%2C%22headers%22%3A%7B%22Authorization%22%3A%22Bearer%20%24%7Binput%3Amoth-key%7D%22%7D%7D
```

Or copy `configs/vscode.mcp.json` to `.vscode/mcp.json` in a project.

```json
{
  "inputs": [{ "type": "promptString", "id": "moth-key", "description": "Moth API key", "password": true }],
  "servers": {
    "moth": {
      "type": "http",
      "url": "https://api.runmoth.ai/mcp",
      "headers": { "Authorization": "Bearer ${input:moth-key}" }
    }
  }
}
```

## Codex

Add `configs/codex.config.toml` to `~/.codex/config.toml`. The Codex app, its command line and ChatGPT's desktop app
share that file. `bearer_token_env_var` names the variable that holds your key, so the key stays out of the file.

```toml
[mcp_servers.moth]
url = "https://api.runmoth.ai/mcp"
bearer_token_env_var = "MOTH_API_KEY"
```

## Gemini CLI

Add `configs/gemini.settings.json` to `~/.gemini/settings.json`, with your key in `MOTH_API_KEY`.

```json
{
  "mcpServers": {
    "moth": {
      "httpUrl": "https://api.runmoth.ai/mcp",
      "headers": { "Authorization": "Bearer $MOTH_API_KEY" }
    }
  }
}
```

## Zed

Add `configs/zed.settings.json` to Zed's `settings.json`. With no header, Zed opens Moth Console to sign in, so there
is no key to paste.

```json
{
  "context_servers": {
    "moth": { "url": "https://api.runmoth.ai/mcp" }
  }
}
```

## Cline

Run this once, with your key in `MOTH_API_KEY`.

```bash
cline mcp add moth https://api.runmoth.ai/mcp --transport http --header "Authorization: Bearer $MOTH_API_KEY"
```

## Windsurf

Windsurf's editor is now Devin Desktop. Add `configs/windsurf.mcp_config.json` to `~/.config/devin/mcp_config.json`
with your key in place of `YOUR_MOTH_KEY`, then reload. Keep that file in your home folder and out of any repository.

```json
{
  "mcpServers": {
    "moth": {
      "url": "https://api.runmoth.ai/mcp",
      "headers": { "Authorization": "Bearer YOUR_MOTH_KEY" }
    }
  }
}
```

## LM Studio

LM Studio takes the key inside its one-click link, so make the link on your own computer. It prints a link that starts
with `lmstudio://add_mcp`.

```bash
MOTH_API_KEY=moth_your_key_here node links.mjs
```

A link that carries a key is as secret as the key. Or add `configs/lmstudio.mcp.json` to LM Studio's `mcp.json` with
your key in place of `YOUR_MOTH_KEY`.

## OpenAI API

A Responses API call can use Moth's tools through its `mcp` tool. `configs/openai-responses.sh` is a full request. It
needs `OPENAI_API_KEY` and `MOTH_API_KEY`, and the name of the OpenAI model you use.

```json
{
  "type": "mcp",
  "server_label": "moth",
  "server_url": "https://api.runmoth.ai/mcp",
  "authorization": "YOUR_MOTH_KEY",
  "require_approval": "always"
}
```

## Any other app

Any app that takes a remote MCP server over HTTP works with two values.

- The address, `https://api.runmoth.ai/mcp`
- One header, `Authorization: Bearer` followed by your key

## The tools

| Tool | What it does |
|---|---|
| `list_models` | Lists the models the key can reach, with each one's maker, kind and price |
| `find_models` | Searches the models by kind, maker, name, price, context length and features, or gives one model's full details |
| `estimate_cost` | Prices a call before it is made, and says the balance after it and what the cap leaves. Nothing is charged |
| `get_balance` | Reads the account's balance, the key's cap and what it has spent against it |
| `get_usage` | Adds up the spending over 1 to 30 days, by day and by model, with the latest calls |
| `get_receipt` | Reads one call's or job's receipt, with the model, the tokens or units and what it cost |
| `list_jobs` | Lists the pictures, clips and songs started in the last day, with links for the finished ones |
| `check_job` | Reads a job's status and, once it is done, its download links |
| `set_limit` | Lowers the key's or connection's own cap, or shortens its period. It can never raise one |
| `top_up` | Gives the balance and a link to add credit in Moth Console. Nothing is paid in the chat |
| `ask_model` | Sends a prompt to any chat model and returns the reply, the tokens and what it cost |
| `compare_models` | Sends one prompt to two to four chat models at once and returns the replies side by side, each with its time and cost |
| `generate_image` | Makes a picture and returns it with a download link |
| `start_video` | Starts a video clip and returns its job id and the price held |
| `start_song` | Starts a song and returns its job id and the price held |

Every paid tool takes `max_cost_usd`, the most that call may cost. Moth prices the call first and, if it would cost
more, refuses it and charges nothing.

### Tool sets at sign-in

An app that signs in with Moth gets the tools you allow on the approve page, in three sets.

| Set | Tools | At sign-in |
|---|---|---|
| Read | the first ten tools above, from `list_models` to `top_up` | always on |
| Chat | `ask_model` and `compare_models` | on, and you can turn it off |
| Media | `generate_image`, `start_video` and `start_song` | on, and you can turn it off |

Change a connection's sets, or end it, in Moth Console's Settings under Connected apps. A key may use every tool, within the key's own
cap and model list.

Ask for a tool in plain words in the app's chat, and name Moth so the app reaches for it.

```text
Use moth to ask gemini-3.8-flash for a second opinion on this function, and tell me what the call cost.
```

## Keep it safe

- Give each app its own key with a spend cap, so one app can't spend more than you meant.
- Send `max_cost_usd` with paid calls, so one call can't cost more than you meant.
- Prefer the snippets that read the key from `MOTH_API_KEY`. Where a file must hold the key, keep it in your home
  folder and out of any repository.
- Revoke a key in Moth Console and make a new one if it ever leaks.

## Privacy

Each model call goes through Moth like any other call, so the model's host sees Moth and never you. The app you add the
server to is a different matter. It sees its own conversation, including what Moth's tools send back, under that app's
own policy.

## More

- The full guide is [MCP server](https://docs.runmoth.ai/guides/mcp-server) in Moth Docs.
- [Moth API examples](https://github.com/runmothai/moth-api-examples) calls the API directly.

## Licence

MIT. See `LICENSE`.
