const fs = require('node:fs');
const path = require('node:path');

const { ROOT_DIR, DEFAULT_INDEXNOW_KEY } = require('../src/lib/site-constants');
const { renderLayout } = require('../src/components/layout');
const { renderHomePage } = require('../src/pages/home');
const { renderCarbonEnginePage } = require('../src/pages/carbon-engine');
const { renderDemosPage } = require('../src/pages/demos');
const { renderBlogIndexPage } = require('../src/pages/blog-index');
const { renderBlogPostPage } = require('../src/pages/blog-post');
const { renderContactPage } = require('../src/pages/contact');
const { renderSitemapPage } = require('../src/pages/sitemap');

const { parseFrontmatter, parseMarkdown } = require('./lib/markdown');
const { transformCalculatorHtml } = require('./lib/calculator-shell');
const {
    buildSitemapXml,
    buildRssXml,
    buildVideoSitemapXml,
    buildRobotsTxt,
    writeOptionalVerificationFiles
} = require('./lib/feeds');

const dist = path.join(ROOT_DIR, 'dist');
const contentDir = path.join(ROOT_DIR, 'content', 'blog');

function writeRoute(relPath, html) {
    const dir = path.join(dist, relPath);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}

function loadBlogPosts() {
    if (!fs.existsSync(contentDir)) return [];
    return fs.readdirSync(contentDir)
        .filter((f) => f.endsWith('.md'))
        .map((f) => {
            const { frontmatter, body } = parseFrontmatter(fs.readFileSync(path.join(contentDir, f), 'utf8'));
            return { ...frontmatter, slug: frontmatter.slug || f.replace(/\.md$/, ''), body };
        })
        .sort((a, b) => new Date(b.publishDate || 0) - new Date(a.publishDate || 0));
}

function renderNotFoundPage() {
    return renderLayout({
        title: 'Page Not Found | Carbon ESG',
        description: 'The requested page could not be found on Carbon ESG.',
        canonical: 'https://carbonesg.online/404.html',
        robots: 'noindex, follow',
        content: `
        <section class="py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#9caf88]/25 text-[#37462c] border border-[#9caf88]/60 dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] dark:border-[#5FAEBE]/30">404 Error</span>
            <h1 class="text-4xl font-extrabold text-[#1f261c] dark:text-white tracking-tight">Page Not Found</h1>
            <p class="text-base text-[#4a5445] dark:text-slate-300 leading-relaxed">
                The page you requested may have been moved or does not exist. Explore Carbon Engine, open the browser calculator, or read our ESG reporting guides below.
            </p>
            <div class="pt-4 flex flex-wrap items-center justify-center gap-4">
                <a href="/products/carbon-engine" class="px-6 py-3 rounded-lg bg-[#d9541e] hover:bg-[#bf4616] text-white dark:bg-[#f97316] dark:hover:bg-[#fb923c] dark:text-[#09181e] font-bold text-sm transition-colors shadow-sm">
                    <i class="fa-solid fa-download mr-1.5"></i> Download Desktop App
                </a>
                <a href="/" class="px-6 py-3 rounded-lg bg-[#fcfbf7] dark:bg-[#0f2932] hover:bg-[#9caf88]/20 dark:hover:bg-[#143642] text-[#1f261c] dark:text-[#5FAEBE] font-semibold text-sm border border-[#9caf88]/60 dark:border-[#5FAEBE]/40 transition-colors">
                    Back to Home
                </a>
                <a href="/blog" class="px-6 py-3 rounded-lg bg-[#fcfbf7] dark:bg-[#0f2932] hover:bg-[#9caf88]/20 dark:hover:bg-[#143642] text-[#1f261c] dark:text-slate-200 font-semibold text-sm border border-[#9caf88]/60 dark:border-[#1c4452] transition-colors">
                    Browse Guides
                </a>
            </div>
        </section>`
    });
}

function copyStaticAssets(calcDir) {
    console.log('Copying static assets...');
    fs.copyFileSync(path.join(ROOT_DIR, 'logo.png'), path.join(dist, 'logo.png'));
    fs.copyFileSync(path.join(ROOT_DIR, 'logo-lg.png'), path.join(dist, 'logo-lg.png'));
    fs.copyFileSync(path.join(ROOT_DIR, 'logo.png'), path.join(calcDir, 'logo.png'));
    fs.copyFileSync(path.join(ROOT_DIR, 'logo-lg.png'), path.join(calcDir, 'logo-lg.png'));

    fs.cpSync(path.join(ROOT_DIR, 'js'), path.join(dist, 'js'), { recursive: true });
    fs.cpSync(path.join(ROOT_DIR, 'js'), path.join(calcDir, 'js'), { recursive: true });

    if (fs.existsSync(path.join(ROOT_DIR, 'case-studies'))) {
        fs.cpSync(path.join(ROOT_DIR, 'case-studies'), path.join(dist, 'case-studies'), { recursive: true });
        fs.cpSync(path.join(ROOT_DIR, 'case-studies'), path.join(calcDir, 'case-studies'), { recursive: true });
    }
    if (fs.existsSync(path.join(ROOT_DIR, 'assets'))) {
        fs.cpSync(path.join(ROOT_DIR, 'assets'), path.join(dist, 'assets'), { recursive: true });
    }
}

function build() {
    console.log('Starting Carbon ESG Portal build...');

    // 1. Clean dist & load blog content
    fs.rmSync(dist, { recursive: true, force: true });
    fs.mkdirSync(dist, { recursive: true });
    const blogPosts = loadBlogPosts();

    // 2. Render core portal pages
    console.log('Rendering Homepage...');
    fs.writeFileSync(path.join(dist, 'index.html'), renderHomePage(blogPosts), 'utf8');

    console.log('Rendering Carbon Engine Product Page...');
    writeRoute(path.join('products', 'carbon-engine'), renderCarbonEnginePage());

    console.log('Rendering Demos Page...');
    writeRoute('demos', renderDemosPage());

    // 3. Render Carbon ESG Research index & articles (strip leading markdown H1 to avoid duplicate <h1>)
    console.log('Rendering Blog Index...');
    writeRoute('blog', renderBlogIndexPage(blogPosts));

    for (const post of blogPosts) {
        console.log(`Rendering Blog Post: ${post.slug}...`);
        const cleanedBody = (post.body || '').replace(/^\s*#\s+[^\r\n]+\r?\n+/, '');
        writeRoute(path.join('blog', post.slug), renderBlogPostPage({ post, htmlContent: parseMarkdown(cleanedBody) }));
    }

    // 4. Render Contact, HTML Sitemap & 404
    console.log('Rendering Contact Page...');
    writeRoute('contact', renderContactPage());

    console.log('Rendering HTML Sitemap Page...');
    writeRoute('sitemap', renderSitemapPage(blogPosts));

    console.log('Rendering 404 Page...');
    fs.writeFileSync(path.join(dist, '404.html'), renderNotFoundPage(), 'utf8');

    // 5. Build Online Calculator workspace
    console.log('Preparing Online Calculator Workspace...');
    const calcDir = path.join(dist, 'calculator');
    fs.mkdirSync(calcDir, { recursive: true });
    const rawCalcHtml = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
    fs.writeFileSync(path.join(calcDir, 'index.html'), transformCalculatorHtml(rawCalcHtml), 'utf8');

    // 6. Copy static assets
    copyStaticAssets(calcDir);

    // 7. Generate XML sitemaps, RSS feed, verification files & robots.txt
    console.log('Generating sitemap.xml...');
    fs.writeFileSync(path.join(dist, 'sitemap.xml'), buildSitemapXml(blogPosts), 'utf8');

    console.log('Generating rss.xml...');
    fs.writeFileSync(path.join(dist, 'rss.xml'), buildRssXml(blogPosts), 'utf8');

    console.log('Generating video-sitemap.xml...');
    fs.writeFileSync(path.join(dist, 'video-sitemap.xml'), buildVideoSitemapXml(), 'utf8');

    writeOptionalVerificationFiles(dist);

    console.log('Generating robots.txt...');
    fs.writeFileSync(path.join(dist, 'robots.txt'), buildRobotsTxt(), 'utf8');

    console.log('Build completed successfully!');
}

if (require.main === module) {
    build();
}

module.exports = { build, DEFAULT_INDEXNOW_KEY };
