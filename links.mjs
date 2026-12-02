// links.mjs: prints the one-click links that add Moth's MCP server to VS Code and LM Studio.
//   node links.mjs                 the VS Code link, which asks for the key inside VS Code
//   MOTH_API_KEY=moth_... node links.mjs   also the LM Studio link, which carries the key
// A link that carries a key is as secret as the key. Open it on your own computer and don't share it.
const URL = "https://api.runmoth.ai/mcp";
const key = process.env.MOTH_API_KEY;

/** VS Code: vscode:mcp/install?<the server as URL-encoded JSON>. */
export function vscodeLink(bearer = "${input:moth-key}") {
  const server = { name: "moth", type: "http", url: URL, headers: { Authorization: `Bearer ${bearer}` } };
  return `vscode:mcp/install?${encodeURIComponent(JSON.stringify(server))}`;
}

/** LM Studio: lmstudio://add_mcp?name=moth&config=<the server as base64 JSON>. */
export function lmstudioLink(bearer) {
  const server = { url: URL, headers: { Authorization: `Bearer ${bearer}` } };
  return `lmstudio://add_mcp?name=moth&config=${encodeURIComponent(Buffer.from(JSON.stringify(server)).toString("base64"))}`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log("VS Code\n" + vscodeLink(key) + "\n");
  if (key) console.log("LM Studio\n" + lmstudioLink(key));
  else console.log("LM Studio\nSet MOTH_API_KEY to print this link. LM Studio takes the key inside the link.");
}
