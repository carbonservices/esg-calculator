const test = require('node:test');
const assert = require('node:assert/strict');
const reportBug = require('../netlify/functions/report-bug.js');
const feedback = require('../netlify/functions/feedback.js');

test('report-bug handles OPTIONS CORS preflight', async () => {
    const res = await reportBug.handler({ httpMethod: 'OPTIONS' });
    assert.equal(res.statusCode, 204);
    assert.equal(res.headers['Access-Control-Allow-Origin'], '*');
});

test('report-bug rejects non-POST methods', async () => {
    const res = await reportBug.handler({ httpMethod: 'GET' });
    assert.equal(res.statusCode, 405);
});

test('report-bug rejects malformed JSON', async () => {
    const res = await reportBug.handler({ httpMethod: 'POST', body: 'invalid-json' });
    assert.equal(res.statusCode, 400);
});

test('report-bug rejects empty payload', async () => {
    const res = await reportBug.handler({ httpMethod: 'POST', body: '{}' });
    assert.equal(res.statusCode, 400);
});

test('report-bug returns 503 when no GITHUB_TOKEN is configured', async () => {
    const prevToken = process.env.GITHUB_TOKEN;
    const prevBotToken = process.env.GITHUB_BOT_TOKEN;
    delete process.env.GITHUB_TOKEN;
    delete process.env.GITHUB_BOT_TOKEN;

    try {
        const res = await reportBug.handler({
            httpMethod: 'POST',
            body: JSON.stringify({ title: 'Crash on startup', description: 'App crashed' })
        });
        assert.equal(res.statusCode, 503);
        const data = JSON.parse(res.body);
        assert.equal(data.canFallbackToBrowser, true);
    } finally {
        if (prevToken) process.env.GITHUB_TOKEN = prevToken;
        if (prevBotToken) process.env.GITHUB_BOT_TOKEN = prevBotToken;
    }
});

test('feedback handles OPTIONS CORS preflight', async () => {
    const res = await feedback.handler({ httpMethod: 'OPTIONS' });
    assert.equal(res.statusCode, 204);
    assert.equal(res.headers['Access-Control-Allow-Origin'], '*');
});

test('feedback rejects non-POST methods', async () => {
    const res = await feedback.handler({ httpMethod: 'GET' });
    assert.equal(res.statusCode, 405);
});

test('feedback returns 503 when no GITHUB_TOKEN is configured', async () => {
    const prevToken = process.env.GITHUB_TOKEN;
    const prevBotToken = process.env.GITHUB_BOT_TOKEN;
    delete process.env.GITHUB_TOKEN;
    delete process.env.GITHUB_BOT_TOKEN;

    try {
        const res = await feedback.handler({
            httpMethod: 'POST',
            body: JSON.stringify({ rating: 5, comments: 'Great app!' })
        });
        assert.equal(res.statusCode, 503);
        const data = JSON.parse(res.body);
        assert.equal(data.canFallbackToBrowser, true);
    } finally {
        if (prevToken) process.env.GITHUB_TOKEN = prevToken;
        if (prevBotToken) process.env.GITHUB_BOT_TOKEN = prevBotToken;
    }
});

test('report-bug sends JSON Content-Type and contact_email to GitHub issues API', async () => {
    const prevToken = process.env.GITHUB_TOKEN;
    const prevFetch = global.fetch;
    let capturedUrl = '';
    let capturedInit = null;

    process.env.GITHUB_TOKEN = 'test-token';
    global.fetch = async (url, init) => {
        capturedUrl = url;
        capturedInit = init;
        return {
            ok: true,
            status: 201,
            json: async () => ({ number: 42, html_url: 'https://github.com/carbonservices/carbon-engine/issues/42' })
        };
    };

    try {
        const res = await reportBug.handler({
            httpMethod: 'POST',
            body: JSON.stringify({
                title: 'Crash on PDF load',
                description: 'Crashes on page 12',
                severity: 'high',
                contact_email: 'user@example.com'
            })
        });
        assert.equal(res.statusCode, 201);
        assert.equal(capturedUrl, 'https://api.github.com/repos/carbonservices/carbon-engine/issues');
        assert.equal(capturedInit.headers['Content-Type'], 'application/json');
        const sent = JSON.parse(capturedInit.body);
        assert.match(sent.body, /user@example\.com/);
        assert.deepEqual(sent.labels, ['bug']);
        const data = JSON.parse(res.body);
        assert.equal(data.success, true);
        assert.equal(data.issue_number, 42);
    } finally {
        global.fetch = prevFetch;
        if (prevToken !== undefined) process.env.GITHUB_TOKEN = prevToken;
        else delete process.env.GITHUB_TOKEN;
    }
});

test('feedback sends JSON Content-Type and includes contact_email even with prebuilt markdown', async () => {
    const prevToken = process.env.GITHUB_TOKEN;
    const prevFetch = global.fetch;
    let capturedInit = null;

    process.env.GITHUB_TOKEN = 'test-token';
    global.fetch = async (url, init) => {
        capturedInit = init;
        return {
            ok: true,
            status: 201,
            json: async () => ({ number: 43, html_url: 'https://github.com/carbonservices/carbon-engine/issues/43' })
        };
    };

    try {
        const res = await feedback.handler({
            httpMethod: 'POST',
            body: JSON.stringify({
                rating: 4,
                category: 'Performance',
                markdown: '### Comments\nUseful tool',
                contact_email: 'reporter@example.org'
            })
        });
        assert.equal(res.statusCode, 201);
        assert.equal(capturedInit.headers['Content-Type'], 'application/json');
        const sent = JSON.parse(capturedInit.body);
        assert.match(sent.body, /reporter@example\.org/);
        assert.equal(sent.labels, undefined);
    } finally {
        global.fetch = prevFetch;
        if (prevToken !== undefined) process.env.GITHUB_TOKEN = prevToken;
        else delete process.env.GITHUB_TOKEN;
    }
});

test('report-bug retries without labels when GitHub returns 422', async () => {
    const prevToken = process.env.GITHUB_TOKEN;
    const prevFetch = global.fetch;
    const payloads = [];

    process.env.GITHUB_TOKEN = 'test-token';
    global.fetch = async (url, init) => {
        payloads.push(JSON.parse(init.body));
        if (payloads.length === 1) {
            return {
                ok: false,
                status: 422,
                json: async () => ({ message: 'Validation Failed', errors: [{ resource: 'Label', code: 'invalid' }] })
            };
        }
        return {
            ok: true,
            status: 201,
            json: async () => ({ number: 44, html_url: 'https://github.com/carbonservices/carbon-engine/issues/44' })
        };
    };

    try {
        const res = await reportBug.handler({
            httpMethod: 'POST',
            body: JSON.stringify({ title: 'Bug with label rejection', description: 'Details' })
        });
        assert.equal(res.statusCode, 201);
        assert.equal(payloads.length, 2);
        assert.deepEqual(payloads[0].labels, ['bug']);
        assert.equal(payloads[1].labels, undefined);
    } finally {
        global.fetch = prevFetch;
        if (prevToken !== undefined) process.env.GITHUB_TOKEN = prevToken;
        else delete process.env.GITHUB_TOKEN;
    }
});
