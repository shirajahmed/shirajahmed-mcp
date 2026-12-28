# shirajahmed-mcp

[![MCP Endpoint](https://img.shields.io/badge/MCP-Streamable%20HTTP-7c3aed?style=flat-square)](https://shirajahmed.com/api/mcp)
[![Tools](https://img.shields.io/badge/Runnable%20Tools-20-4f46e5?style=flat-square)](#available-tools-20)
[![Directory](https://img.shields.io/badge/Tool%20Directory-58%20Free%20Tools-0ea5e9?style=flat-square)](https://shirajahmed.com/tools)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENSE)

Public, zero-auth, read-only & stateless **Model Context Protocol (MCP)** server connecting AI agents (Claude, Cursor, VS Code, ChatGPT Connectors) to **[shirajahmed.com](https://shirajahmed.com)** — including **20 runnable tools**, **4 MCP resources**, **80 curated projects**, **61 technical guides**, and discovery for all **58 free client-side browser tools**.

- **Live MCP Endpoint:** `https://shirajahmed.com/api/mcp`
- **Discovery Manifest:** `https://shirajahmed.com/.well-known/mcp.json`
- **Transport:** Streamable HTTP (JSON-RPC 2.0)
- **Authentication:** None required (public read-only & stateless)
- **Website & Interactive UIs:** [https://shirajahmed.com/tools](https://shirajahmed.com/tools)

---

## Quick Connect

### Cursor / VS Code / Claude Desktop

Add this to your MCP configuration (`mcp.json` / `claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "shirajahmed-tools": {
      "url": "https://shirajahmed.com/api/mcp"
    }
  }
}
```

### Verify with `curl`

```bash
# Server metadata
curl https://shirajahmed.com/api/mcp

# List all 20 MCP tools
curl -X POST https://shirajahmed.com/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'

# Example tool call
curl -X POST https://shirajahmed.com/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"parse_cron","arguments":{"expression":"*/15 9-17 * * 1-5"}}}'
```

---

## Available Tools (20)

### Portfolio, Projects & Knowledge Discovery (5)

| Tool | Description |
| :--- | :--- |
| `get_profile_summary` | Profile, skills, services, availability, contact details, and site stats for Shiraj Ahmed Laskar. |
| `search_projects` | Search and filter **80 curated projects** (SaaS, AI, Shopify Stores & Apps, React/Next.js, WordPress, Extensions). |
| `search_tools` | Discover any of the **58 free client-side tools** with direct UI and guide URLs. |
| `search_blog` | Search technical essays and **58 step-by-step How-To/FAQ tool guides**. |
| `get_blog_post` | Fetch the full plain-text content of any article or tool guide by slug. |

### Runnable Developer, AI/RAG, SEO & Finance Utilities (15)

| Tool | Description | Interactive UI |
| :--- | :--- | :--- |
| `format_json` | Validate, beautify, or minify JSON payloads. | [Open](https://shirajahmed.com/tools/code-tools/json-formatter) |
| `decode_jwt` | Decode JWT header, claims, `iat`, and `exp` timestamps. | [Open](https://shirajahmed.com/tools/jwt-decoder) |
| `encode_decode` | Base64, URL component, and HTML entity encode/decode. | [Open](https://shirajahmed.com/tools/encoder-decoder) |
| `parse_cron` | Translate 5-field cron expressions into plain English. | [Open](https://shirajahmed.com/tools/cron-parser) |
| `convert_timestamp` | Unix epoch (seconds/ms) ↔ ISO-8601 UTC converter. | [Open](https://shirajahmed.com/tools/timestamp-converter) |
| `generate_id` | Generate cryptographically random UUID v4 or NanoID values. | [Open](https://shirajahmed.com/tools/id-generator) |
| `generate_password` | Generate strong random passwords using `node:crypto`. | [Open](https://shirajahmed.com/tools/password-generator) |
| `convert_text_case` | Convert text to `upper`, `lower`, `title`, `camel`, `snake`, or `kebab`. | [Open](https://shirajahmed.com/tools/case-converter) |
| `count_words` | Count words, characters, sentences, paragraphs & reading time. | [Open](https://shirajahmed.com/tools/word-counter) |
| `estimate_prompt_tokens` | Estimate LLM prompt token counts (~4 chars/token heuristic). | [Open](https://shirajahmed.com/tools/prompt-token-estimator) |
| `chunk_text_for_rag` | Split documents into overlapping chunks for RAG testing. | [Open](https://shirajahmed.com/tools/rag-chunk-visualizer) |
| `calculate_emi` | Calculate monthly loan EMI, total interest, and total repayment. | [Open](https://shirajahmed.com/tools/emi-calculator) |
| `calculate_freelance_rate` | Estimate hourly & day freelance rates from target income. | [Open](https://shirajahmed.com/tools/freelance-rate-calculator) |
| `lookup_http_status` | Look up common HTTP status codes (`200`–`504`). | [Open](https://shirajahmed.com/tools/http-status-codes) |
| `generate_meta_tags` | Generate SEO, OpenGraph, and Twitter Card HTML `<meta>` tags. | [Open](https://shirajahmed.com/tools/meta-tag-generator) |

---

## MCP Resources (4)

| URI | Description |
| :--- | :--- |
| `shiraj://profile` | Developer bio, skills, services, availability, and contact details. |
| `shiraj://tools` | Complete directory of all 58 free online tools. |
| `shiraj://projects` | Structured list of 80 curated portfolio projects. |
| `shiraj://blog` | Index of all 61 technical essays and tool guides. |

---

## Author

- **Shiraj Ahmed Laskar** — Senior Frontend & Full-Stack Web Developer | Shopify & AI Workflow Specialist
- Website: [https://shirajahmed.com](https://shirajahmed.com)
- GitHub: [@shirajahmed](https://github.com/shirajahmed)
- LinkedIn: [linkedin.com/in/shirajahmed](https://www.linkedin.com/in/shirajahmed/)
- Email: `shirajahmedlaskar@gmail.com`

## License

MIT © Shiraj Ahmed Laskar
