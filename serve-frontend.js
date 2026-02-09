// Simple HTTP Server for Frontend
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 8000;
const HOSTNAME = 'localhost';

const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.md': 'text/markdown',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    // Parse URL
    const parsedUrl = url.parse(req.url, true);
    let pathname = `.${parsedUrl.pathname}`;

    // Prevent directory traversal
    if (pathname.includes('..')) {
        res.statusCode = 403;
        res.end('Access forbidden');
        return;
    }

    // Default to index.html for root
    if (pathname === './') {
        pathname = './index.html';
    }

    // Get file extension
    const ext = path.extname(pathname).toLowerCase();

    // Try to read file
    fs.readFile(pathname, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                // Try index.html for non-existent files
                fs.readFile('./index.html', (err2, content2) => {
                    if (err2) {
                        res.statusCode = 404;
                        res.end('File not found');
                    } else {
                        res.statusCode = 200;
                        res.setHeader('Content-Type', mimeTypes['.html'] || 'text/plain');
                        res.end(content2);
                    }
                });
            } else {
                res.statusCode = 500;
                res.end('Server error');
            }
        } else {
            res.statusCode = 200;
            res.setHeader('Content-Type', mimeTypes[ext] || 'text/plain');
            res.setHeader('Access-Control-Allow-Origin', '*');
            res.end(content);
        }
    });
});

server.listen(PORT, HOSTNAME, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║         🎉 FRONTEND SERVER STARTED 🎉                     ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  Server: http://${HOSTNAME}:${PORT}                       ║
║  Status: ✅ Running                                       ║
║                                                           ║
║  Open in browser:                                         ║
║  → http://localhost:${PORT}                              ║
║                                                           ║
║  To stop: Press Ctrl+C                                    ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
    `);
});
