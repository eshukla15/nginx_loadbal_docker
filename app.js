const http = require('http');

// Get instance ID and port from environment
const instanceId = process.env.INSTANCE_ID || 'unknown';
const port = process.env.PORT || 3000;

// Create HTTP server
const server = http.createServer((req, res) => {
    // Set response headers
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');

    // Handle any request
    console.log(`[Instance ${instanceId}] ${req.method} ${req.url}`);

    const response = {
        message: 'Hello from Node.js',
        instanceId: instanceId,
        port: port,
        timestamp: new Date().toISOString(),
        path: req.url
    };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(response, null, 2));
});

module.exports = server;

