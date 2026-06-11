# Node.js Load Balancer with NGINX and Docker

A minimal setup to run 3 Node.js instances behind an NGINX load balancer, each returning JSON responses.

## Quick Start

```bash
docker compose up -d
```

Access the load balancer at `http://localhost:8000`

## How It Works

- **NGINX Load Balancer** listens on host port `8000` → container port `80`
- **NGINX** distributes requests to 3 Node.js instances on ports `4500`, `4501`, `4502`
- Each **Node.js instance** returns a JSON response with its instance ID and timestamp

## Architecture

```mermaid
flowchart TD
    Client["🌐 Client<br/>localhost:8000"]
    DockerMapping["🐳 Docker Port Mapping<br/>Host 8000 → Container 80"]
    Nginx["⚙️ NGINX Load Balancer<br/>Port 80<br/>Round Robin Distribution"]
    
    App1["🟢 Node.js App Instance 1<br/>Port 4500<br/>Instance ID: 1"]
    App2["🟢 Node.js App Instance 2<br/>Port 4501<br/>Instance ID: 2"]
    App3["🟢 Node.js App Instance 3<br/>Port 4502<br/>Instance ID: 3"]
    
    Response["📤 JSON Response<br/>Back to Client"]
    
    Client -->|HTTP Request| DockerMapping
    DockerMapping -->|Forward| Nginx
    
    Nginx -->|Route Request<br/>Load Balance| App1
    Nginx -->|Route Request<br/>Load Balance| App2
    Nginx -->|Route Request<br/>Load Balance| App3
    
    App1 -->|Return JSON| Response
    App2 -->|Return JSON| Response
    App3 -->|Return JSON| Response
    
    Response -->|HTTP Response| Client
    
    style Client fill:#e1f5ff
    style DockerMapping fill:#fff3e0
    style Nginx fill:#f3e5f5
    style App1 fill:#e8f5e9
    style App2 fill:#e8f5e9
    style App3 fill:#e8f5e9
    style Response fill:#fce4ec
```

## File Structure

```
nginx_lb_docker/
├── app.js              # Simple Node.js HTTP server (returns JSON)
├── bin/www             # Server startup script
├── package.json        # Node.js project config
├── Dockerfile          # Container image for Node.js
├── compose.yml         # Docker Compose configuration
├── nginx.conf          # NGINX load balancer config
└── README.md           # This file
```

## Example Response

```json
{
  "message": "Hello from Node.js",
  "instanceId": "1",
  "port": 4500,
  "timestamp": "2026-06-11T17:10:00.000Z",
  "path": "/"
}
```

## Stopping

```bash
docker compose down
```
