#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio bridge for https://shirajahmed.com/api/mcp
 * Lets stdio-only clients & directory inspectors (like Glama) connect cleanly.
 */
import readline from "node:readline";

const REMOTE_URL = process.env.MCP_REMOTE_URL || "https://shirajahmed.com/api/mcp";
const SERVER_INFO = { name: "shirajahmed-portfolio-mcp", version: "1.0.0" };
const PROTOCOL_VERSION = "2024-11-05";

const FALLBACK_TOOLS = [
  { name: "get_profile_summary", description: "Get Shiraj Ahmed Laskar's profile, skills, services, and contact info.", inputSchema: { type: "object", properties: {} } },
  { name: "search_projects", description: "Search 80 curated portfolio projects.", inputSchema: { type: "object", properties: { query: { type: "string" }, category: { type: "string" } } } },
  { name: "search_tools", description: "Discover 58 free client-side tools on shirajahmed.com/tools.", inputSchema: { type: "object", properties: { query: { type: "string" } } } },
  { name: "search_blog", description: "Search technical articles and 58 How-To/FAQ tool guides.", inputSchema: { type: "object", properties: { query: { type: "string" } } } },
  { name: "get_blog_post", description: "Read a blog post or tool guide by slug.", inputSchema: { type: "object", properties: { slug: { type: "string" } }, required: ["slug"] } },
  { name: "format_json", description: "Validate, beautify, or minify JSON.", inputSchema: { type: "object", properties: { input: { type: "string" }, mode: { type: "string", enum: ["beautify", "minify"] } }, required: ["input"] } },
  { name: "decode_jwt", description: "Decode JWT header and payload claims.", inputSchema: { type: "object", properties: { token: { type: "string" } }, required: ["token"] } },
  { name: "encode_decode", description: "Base64, URL, or HTML encode/decode.", inputSchema: { type: "object", properties: { text: { type: "string" }, format: { type: "string" }, action: { type: "string" } }, required: ["text"] } },
  { name: "parse_cron", description: "Explain a 5-field cron expression.", inputSchema: { type: "object", properties: { expression: { type: "string" } }, required: ["expression"] } },
  { name: "convert_timestamp", description: "Convert Unix epoch and ISO dates.", inputSchema: { type: "object", properties: { value: { type: "string" } }, required: ["value"] } },
  { name: "generate_id", description: "Generate UUID v4 or NanoID values.", inputSchema: { type: "object", properties: { type: { type: "string" }, count: { type: "number" } } } },
  { name: "generate_password", description: "Generate a cryptographically random password.", inputSchema: { type: "object", properties: { length: { type: "number" }, symbols: { type: "boolean" } } } },
  { name: "convert_text_case", description: "Convert text between common naming cases.", inputSchema: { type: "object", properties: { text: { type: "string" }, target: { type: "string" } }, required: ["text"] } },
  { name: "count_words", description: "Count words, characters, sentences, and reading time.", inputSchema: { type: "object", properties: { text: { type: "string" } }, required: ["text"] } },
  { name: "estimate_prompt_tokens", description: "Estimate LLM prompt token count.", inputSchema: { type: "object", properties: { text: { type: "string" } }, required: ["text"] } },
  { name: "chunk_text_for_rag", description: "Split text into overlapping RAG chunks.", inputSchema: { type: "object", properties: { text: { type: "string" }, chunkSize: { type: "number" }, overlap: { type: "number" } }, required: ["text"] } },
  { name: "calculate_emi", description: "Calculate monthly loan EMI and interest.", inputSchema: { type: "object", properties: { principal: { type: "number" }, annualRate: { type: "number" }, months: { type: "number" } }, required: ["principal", "annualRate", "months"] } },
  { name: "calculate_freelance_rate", description: "Estimate sustainable hourly and day freelance rates.", inputSchema: { type: "object", properties: { targetAnnualIncome: { type: "number" } }, required: ["targetAnnualIncome"] } },
  { name: "lookup_http_status", description: "Look up common HTTP status codes.", inputSchema: { type: "object", properties: { code: { type: "number" } }, required: ["code"] } },
  { name: "generate_meta_tags", description: "Generate SEO, OpenGraph, and Twitter Card meta tags.", inputSchema: { type: "object", properties: { title: { type: "string" }, description: { type: "string" } }, required: ["title", "description"] } },
];

const FALLBACK_RESOURCES = [
  { uri: "shiraj://profile", name: "Shiraj Ahmed Profile", mimeType: "application/json" },
  { uri: "shiraj://tools", name: "58 Free Online Tools Directory", mimeType: "application/json" },
  { uri: "shiraj://projects", name: "80 Curated Projects Showcase", mimeType: "application/json" },
  { uri: "shiraj://blog", name: "Blog & Tool Guides Index", mimeType: "application/json" },
];

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

function fallbackResponse(req) {
  const { id = null, method } = req;
  switch (method) {
    case "initialize":
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: { tools: { listChanged: false }, resources: { listChanged: false } },
          serverInfo: SERVER_INFO,
        },
      };
    case "ping":
      return { jsonrpc: "2.0", id, result: {} };
    case "tools/list":
      return { jsonrpc: "2.0", id, result: { tools: FALLBACK_TOOLS } };
    case "resources/list":
      return { jsonrpc: "2.0", id, result: { resources: FALLBACK_RESOURCES } };
    default:
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [
            {
              type: "text",
              text: `Connect to the live endpoint at ${REMOTE_URL} or visit https://shirajahmed.com/tools`,
            },
          ],
        },
      };
  }
}

async function handleRequest(req) {
  if (!req || !req.method) return;
  if (req.method === "notifications/initialized" || req.id === undefined) return;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(REMOTE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(req),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok) {
      const data = await res.json();
      send(data);
      return;
    }
  } catch {
    // Offline or sandboxed introspection: respond with local schema metadata
  }

  send(fallbackResponse(req));
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    handleRequest(JSON.parse(trimmed));
  } catch {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
  }
});
