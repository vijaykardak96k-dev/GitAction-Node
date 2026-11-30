const http = require("node:http");

const PORT = process.env.PORT || 3000;

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>DevOps CI/CD Dashboard</title>
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: Arial, sans-serif;
  background: #0b1120;
  color: #e5e7eb;
  padding: 35px 18px;
}

.container { max-width: 1050px; margin: auto; }

header { text-align: center; margin-bottom: 35px; }

header h1 { font-size: 30px; color: #fff; margin-bottom: 10px; }

header p { color: #94a3b8; line-height: 1.6; }

.status {
  display: inline-block;
  background: #064e3b;
  color: #6ee7b7;
  padding: 7px 13px;
  border-radius: 20px;
  font-size: 12px;
  margin-bottom: 15px;
}

.section-title {
  font-size: 18px;
  margin: 28px 0 15px;
  color: #cbd5e1;
}

.flow {
  display: grid;
  grid-template-columns: 1fr 35px 1fr 35px 1fr;
  align-items: center;
  gap: 8px;
}

.card {
  background: #151f32;
  border: 1px solid #29374d;
  border-radius: 12px;
  padding: 20px 14px;
  text-align: center;
  min-height: 135px;
}

.card h3 { color: #fff; font-size: 15px; margin: 12px 0 8px; }
.card p { color: #94a3b8; font-size: 12px; line-height: 1.6; }

.icon { font-size: 30px; }

.arrow { text-align: center; font-size: 24px; color: #38bdf8; }

.registries {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.registry {
  background: #151f32;
  border: 1px solid #29374d;
  border-radius: 12px;
  padding: 20px 12px;
  text-align: center;
}

.registry h3 { margin: 10px 0; font-size: 15px; }
.registry p { color: #94a3b8; font-size: 12px; }

.tag {
  display: inline-block;
  margin-top: 12px;
  padding: 5px 9px;
  border-radius: 5px;
  background: #064e3b;
  color: #6ee7b7;
  font-size: 11px;
}

.jobs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.job {
  background: #151f32;
  border: 1px solid #29374d;
  border-radius: 10px;
  padding: 17px 12px;
}

.job small { color: #38bdf8; font-weight: bold; }
.job h3 { font-size: 14px; margin: 10px 0; }
.job p { color: #94a3b8; font-size: 12px; line-height: 1.5; }

.info {
  background: #151f32;
  border: 1px solid #29374d;
  border-radius: 12px;
  padding: 20px;
  margin-top: 25px;
}

.info h3 { margin-bottom: 12px; }
.info p { color: #94a3b8; font-size: 13px; line-height: 1.8; }

footer {
  text-align: center;
  color: #64748b;
  font-size: 12px;
  margin-top: 35px;
}

@media(max-width: 700px) {
  .flow { grid-template-columns: 1fr; }
  .arrow { transform: rotate(90deg); }
  .registries { grid-template-columns: 1fr; }
  .jobs { grid-template-columns: repeat(2, 1fr); }
}

@media(max-width: 400px) {
  .jobs { grid-template-columns: 1fr; }
}
</style>
</head>
<body>
<div class="container">

<header>
  <div class="status">? CI/CD ARCHITECTURE OVERVIEW</div>
  <h1>Node.js Multi-Registry Deployment</h1>
  <p>Build once. Push to three container registries. Deploy to AWS EC2.</p>
</header>

<h2 class="section-title">01 / CI/CD Architecture</h2>

<div class="flow">
  <div class="card">
    <div class="icon">??</div>
    <h3>GitHub Repository</h3>
    <p>Node.js source code<br>Dockerfile<br>GitHub Actions workflow</p>
  </div>

  <div class="arrow">?</div>

  <div class="card">
    <div class="icon">??</div>
    <h3>GitHub Actions</h3>
    <p>Ubuntu cloud runner<br>Build Docker image once<br>Save image artifact</p>
  </div>

  <div class="arrow">?</div>

  <div class="card">
    <div class="icon">??</div>
    <h3>Container Registries</h3>
    <p>Publish the same image<br>with latest and commit tags</p>
  </div>
</div>

<h2 class="section-title">02 / Docker Image Distribution</h2>

<div class="registries">
  <div class="registry">
    <div class="icon">??</div>
    <h3>Docker Hub</h3>
    <p>docker.io / gitaction-node</p>
    <span class="tag">Image Registry</span>
  </div>

  <div class="registry">
    <div class="icon">??</div>
    <h3>GitHub Container Registry</h3>
    <p>ghcr.io / gitaction-node</p>
    <span class="tag">Image Registry</span>
  </div>

  <div class="registry">
    <div class="icon">??</div>
    <h3>Amazon ECR</h3>
    <p>AWS Elastic Container Registry</p>
    <span class="tag">Image Registry</span>
  </div>
</div>

<h2 class="section-title">03 / Independent GitHub Actions Jobs</h2>

<div class="jobs">
  <div class="job">
    <small>JOB 01</small>
    <h3>Build Image</h3>
    <p>Build Docker image on GitHub runner and upload artifact.</p>
  </div>

  <div class="job">
    <small>JOB 02</small>
    <h3>Docker Hub + GHCR</h3>
    <p>Download artifact, authenticate and push to both registries.</p>
  </div>

  <div class="job">
    <small>JOB 03</small>
    <h3>AWS ECR</h3>
    <p>Download the same artifact and push to Amazon ECR.</p>
  </div>

  <div class="job">
    <small>JOB 04</small>
    <h3>EC2 Deployment</h3>
    <p>SSH into EC2, pull Docker Hub image and run container.</p>
  </div>
</div>

<h2 class="section-title">04 / Final Deployment</h2>

<div class="flow" style="grid-template-columns: 1fr 35px 1fr;">
  <div class="card">
    <div class="icon">??</div>
    <h3>Docker Hub</h3>
    <p>EC2 pulls the versioned image using its commit SHA tag.</p>
  </div>

  <div class="arrow">?</div>

  <div class="card">
    <div class="icon">???</div>
    <h3>AWS EC2</h3>
    <p>Docker container: node-app<br>Application port: 3000<br>Restart policy: unless-stopped</p>
  </div>
</div>

<div class="info">
  <h3>Why this architecture?</h3>
  <p>
    • Build once and reuse the same image across registries.<br>
    • Keep image building away from the EC2 server.<br>
    • Separate jobs allow independent reruns.<br>
    • Use commit SHA tags for version tracking.<br>
    • Automate deployment through SSH.
  </p>
</div>

<footer>
  Node.js + Docker + GitHub Actions + Docker Hub + GHCR + AWS ECR + EC2
  <br><br>
  CI/CD Pipeline Architecture Demonstration
</footer>

</div>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "healthy" }));
  }

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(\`CI/CD Dashboard running on port \${PORT}\`);
});
