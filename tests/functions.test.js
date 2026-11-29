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
