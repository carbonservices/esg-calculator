const fs = require('fs');
const path = require('path');

const { DEFAULT_INDEXNOW_KEY, SITE_URL } = require('../src/lib/site-constants');

const HOST = new URL(SITE_URL).host;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

async function main() {
    const key = String(process.env.INDEXNOW_KEY || DEFAULT_INDEXNOW_KEY).trim();
    if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
        console.error('Set a valid INDEXNOW_KEY environment variable (8-128 alphanumeric or hyphen characters) before running this script.');
        process.exit(1);
    }

    const root = path.resolve(__dirname, '..');
    const dist = path.join(root, 'dist');
    const keyFile = path.join(dist, `${key}.txt`);
    const sitemapFile = path.join(dist, 'sitemap.xml');

    if (!fs.existsSync(sitemapFile) || !fs.existsSync(keyFile)) {
        console.error('Run `npm run build` and deploy dist/ before submitting to IndexNow.');
        process.exit(1);
    }

    const sitemap = fs.readFileSync(sitemapFile, 'utf8');
    const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    if (urlList.length === 0) {
        console.error('No <loc> URLs found in dist/sitemap.xml.');
        process.exit(1);
    }

    const payload = {
        host: HOST,
        key,
        keyLocation: `https://${HOST}/${key}.txt`,
        urlList
    };

    const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload)
    });

    console.log(`IndexNow response: HTTP ${res.status} (${urlList.length} URLs submitted)`);
    if (!res.ok) {
        const body = await res.text();
        if (body) console.error(body);
        process.exit(1);
    }
}

main().catch((err) => {
    console.error('IndexNow submission failed:', err.message);
    process.exit(1);
});
