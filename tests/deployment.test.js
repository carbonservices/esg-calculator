const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

function filesBelow(directory, prefix = '') {
    return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
        const relative = path.join(prefix, entry.name);
        return entry.isDirectory() ? filesBelow(path.join(directory, entry.name), relative) : [relative.replaceAll('\\', '/')];
    });
}

test('Netlify output contains only browser application assets', () => {
    require('./build-site.js');
    const distFiles = filesBelow(path.join(root, 'dist')).sort();

    // Verify key required routes exist
    const requiredFiles = [
        'index.html',
        '404.html',
        'products/carbon-engine/index.html',
        'calculator/index.html',
        'demos/index.html',
        'blog/index.html',
        'contact/index.html',
        'sitemap/index.html',
        'sitemap.xml',
        'robots.txt',
        'js/calculations.js',
        'js/gri.js',
        'js/project-data.js',
        'js/blog-tts.js',
        'logo.png',
        'logo-lg.png'
    ];

    for (const req of requiredFiles) {
        assert.ok(distFiles.includes(req), `Expected dist to include ${req}`);
    }

    // Verify allowed file extensions
    const allowedExtensions = new Set(['.html', '.js', '.css', '.png', '.jpg', '.jpeg', '.json', '.xml', '.txt', '.svg', '.md']);
    for (const f of distFiles) {
        const ext = path.extname(f).toLowerCase();
        assert.ok(allowedExtensions.has(ext), `Unexpected file type in dist: ${f}`);
    }

    // Verify YouTube walkthrough & channel references replace local MP4 video asset
    const homeHtml = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
    const demosHtml = fs.readFileSync(path.join(root, 'dist', 'demos', 'index.html'), 'utf8');
    const contactHtml = fs.readFileSync(path.join(root, 'dist', 'contact', 'index.html'), 'utf8');

    assert.equal(distFiles.includes('assets/carbon-engine-demo.mp4'), false);
    for (const pageHtml of [homeHtml, demosHtml]) {
        assert.match(pageHtml, /https:\/\/www\.youtube\.com\/embed\/DcoYDrb0bxg/);
        assert.match(pageHtml, /https:\/\/youtu\.be\/DcoYDrb0bxg/);
        assert.match(pageHtml, /https:\/\/www\.youtube\.com\/@carbonesg/);
        assert.doesNotMatch(pageHtml, /carbon-engine-demo\.mp4/);
    }

    // Verify guided meeting scheduler replaces mail automation on /contact
    assert.match(contactHtml, /id="topic-grid"/);
    assert.match(contactHtml, /id="cal-days"/);
    assert.match(contactHtml, /id="sched-agenda"/);
    assert.match(contactHtml, /calendar\.google\.com\/calendar\/render/);
    assert.doesNotMatch(contactHtml, /\/api\/contact|data-netlify="true"/);

    // Verify SEO fixes: calculator has carbonesg.online meta, 404 is noindex, blog post has 1 <h1> & article OG
    const calcHtml = fs.readFileSync(path.join(root, 'dist', 'calculator', 'index.html'), 'utf8');
    const notFoundHtml = fs.readFileSync(path.join(root, 'dist', '404.html'), 'utf8');
    const blogPostHtml = fs.readFileSync(path.join(root, 'dist', 'blog', 'sebi-brsr-core-mandate-top-1000-companies', 'index.html'), 'utf8');
    const ehvPostHtml = fs.readFileSync(path.join(root, 'dist', 'blog', 'ehv-transmission-losses-india-grid-esg-decarbonization', 'index.html'), 'utf8');
    const blogIndexHtml = fs.readFileSync(path.join(root, 'dist', 'blog', 'index.html'), 'utf8');

    assert.doesNotMatch(calcHtml, /carbonservices\.github\.io\/esg-calculator/);
    assert.match(calcHtml, /https:\/\/carbonesg\.online\/logo-lg\.png/);
    assert.match(notFoundHtml, /content="noindex, follow"/);
    assert.equal((blogPostHtml.match(/<h1[\s>]/g) || []).length, 1);
    assert.equal((ehvPostHtml.match(/<h1[\s>]/g) || []).length, 1);
    assert.match(blogPostHtml, /id="blog-tts-player"/);
    assert.match(blogPostHtml, /id="blog-article-content"/);
    assert.match(blogPostHtml, /src="\/js\/blog-tts\.js(?:\?v=[a-f0-9]+)?"/);
    assert.match(ehvPostHtml, /id="blog-tts-player"/);
    assert.match(blogPostHtml, /property="og:type" content="article"/);
    assert.match(blogPostHtml, /property="article:published_time"/);
    assert.match(blogIndexHtml, /"@type":\s*"CollectionPage"/);
    assert.match(ehvPostHtml, /href="https:\/\/nopr\.niscpr\.res\.in\/bitstream\/123456789\/30455\/1\/JSIR%2074\(2\)%20117-122\.pdf"/);
});

test('sitemap URLs resolve and portal server serves routes with accurate status codes', async () => {
    const sitemapXml = fs.readFileSync(path.join(root, 'dist', 'sitemap.xml'), 'utf8');
    const locs = [...sitemapXml.matchAll(/<loc>(https:\/\/carbonesg\.online([^<]*))<\/loc>/g)].map(m => m[2] || '/');
    assert.ok(locs.length >= 6, 'Expected sitemap to contain portal and blog routes');

    const { server } = require('../server.js');
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const base = `http://127.0.0.1:${server.address().port}`;
    try {
        for (const route of locs) {
            const res = await fetch(base + route);
            assert.equal(res.status, 200, `Expected HTTP 200 for sitemap route ${route}`);
        }
        for (const asset of ['/sitemap.xml', '/robots.txt', '/assets/brand-banner.png', '/logo.png', '/logo-lg.png']) {
            const res = await fetch(base + asset);
            assert.equal(res.status, 200, `Expected HTTP 200 for static asset ${asset}`);
        }
        const missingRes = await fetch(`${base}/this-route-does-not-exist`);
        assert.equal(missingRes.status, 404);
        const missingBody = await missingRes.text();
        assert.match(missingBody, /Page Not Found/);
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});
