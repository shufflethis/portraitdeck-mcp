#!/usr/bin/env node
/**
 * Zero-dependency stdio-to-Streamable-HTTP bridge for the live PortraitDeck MCP Server.
 * Forwards newline-delimited JSON-RPC 2.0 messages to https://portraitdeck.com/api/mcp.
 */

import readline from "node:readline";

const ENDPOINT =
  process.env.PORTRAITDECK_MCP_URL || "https://portraitdeck.com/api/mcp";

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

async function forwardMessage(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error: invalid JSON" },
      }) + "\n"
    );
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(parsed),
    });

    if (res.status === 202 || res.status === 204) {
      return;
    }

    const text = await res.text();
    if (text.trim()) {
      process.stdout.write(text.trim() + "\n");
    }
  } catch (err) {
    if (parsed && Object.prototype.hasOwnProperty.call(parsed, "id")) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: parsed.id,
          error: {
            code: -32000,
            message:
              err instanceof Error ? err.message : "Failed to reach MCP server",
          },
        }) + "\n"
      );
    }
  }
}

rl.on("line", (line) => {
  void forwardMessage(line);
});
