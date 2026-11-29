const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const dist = path.join(root, 'dist');
const port = parseInt(process.env.PORT, 10) || 3000;

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.mp4': 'video/mp4'
};

async function handleFunctionRequest(handlerModulePath, request, response) {
    let body = '';
    for await (const chunk of request) {
        body += chunk;
    }
    const handler = require(handlerModulePath).handler;
    const event = {
        httpMethod: request.method,
        headers: request.headers,
        body
    };
    try {
        const result = await handler(event, {});
        response.writeHead(result.statusCode || 200, result.headers || {});
        response.end(result.body || '');
    } catch (err) {
        response.writeHead(500, { 'Content-Type': 'application/json' });
        response.end(JSON.stringify({ error: err.message }));
    }
}

function serveStatic(filePath, req, res) {
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // Support HTTP Range requests for MP4 video streaming & scrubbing
    if (ext === '.mp4') {
        const stat = fs.statSync(filePath);
        const fileSize = stat.size;
        const range = req.headers.range;

        if (range) {
            const parts = range.replace(/bytes=/, "").split("-");
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
            const chunksize = (end - start) + 1;
            const file = fs.createReadStream(filePath, { start, end });
            const head = {
                'Content-Range': `bytes ${start}-${end}/${fileSize}`,
                'Accept-Ranges': 'bytes',
                'Content-Length': chunksize,
                'Content-Type': contentType,
            };
            res.writeHead(206, head);
            file.pipe(res);
            return;
        }

        res.writeHead(200, {
            'Content-Length': fileSize,
            'Content-Type': contentType,
            'Accept-Ranges': 'bytes'
        });
        fs.createReadStream(filePath).pipe(res);
        return;
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' }).end('Internal Server Error');
            return;
        }
        res.writeHead(200, {
            'Content-Type': contentType,
            'Cache-Control': ext === '.html' ? 'public, max-age=0, must-revalidate' : 'public, max-age=86400'
        });
        res.end(data);
    });
}

const server = http.createServer(async (req, res) => {
    const urlPath = req.url.split('?')[0];

    // API Route Handlers
    if (urlPath === '/api/bug-report' || urlPath === '/.netlify/functions/report-bug') {
        await handleFunctionRequest(path.join(root, 'netlify', 'functions', 'report-bug.js'), req, res);
        return;
    }

    if (urlPath === '/api/feedback' || urlPath === '/.netlify/functions/feedback') {
        await handleFunctionRequest(path.join(root, 'netlify', 'functions', 'feedback.js'), req, res);
        return;
    }

    // Static Asset Resolution in dist/
    let safePath = path.normalize(urlPath).replace(/^(\.\.[\/\\])+/, '');
    let target = path.join(dist, safePath);

    // If root or directory, check for index.html
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
        const indexFile = path.join(target, 'index.html');
        if (fs.existsSync(indexFile)) {
            serveStatic(indexFile, req, res);
            return;
        }
    }

    // If file exists directly (e.g., /sitemap.xml, /assets/brand-banner.png)
    if (fs.existsSync(target) && !fs.statSync(target).isDirectory()) {
        serveStatic(target, req, res);
        return;
    }

    // Clean URL resolution (e.g. /products/carbon-engine -> /products/carbon-engine/index.html)
    const asDirIndex = path.join(dist, safePath, 'index.html');
    if (fs.existsSync(asDirIndex)) {
        serveStatic(asDirIndex, req, res);
        return;
    }

    // Fallback: serve built dist/404.html if available
    const custom404 = path.join(dist, '404.html');
    if (fs.existsSync(custom404)) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        fs.createReadStream(custom404).pipe(res);
        return;
    }
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html><html><head><title>404 - Not Found</title></head><body style="background:#09181e;color:#fff;font-family:sans-serif;text-align:center;padding:50px;"><h1>404 - Page Not Found</h1><p><a href="/" style="color:#f97316;">Return to Carbon ESG Homepage</a></p></body></html>`);
});

if (require.main === module) {
    // If dist does not exist, run build once
    if (!fs.existsSync(dist)) {
        console.log('Dist folder not found. Running build first...');
        require('./scripts/build').build();
    }

    server.listen(port, () => {
        console.log(`Carbon ESG Server running on http://localhost:${port}`);
    });
}

module.exports = { server };

