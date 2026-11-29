const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.json': 'application/json; charset=utf-8' };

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

http.createServer(async (request, response) => {
    const requested = request.url === '/' ? '/index.html' : request.url.split('?')[0];

    if (requested === '/api/bug-report' || requested === '/.netlify/functions/report-bug') {
        await handleFunctionRequest(path.join(root, 'netlify', 'functions', 'report-bug.js'), request, response);
        return;
    }

    if (requested === '/api/feedback' || requested === '/.netlify/functions/feedback') {
        await handleFunctionRequest(path.join(root, 'netlify', 'functions', 'feedback.js'), request, response);
        return;
    }

    const file = path.resolve(root, `.${requested}`);
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        response.writeHead(404).end('Not found');
        return;
    }
    response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
}).listen(4173, '127.0.0.1');
