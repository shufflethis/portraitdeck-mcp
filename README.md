# PortraitDeck MCP Server

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-shufflethis-portraitdeck-mcp-27b1a374/badge.svg)](https://www.tensorblock.co/mcp/servers/github-shufflethis-portraitdeck-mcp-27b1a374)

Official Model Context Protocol (MCP) server for [PortraitDeck](https://portraitdeck.com), a custom illustrated playing card studio that turns 4 phone photos of family, friends, pets, or teams into playable 54-card 310gsm German black-core linen poker decks shipped across the US and Canada.

Connect directly to the live **Streamable HTTP** endpoint with zero authentication, or run the included zero-dependency Node.js stdio bridge (`index.mjs`) for stdio-only MCP clients.

- **Homepage:** https://portraitdeck.com
- **Live Remote MCP Endpoint:** `https://portraitdeck.com/api/mcp`
- **MCP Discovery Metadata:** https://portraitdeck.com/.well-known/mcp.json
- **OpenAPI 3.1 Spec:** https://portraitdeck.com/openapi.json
- **Universal Commerce Profile:** https://portraitdeck.com/.well-known/ucp

## Quick Connect (Remote Streamable HTTP)

No API key or OAuth setup required for read-only catalog, bulk quotes, gift recommendations, and human-confirmed checkout handoffs.

### Claude Code

```bash
claude mcp add --transport http portraitdeck https://portraitdeck.com/api/mcp
```

### Cursor, VS Code, or Windsurf (`mcp.json`)

```json
{
  "mcpServers": {
    "portraitdeck": {
      "url": "https://portraitdeck.com/api/mcp"
    }
  }
}
```

### Local stdio Bridge (Optional)

For MCP clients that require a local stdio command (Node.js 18+):

```json
{
  "mcpServers": {
    "portraitdeck": {
      "command": "node",
      "args": ["/path/to/portraitdeck-mcp/index.mjs"]
    }
  }
}
```

## Available Tools

| Tool | Read-Only | Description |
| --- | --- | --- |
| `get_catalog` | Yes | Retrieve all PortraitDeck editions (Classic 54-Card Poker, Wedding Bulk, Pet Royalty, Corporate Bulk), 8 illustration styles, 310gsm print specs, and USD pricing tiers. |
| `calculate_quote` | Yes | Calculate exact USD unit pricing, shipping, volume savings, and delivery window (10 to 14 business days) for 1 to 500 decks. |
| `recommend_gift_edition` | Yes | Recommend the highest-fit tabletop gift edition for an occasion (`family`, `friends`, `wedding`, `pet`, `youth-sports-club`, `birthday-holiday`, `corporate`). |
| `prepare_agent_checkout_link` | Human-confirmed | Prepare a pre-configured PortraitDeck studio or gift voucher link (`humanConfirmed: true` required). Never charges automatically; humans always review and pay via Stripe. |
| `list_faqs` | Yes | Return verified PortraitDeck FAQ entries covering free 60-second previews, 310gsm black-core linen stock, pet portraits, photo privacy, and shipping. |

## Verify Live Handshake

```bash
curl -sS -X POST https://portraitdeck.com/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"curl","version":"1.0"}}}'
```

## License

MIT - Operated by FINAL MASTER LLC ([portraitdeck.com](https://portraitdeck.com)).
