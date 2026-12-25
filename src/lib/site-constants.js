const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const ROOT_DIR = path.resolve(__dirname, '..', '..');
const SITE_URL = 'https://carbonesg.online';
const GOOGLE_FAVORITES_SCRIPT_TAG = '<script async src="https://news.google.com/swg/js/v1/publisher.js"></script>';
const GOOGLE_FAVORITES_FALLBACK_URL = 'https://www.google.com/preferences/favorites?q=carbonesg.online';
const DEFAULT_META_PIXEL_ID = '1158297310351141';
const DEFAULT_INDEXNOW_KEY = '5e9258dbd39e3780502fa083805429de';
const GA4_MEASUREMENT_ID = 'G-RRCLPN2T1D';

const DEFAULT_META = {
    title: 'Carbon ESG | On-Device BRSR Core & GRI Reporting Tools',
    description: 'Open-source SEBI BRSR Core and GRI sustainability reporting tools. Draft BRSR filings locally with Carbon Engine desktop extraction or verify metrics in your browser.',
    canonical: `${SITE_URL}/`,
    ogImage: `${SITE_URL}/assets/brand-banner.png`,
    ogImageAlt: 'Carbon ESG - Statutory SEBI BRSR Core and GRI Reporting Platform',
    ogImageWidth: '1280',
    ogImageHeight: '720',
    ogType: 'website',
    robots: 'index, follow',
    keywords: 'BRSR Core, ESG calculator, carbon engine, on-device AI, SEBI BRSR reporting, Scope 1 2 3 emissions, GRI standards'
};

const ARTICLE_IMAGES = {
    'cop31-india-asia-climate-takeaways-guide': '/assets/blog/cop31/asia-atlas-panorama.jpg',
    'cop31-indian-companies-climate-goals-leadit': '/assets/blog/cop31/india-clean-industry-landscape.jpg',
    'cop31-1-5c-temperature-overshoot-india-asia-impacts': '/assets/blog/cop31/himalaya-monsoon-delta.jpg',
    'cop31-india-government-climate-policy-ccts-taxonomy-shanti': '/assets/blog/cop31/india-clean-industry-landscape.jpg',
    'cop31-asia-country-comparison-carbon-markets-issb': '/assets/blog/cop31/asia-atlas-panorama.jpg'
};

const RESEARCH_ORG_SCHEMA = {
    '@type': 'ResearchOrganization',
    '@id': `${SITE_URL}/blog#research`,
    name: 'Carbon ESG Research',
    url: `${SITE_URL}/blog`,
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
    description: 'Independent research outlet of Carbon ESG analyzing primary climate policy documents, corporate sustainability filings, emissions datasets, and statutory ESG reporting frameworks across India and Asia.'
};

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

const versionCache = new Map();
function getAssetVersion(relativePath) {
    if (versionCache.has(relativePath)) return versionCache.get(relativePath);
    let version = '1';
    try {
        const fullPath = path.join(ROOT_DIR, relativePath);
        version = crypto.createHash('sha256').update(fs.readFileSync(fullPath)).digest('hex').slice(0, 8);
    } catch {
        version = '1';
    }
    versionCache.set(relativePath, version);
    return version;
}

function getValidatedEnv(name, pattern, fallback = '') {
    const raw = String(process.env[name] || fallback).trim();
    return pattern.test(raw) ? raw : '';
}

module.exports = {
    ROOT_DIR,
    SITE_URL,
    GA4_MEASUREMENT_ID,
    GOOGLE_FAVORITES_SCRIPT_TAG,
    GOOGLE_FAVORITES_FALLBACK_URL,
    DEFAULT_META_PIXEL_ID,
    DEFAULT_INDEXNOW_KEY,
    DEFAULT_META,
    ARTICLE_IMAGES,
    RESEARCH_ORG_SCHEMA,
    escapeHtml,
    getAssetVersion,
    getValidatedEnv
};
