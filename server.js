const http = require("node:http");

const PORT = Number(process.env.PORT) || 3000;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DevOps CI/CD Dashboard</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #0b1120; color: #f8fafc; margin: 0; padding: 40px 20px; text-align: center; }
    .wrap { max-width: 720px; margin: auto; }
    .badge { display: inline-block; background: #064e3b; color: #6ee7b7; padding: 4px 12px; border-radius: 99px; font-size: 12px; font-weight: 600; }
    h1 { font-size: 28px; margin: 16px 0 8px; }
    p { color: #94a3b8; margin-bottom: 32px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 20px; }
    .card h3 { margin: 0 0 6px; font-size: 16px; color: #38bdf8; }
    .card span { font-size: 13px; color: #cbd5e1; }
  </style>
</head>
<body>
  <div class="wrap">
    <span class="badge">● GITOPS PIPELINE ACTIVE</span>
    <h1>Node.js Multi-Registry GitOps</h1>
    <p>Build once, push to registries, and sync to EKS via Helm &amp; ArgoCD.</p>
    <div class="grid">
      <div class="card"><h3>1. GitHub</h3><span>App, Dockerfile &amp; Helm Chart</span></div>
      <div class="card"><h3>2. Registries</h3><span>Docker Hub · GHCR · AWS ECR</span></div>
      <div class="card"><h3>3. ArgoCD</h3><span>Auto-sync to Amazon EKS</span></div>
    </div>
  </div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok" }));
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
