// Local web server for the project (Node standard library only – nothing to install).
//   node server.mjs          → http://localhost:8080/
//   node server.mjs 4173     → other port (used by the tests)
// 1. Serves the website files (HTML, CSS, JS, JSON, WebP, SVG).
// 2. Mock API endpoint: POST /api/contact accepts the contact form as JSON and answers with JSON,
//    so the form's success and error handling can be tested before the real back end exists.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.argv[2] || process.env.PORT || 8080);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".avif": "image/avif",
  ".jpg": "image/jpeg", ".png": "image/png", ".xml": "application/xml", ".txt": "text/plain",
};

function sendJSON(res, status, body) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}

function mockContact(req, res) {
  let raw = "";
  req.on("data", (chunk) => { raw += chunk; if (raw.length > 10_000) req.destroy(); });
  req.on("end", () => {
    let data;
    try { data = JSON.parse(raw); } catch { return sendJSON(res, 400, { ok: false, error: "Body must be JSON" }); }
    const errors = {};
    if (!String(data.name || "").trim()) errors.name = "required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email || ""))) errors.email = "invalid";
    if (String(data.message || "").trim().length < 10) errors.message = "too short";
    if (Object.keys(errors).length) return sendJSON(res, 422, { ok: false, errors });
    // Nothing is stored or e-mailed: this is only a test endpoint.
    sendJSON(res, 201, { ok: true, id: Date.now(), received: new Date().toISOString() });
  });
}

http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (url === "/api/contact") {
    if (req.method === "POST") return mockContact(req, res);
    return sendJSON(res, 405, { ok: false, error: "Use POST" });
  }
  const file = path.join(ROOT, url.endsWith("/") ? url + "index.html" : url);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404, { "content-type": TYPES[".html"] });
    return res.end(fs.readFileSync(path.join(ROOT, "404.html")));
  }
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`Livigno website: http://localhost:${PORT}/`));
