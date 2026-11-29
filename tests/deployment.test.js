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
        'sitemap.xml',
        'robots.txt',
        'js/calculations.js',
        'js/gri.js',
        'js/project-data.js',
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
    const blogIndexHtml = fs.readFileSync(path.join(root, 'dist', 'blog', 'index.html'), 'utf8');

    assert.doesNotMatch(calcHtml, /carbonservices\.github\.io\/esg-calculator/);
    assert.match(calcHtml, /https:\/\/carbonesg\.online\/logo-lg\.png/);
    assert.match(notFoundHtml, /content="noindex, follow"/);
    assert.equal((blogPostHtml.match(/<h1[\s>]/g) || []).length, 1);
    assert.match(blogPostHtml, /property="og:type" content="article"/);
    assert.match(blogPostHtml, /property="article:published_time"/);
    assert.match(blogIndexHtml, /"@type":\s*"CollectionPage"/);
});
