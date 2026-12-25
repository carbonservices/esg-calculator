const fs = require('node:fs');
const path = require('node:path');
const {
    SITE_URL,
    DEFAULT_INDEXNOW_KEY,
    escapeHtml,
    getValidatedEnv
} = require('../../src/lib/site-constants');

function buildSitemapXml(blogPosts) {
    const now = new Date().toISOString().split('T')[0];
    const staticUrls = [
        { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'weekly' },
        { loc: `${SITE_URL}/products/carbon-engine`, priority: '0.9', changefreq: 'weekly' },
        { loc: `${SITE_URL}/calculator/`, priority: '0.9', changefreq: 'monthly' },
        { loc: `${SITE_URL}/demos`, priority: '0.8', changefreq: 'monthly' },
        { loc: `${SITE_URL}/blog`, priority: '0.8', changefreq: 'daily' },
        { loc: `${SITE_URL}/contact`, priority: '0.7', changefreq: 'monthly' },
        { loc: `${SITE_URL}/sitemap`, priority: '0.5', changefreq: 'weekly' }
    ];

    const postUrls = blogPosts.map((p) => ({
        loc: `${SITE_URL}/blog/${p.slug}`,
        priority: '0.8',
        changefreq: 'monthly',
        lastmod: p.publishDate || now
    }));

    const entries = [...staticUrls, ...postUrls].map((u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${escapeHtml(u.lastmod || now)}</lastmod>
    <changefreq>${escapeHtml(u.changefreq)}</changefreq>
    <priority>${escapeHtml(u.priority)}</priority>
  </url>`).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function buildRssXml(blogPosts) {
    const items = blogPosts.map((p) => {
        const link = `${SITE_URL}/blog/${p.slug}`;
        const pubDate = p.publishDate ? new Date(`${p.publishDate}T00:00:00Z`).toUTCString() : new Date().toUTCString();
        return `    <item>
      <title>${escapeHtml(p.title || p.slug)}</title>
      <link>${escapeHtml(link)}</link>
      <guid isPermaLink="true">${escapeHtml(link)}</guid>
      <pubDate>${escapeHtml(pubDate)}</pubDate>
      <category>${escapeHtml(p.category || 'ESG Research')}</category>
      <description>${escapeHtml(p.description || '')}</description>
    </item>`;
    }).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Carbon ESG Research</title>
    <link>${SITE_URL}/blog</link>
    <description>Independent research, primary-source analysis, regulatory briefs, and case studies on climate policy, SEBI BRSR Core, GRI Standards, and industrial decarbonization across India and Asia.</description>
    <language>en-in</language>
    <lastBuildDate>${escapeHtml(new Date().toUTCString())}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
}

function buildVideoSitemapXml() {
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url>
    <loc>${SITE_URL}/demos</loc>
    <video:video>
      <video:thumbnail_loc>https://i.ytimg.com/vi/DcoYDrb0bxg/maxresdefault.jpg</video:thumbnail_loc>
      <video:title>Carbon Engine | 100% Private and Offline ESG BRSR Compliance Software</video:title>
      <video:description>Walkthrough of Carbon Engine, free open-source desktop software for drafting SEBI BRSR disclosures locally from annual report PDFs, Excel workbooks, and receipt images with on-device AI extraction, side-by-side review, and HTML/PDF export.</video:description>
      <video:player_loc>https://www.youtube.com/embed/DcoYDrb0bxg</video:player_loc>
      <video:duration>87</video:duration>
      <video:publication_date>2026-11-10T12:06:59-08:00</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
  </url>
</urlset>
`;
}

function buildRobotsTxt() {
    return `User-agent: *
Allow: /
Disallow: /api/
Disallow: /.netlify/

Sitemap: ${SITE_URL}/sitemap.xml
Sitemap: ${SITE_URL}/video-sitemap.xml
`;
}

function writeOptionalVerificationFiles(distDir) {
    const bingKey = getValidatedEnv('BING_SITE_VERIFICATION', /^[a-zA-Z0-9]{16,64}$/);
    if (bingKey) {
        console.log('Generating BingSiteAuth.xml...');
        fs.writeFileSync(path.join(distDir, 'BingSiteAuth.xml'), `<?xml version="1.0"?>\n<users>\n\t<user>${bingKey}</user>\n</users>\n`, 'utf8');
    }

    const indexNowKey = getValidatedEnv('INDEXNOW_KEY', /^[a-zA-Z0-9-]{8,128}$/, DEFAULT_INDEXNOW_KEY);
    if (indexNowKey) {
        console.log(`Generating IndexNow key file (${indexNowKey}.txt)...`);
        fs.writeFileSync(path.join(distDir, `${indexNowKey}.txt`), `${indexNowKey}\n`, 'utf8');
    }
}

module.exports = {
    buildSitemapXml,
    buildRssXml,
    buildVideoSitemapXml,
    buildRobotsTxt,
    writeOptionalVerificationFiles
};
