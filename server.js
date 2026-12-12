
const http = require("node:http");
const { URL } = require("node:url");

const PORT = Number(process.env.PORT) || 3000;

// ==========================================
// CI/CD DASHBOARD HTML
// ==========================================

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>DevOps CI/CD Dashboard</title>

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg-base: #070b14;
  --bg-card: rgba(17, 25, 40, 0.85);
  --bg-card-hover: rgba(23, 34, 54, 0.95);
  --border-subtle: rgba(148, 163, 184, 0.14);
  --border-glow: rgba(56, 189, 248, 0.45);
  --text-main: #f1f5f9;
  --text-muted: #94a3b8;
  --accent-sky: #38bdf8;
  --accent-emerald: #10b981;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
  background-color: var(--bg-base);
  background-image:
    radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.12), transparent 55%),
    linear-gradient(rgba(148, 163, 184, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.04) 1px, transparent 1px);
  background-size: 100% 100%, 32px 32px, 32px 32px;
  color: var(--text-main);
  padding: 48px 20px;
  line-height: 1.5;
}

.container { max-width: 1040px; margin: auto; }

header {
  text-align: center;
  margin-bottom: 48px;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.3);
  color: #6ee7b7;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin-bottom: 18px;
}

.pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent-emerald);
  box-shadow: 0 0 8px var(--accent-emerald);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.85); }
}

header h1 {
  font-size: 34px;
  font-weight: 700;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #ffffff 30%, #94a3b8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 10px;
}

header p {
  color: var(--text-muted);
  font-size: 15px;
  max-width: 540px;
  margin: auto;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin: 36px 0 16px;
  color: var(--text-muted);
}

.section-title span {
  color: var(--accent-sky);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.section-title::after {
  content: "";
  flex: 1;
  height: 1px;
  background: var(--border-subtle);
}

.card, .registry, .job, .info {
  background: var(--bg-card);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border-subtle);
  border-radius: 14px;
  transition: transform 0.2s ease, border-color 0.2s ease,
    background 0.2s ease, box-shadow 0.2s ease;
}

.card:hover, .registry:hover, .job:hover {
  transform: translateY(-3px);
  background: var(--bg-card-hover);
  border-color: var(--border-glow);
  box-shadow: 0 12px 28px -10px rgba(2, 6, 23, 0.8);
}

.flow {
  display: grid;
  grid-template-columns: 1fr 40px 1fr 40px 1fr;
  align-items: center;
  gap: 8px;
}

.flow-two {
  display: grid;
  grid-template-columns: 1fr 40px 1fr;
  align-items: center;
  gap: 8px;
}

.card {
  padding: 24px 18px;
  text-align: center;
  min-height: 155px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: rgba(56, 189, 248, 0.08);
  border: 1px solid rgba(56, 189, 248, 0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-bottom: 14px;
}

.card h3 { color: #fff; font-size: 16px; margin-bottom: 8px; font-weight: 600; }
.card p { color: var(--text-muted); font-size: 13px; line-height: 1.65; }

.arrow {
  text-align: center;
  font-size: 20px;
  color: var(--accent-sky);
  opacity: 0.8;
}

.registries {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.registry {
  padding: 24px 16px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.registry::before {
  content: "";
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
}

.registry.docker::before { background: #2496ed; }
.registry.ghcr::before { background: #a855f7; }
.registry.ecr::before { background: #f59e0b; }

.registry .icon-wrap { margin: 0 auto 14px; }
.registry h3 { margin-bottom: 6px; font-size: 16px; color: #fff; }

.mono-path {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: var(--text-muted);
  font-size: 12px;
  background: rgba(15, 23, 42, 0.7);
  padding: 4px 8px;
  border-radius: 6px;
  display: inline-block;
  margin-top: 2px;
}

.tag {
  display: block;
  width: fit-content;
  margin: 14px auto 0;
  padding: 4px 10px;
  border-radius: 6px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.25);
  color: #6ee7b7;
  font-size: 11px;
  font-weight: 500;
}

.jobs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 14px;
}

.job {
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
}

.job-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.job small {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: var(--accent-sky);
  background: rgba(56, 189, 248, 0.1);
  padding: 3px 8px;
  border-radius: 5px;
  font-size: 11px;
  font-weight: 600;
}

.job-check {
  color: var(--accent-emerald);
  font-size: 13px;
}

.job h3 { font-size: 15px; margin-bottom: 8px; color: #fff; }
.job p { color: var(--text-muted); font-size: 12.5px; line-height: 1.6; }

code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11.5px;
  color: #e2e8f0;
  background: rgba(148, 163, 184, 0.12);
  padding: 1px 5px;
  border-radius: 4px;
}

.info {
  padding: 24px;
  margin-top: 32px;
}

.info h3 {
  font-size: 16px;
  margin-bottom: 16px;
  color: #fff;
}

.benefits-list {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px 24px;
}

.benefits-list li {
  color: var(--text-muted);
  font-size: 13.5px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.benefits-list li span {
  color: var(--accent-emerald);
  font-weight: bold;
}

footer {
  text-align: center;
  color: #64748b;
  font-size: 12px;
  margin-top: 44px;
  padding-top: 24px;
  border-top: 1px solid var(--border-subtle);
}

.stack-pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 12px;
}

.stack-pills span {
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid var(--border-subtle);
  color: var(--text-muted);
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 11px;
}

@media(max-width: 768px) {
  .flow, .flow-two { grid-template-columns: 1fr; }
  .arrow { transform: rotate(90deg); padding: 4px 0; }
  .registries { grid-template-columns: 1fr; }
  .jobs { grid-template-columns: repeat(2, 1fr); }
  .benefits-list { grid-template-columns: 1fr; }
}

@media(max-width: 440px) {
  header h1 { font-size: 26px; }
  .jobs { grid-template-columns: 1fr; }
}
</style>
</head>

<body>
<div class="container">

<header>
  <div class="status">
    <span class="pulse-dot"></span>
    DEVSECOPS &amp; GITOPS ARCHITECTURE
  </div>
  <h1>Node.js Multi-Registry GitOps</h1>
  <p>Test, scan, and build once. Push to three registries. Sync to Kubernetes via Helm &amp; ArgoCD.</p>
</header>

<h2 class="section-title"><span>01</span> CI/CD &amp; GitOps Architecture</h2>

<div class="flow">
  <div class="card">
    <div class="icon-wrap">🐙</div>
    <h3>GitHub Repository</h3>
    <p>Node.js app &amp; <code>Dockerfile</code><br><code>helm/</code> chart<br>GitHub Actions workflow</p>
  </div>

  <div class="arrow">→</div>

  <div class="card">
    <div class="icon-wrap">⚙️</div>
    <h3>GitHub Actions</h3>
    <p>ESLint, tests &amp; Trivy scans<br>Build Docker image once<br>Push to 3 registries</p>
  </div>

  <div class="arrow">→</div>

  <div class="card">
    <div class="icon-wrap">🚀</div>
    <h3>ArgoCD + Helm</h3>
    <p>Update <code>helm/values.yaml</code><br>Pull from Docker Hub<br>Sync <code>NodePort</code> service</p>
  </div>
</div>

<h2 class="section-title"><span>02</span> Docker Image Distribution</h2>

<div class="registries">
  <div class="registry docker">
    <div class="icon-wrap">🐳</div>
    <h3>Docker Hub</h3>
    <div class="mono-path">docker.io / gitaction-node</div>
    <span class="tag">Primary Helm Source</span>
  </div>

  <div class="registry ghcr">
    <div class="icon-wrap">🐙</div>
    <h3>GitHub Container Registry</h3>
    <div class="mono-path">ghcr.io / gitaction-node</div>
    <span class="tag">Image Registry</span>
  </div>

  <div class="registry ecr">
    <div class="icon-wrap">☁️</div>
    <h3>Amazon ECR</h3>
    <div class="mono-path">933605931518.dkr.ecr / gitaction-node</div>
    <span class="tag">AWS OIDC Registry</span>
  </div>
</div>

<h2 class="section-title"><span>03</span> GitHub Actions Pipeline Jobs</h2>

<div class="jobs">
  <div class="job">
    <div class="job-header">
      <small>JOB 00</small>
      <span class="job-check">✓</span>
    </div>
    <h3>Code Security</h3>
    <p>Run <code>npm test</code>, ESLint, and Trivy filesystem scan.</p>
  </div>

  <div class="job">
    <div class="job-header">
      <small>JOB 01</small>
      <span class="job-check">✓</span>
    </div>
    <h3>Build Image</h3>
    <p>Build <code>node:22-alpine</code> image once and upload <code>image.tar</code>.</p>
  </div>

  <div class="job">
    <div class="job-header">
      <small>JOB 02</small>
      <span class="job-check">✓</span>
    </div>
    <h3>Image Security</h3>
    <p>Load image artifact and run Trivy vulnerability scan.</p>
  </div>

  <div class="job">
    <div class="job-header">
      <small>JOB 03</small>
      <span class="job-check">✓</span>
    </div>
    <h3>Push Docker Hub</h3>
    <p>Push SHA, version, and <code>latest</code> tags to Docker Hub.</p>
  </div>

  <div class="job">
    <div class="job-header">
      <small>JOB 04</small>
      <span class="job-check">✓</span>
    </div>
    <h3>Push GHCR</h3>
    <p>Authenticate with <code>GITHUB_TOKEN</code> and push to GHCR.</p>
  </div>

  <div class="job">
    <div class="job-header">
      <small>JOB 05</small>
      <span class="job-check">✓</span>
    </div>
    <h3>Push Amazon ECR</h3>
    <p>Assume AWS OIDC role and push image to Amazon ECR.</p>
  </div>

  <div class="job">
    <div class="job-header">
      <small>JOB 06</small>
      <span class="job-check">✓</span>
    </div>
    <h3>Update Helm Values</h3>
    <p>Commit Docker Hub repo &amp; SHA tag to <code>helm/values.yaml</code>.</p>
  </div>
</div>

<h2 class="section-title"><span>04</span> GitOps Deployment</h2>

<div class="flow-two">
  <div class="card">
    <div class="icon-wrap">⛵</div>
    <h3>Helm Chart &amp; Docker Hub</h3>
    <p><code>helm/values.yaml</code> tracks the Docker Hub image and commit SHA tag.</p>
  </div>

  <div class="arrow">→</div>

  <div class="card">
    <div class="icon-wrap">☸️</div>
    <h3>ArgoCD → Kubernetes</h3>
    <p>Templates: <code>deployment.yaml</code> &amp; <code>service.yaml</code><br>Service: <code>NodePort</code> · Port: <code>3000</code> · Probe: <code>/health</code></p>
  </div>
</div>

<div class="info">
  <h3>Why this architecture?</h3>
  <ul class="benefits-list">
    <li><span>✓</span> Tests, ESLint, and Trivy scans run before any image is built or pushed.</li>
    <li><span>✓</span> Build once and distribute the identical image to Docker Hub, GHCR, and ECR.</li>
    <li><span>✓</span> GitOps updates <code>helm/values.yaml</code> with <code>[skip ci]</code> to avoid CI loops.</li>
    <li><span>✓</span> ArgoCD automatically syncs the Helm Deployment and <code>NodePort</code> Service.</li>
    <li><span>✓</span> Commit SHA tags ensure deterministic deployments and easy rollbacks.</li>
    <li><span>✓</span> Zero-dependency Node.js server running as non-root in <code>node:22-alpine</code>.</li>
  </ul>
</div>

<footer>
  <div class="stack-pills">
    <span>Node.js</span>
    <span>Docker</span>
    <span>GitHub Actions</span>
    <span>Trivy</span>
    <span>Docker Hub</span>
    <span>GHCR</span>
    <span>AWS ECR</span>
    <span>Helm</span>
    <span>ArgoCD</span>
    <span>Kubernetes</span>
  </div>
  DevSecOps Multi-Registry &amp; ArgoCD GitOps Pipeline
</footer>

</div>
</body>
</html>
`;

// ==========================================
// SERVER FACTORY
// ==========================================

function createServer() {
  return http.createServer(
    {
      requestTimeout: 15000,
      headersTimeout: 10000,
      keepAliveTimeout: 5000
    },
    (req, res) => {
      // Security headers
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader("X-Frame-Options", "DENY");
      res.setHeader("Referrer-Policy", "no-referrer");

      res.setHeader(
        "Content-Security-Policy",
        "default-src 'none'; style-src 'unsafe-inline'; " +
        "img-src data: https:; font-src data: https:; " +
        "connect-src 'self'; base-uri 'none'; " +
        "frame-ancestors 'none'; form-action 'none'"
      );

      const pathname = new URL(
        req.url,
        "http://localhost"
      ).pathname;

      // Health endpoint
      if (pathname === "/health") {
        if (req.method !== "GET" && req.method !== "HEAD") {
          res.setHeader("Allow", "GET, HEAD");
          res.writeHead(405, {
            "Content-Type": "application/json"
          });

          return res.end(
            JSON.stringify({ error: "Method not allowed" })
          );
        }

        res.writeHead(200, {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store"
        });

        if (req.method === "HEAD") {
          return res.end();
        }

        return res.end(
          JSON.stringify({
            status: "healthy",
            service: "github-actions-node",
            uptime: Math.floor(process.uptime()),
            timestamp: new Date().toISOString()
          })
        );
      }

      // Dashboard endpoint
      if (pathname === "/" || pathname === "/index.html") {
        if (req.method !== "GET" && req.method !== "HEAD") {
          res.setHeader("Allow", "GET, HEAD");
          res.writeHead(405, {
            "Content-Type": "text/plain; charset=utf-8"
          });

          return res.end(
            req.method === "HEAD" ? undefined : "Method Not Allowed"
          );
        }

        res.writeHead(200, {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-cache"
        });

        return res.end(
          req.method === "HEAD" ? undefined : html
        );
      }

      // Unknown route
      res.writeHead(404, {
        "Content-Type": "application/json; charset=utf-8"
      });

      return res.end(
        req.method === "HEAD"
          ? undefined
          : JSON.stringify({ error: "Route not found" })
      );
    }
  );
}

// ==========================================
// PRODUCTION STARTUP
// ==========================================

// Start listening only when executed directly.
// Tests can import createServer() without starting a listener.
if (require.main === module) {
  const server = createServer();

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`CI/CD Dashboard running on port ${PORT}`);
  });

  // Graceful shutdown
  const shutdown = (signal) => {
    console.log(`${signal} received. Shutting down gracefully...`);

    server.close((error) => {
      if (error) {
        console.error("Server shutdown failed:", error);
        process.exitCode = 1;
        return;
      }

      console.log("Server stopped successfully.");
    });
  };

  process.once("SIGTERM", () => shutdown("SIGTERM"));
  process.once("SIGINT", () => shutdown("SIGINT"));
}

// Export for automated testing
module.exports = { createServer };
