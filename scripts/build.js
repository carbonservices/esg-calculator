const fs = require('node:fs');
const path = require('node:path');
const katex = require('katex');

const { renderLayout } = require('../src/components/layout');
const { renderHomePage } = require('../src/pages/home');
const { renderCarbonEnginePage } = require('../src/pages/carbon-engine');
const { renderDemosPage } = require('../src/pages/demos');
const { renderBlogIndexPage } = require('../src/pages/blog-index');
const { renderBlogPostPage } = require('../src/pages/blog-post');
const { renderContactPage } = require('../src/pages/contact');
const { renderSitemapPage } = require('../src/pages/sitemap');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const contentDir = path.join(root, 'content', 'blog');

// Simple, robust Markdown parser using official Brand Palette
function parseMarkdown(md) {
    let html = (md || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    const blockTokens = [];

    // Ensure headings have an empty line after them if not present
    html = html.replace(/(^#{1,6}\s+[^\n]+)\n([^\n#\s])/gm, '$1\n\n$2');
    // Ensure blockquotes have an empty line after them
    html = html.replace(/(^>[^\n]+)\n([^\n>\s])/gm, '$1\n\n$2');

    // Mermaid blocks
    html = html.replace(/```mermaid\s*\n([\s\S]*?)```/g, (match, code) => {
        const id = `<!--MERMAID-TOKEN-${blockTokens.length}-->`;
        const cleanCode = code.trim();
        blockTokens.push({
            id,
            html: `<pre class="mermaid flex justify-center my-6 p-4 rounded-xl bg-[#fcfbf7] border border-[#9caf88]/50 overflow-x-auto text-[#1f261c] dark:bg-[#0d2229] dark:border-[#1c4452] dark:text-slate-100 shadow-inner" data-mermaid-code="${escapeHtml(cleanCode)}">${escapeHtml(cleanCode)}</pre>`
        });
        return id;
    });

    // Code blocks
    html = html.replace(/```([a-z0-9_-]*)\n([\s\S]*?)```/g, (match, lang, code) => {
        const id = `<!--CODE-TOKEN-${blockTokens.length}-->`;
        blockTokens.push({
            id,
            html: `<pre class="overflow-x-auto p-4 rounded-xl bg-[#09181e] border border-[#1c4452] text-xs font-mono text-[#B4E0E8]"><code>${escapeHtml(code.trim())}</code></pre>`
        });
        return id;
    });

    // Math block display $$...$$
    html = html.replace(/\$\$([\s\S]*?)\$\$/g, (match, formula) => {
        const id = `<!--MATH-TOKEN-${blockTokens.length}-->`;
        let renderedHtml = '';
        try {
            const rendered = katex.renderToString(formula.trim(), {
                displayMode: true,
                throwOnError: false,
                strict: false
            });
            renderedHtml = `<div class="my-6 p-4 rounded-xl bg-[#efece2] border border-[#9caf88]/50 text-center overflow-x-auto text-[#1f261c] dark:bg-[#0d2229] dark:border-[#1c4452] dark:text-slate-100 shadow-inner">${rendered}</div>`;
        } catch (e) {
            renderedHtml = `<div class="my-6 p-4 rounded-xl bg-[#efece2] border border-[#9caf88]/50 text-center overflow-x-auto text-[#1f261c] dark:bg-[#0d2229] dark:border-[#1c4452] dark:text-slate-100">$$${escapeHtml(formula.trim())}$$</div>`;
        }
        blockTokens.push({ id, html: renderedHtml });
        return id;
    });

    // Inline math $...$
    html = html.replace(/\$([^\$\n]+)\$/g, (match, formula) => {
        const id = `<!--MATH-INLINE-TOKEN-${blockTokens.length}-->`;
        let renderedHtml = '';
        try {
            renderedHtml = katex.renderToString(formula.trim(), {
                displayMode: false,
                throwOnError: false,
                strict: false
            });
        } catch (e) {
            renderedHtml = `<span class="inline-math text-[#d9541e] dark:text-[#5FAEBE]">${escapeHtml(formula)}</span>`;
        }
        blockTokens.push({ id, html: renderedHtml });
        return id;
    });

    // Inline code `...`
    html = html.replace(/`([^`\n]+)`/g, (match, code) => {
        return `<code class="text-[#283124] dark:text-[#B4E0E8] font-mono bg-[#9caf88]/20 dark:bg-[#09181e] px-1.5 py-0.5 rounded text-xs border border-[#9caf88]/45 dark:border-[#1c4452]">${escapeHtml(code)}</code>`;
    });

    // Tables
    html = html.replace(/((?:\|[^\n]+\|\r?\n)+)/g, (match) => {
        const rows = match.trim().split(/\r?\n/);
        if (rows.length < 2) return match;

        let tableHtml = '<div class="overflow-x-auto my-6 rounded-xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932]/70 shadow-sm"><table class="w-full text-left text-xs border-collapse">';
        rows.forEach((row, idx) => {
            if (idx === 1 && /^[\|\s\-:]+$/.test(row)) {
                return; // Header separator
            }
            const cells = row.split('|').slice(1, -1).map(c => c.trim());
            if (idx === 0) {
                tableHtml += '<thead><tr class="border-b border-[#9caf88]/45 dark:border-[#1c4452] bg-[#efece2] dark:bg-[#09181e] text-[#1f261c] dark:text-white">';
                cells.forEach(c => tableHtml += `<th class="p-3 font-bold">${formatInline(c)}</th>`);
                tableHtml += '</tr></thead><tbody>';
            } else {
                tableHtml += '<tr class="border-b border-[#9caf88]/30 dark:border-[#1c4452]/60 hover:bg-[#9caf88]/10 dark:hover:bg-[#143642]/30">';
                cells.forEach(c => tableHtml += `<td class="p-3 text-[#4a5445] dark:text-slate-300">${formatInline(c)}</td>`);
                tableHtml += '</tr>';
            }
        });
        tableHtml += '</tbody></table></div>';
        return tableHtml;
    });

    // Headings
    html = html.replace(/^### (.*$)/gim, (m, c) => `<h3 class="text-xl font-bold text-[#1f261c] dark:text-white mt-8 mb-3">${formatInline(c.trim())}</h3>`);
    html = html.replace(/^## (.*$)/gim, (m, c) => `<h2 class="text-2xl font-bold text-[#1f261c] dark:text-white mt-10 mb-4 pb-2 border-b border-[#9caf88]/45 dark:border-[#1c4452]">${formatInline(c.trim())}</h2>`);
    html = html.replace(/^# (.*$)/gim, (m, c) => `<h1 class="text-3xl font-extrabold text-[#1f261c] dark:text-white mt-6 mb-4">${formatInline(c.trim())}</h1>`);

    // Blockquotes
    html = html.replace(/^> (.*$)/gim, (m, c) => `<blockquote class="border-l-4 border-[#d9541e] dark:border-[#5FAEBE] pl-4 py-2 my-4 text-[#4a5445] dark:text-slate-300 italic bg-[#9caf88]/15 dark:bg-[#0f2932]/60 rounded-r-lg">${formatInline(c.trim())}</blockquote>`);

    // Horizontal Rule
    html = html.replace(/^---$/gim, '<hr class="my-8 border-[#9caf88]/45 dark:border-[#1c4452]">');

    // Unordered lists
    html = html.replace(/^\* (.*$)/gim, (m, c) => `<li class="ml-4 list-disc text-[#4a5445] dark:text-slate-300 text-sm my-1">${formatInline(c.trim())}</li>`);
    html = html.replace(/^- (.*$)/gim, (m, c) => `<li class="ml-4 list-disc text-[#4a5445] dark:text-slate-300 text-sm my-1">${formatInline(c.trim())}</li>`);

    // Ordered lists
    html = html.replace(/^[0-9]+\. (.*$)/gim, (m, c) => `<li class="ml-4 list-decimal text-[#4a5445] dark:text-slate-300 text-sm my-1">${formatInline(c.trim())}</li>`);

    // Wrap consecutive <li> into <ul> or <ol>
    html = html.replace(/((?:<li class="[^"]*list-disc[^"]*">.*?<\/li>\s*)+)/gs, '<ul class="my-4 space-y-1">$1</ul>\n\n');
    html = html.replace(/((?:<li class="[^"]*list-decimal[^"]*">.*?<\/li>\s*)+)/gs, '<ol class="my-4 space-y-1">$1</ol>\n\n');

    // Paragraphs
    const blocks = html.split(/\n{2,}/);
    const parsedBlocks = blocks.map(block => {
        const trimmed = block.trim();
        if (!trimmed) return '';
        if (trimmed.startsWith('<!--MERMAID-TOKEN-') || trimmed.startsWith('<!--CODE-TOKEN-') || trimmed.startsWith('<!--MATH-TOKEN-') || trimmed.startsWith('<h') || trimmed.startsWith('<table') || trimmed.startsWith('<div') || trimmed.startsWith('<pre') || trimmed.startsWith('<ul') || trimmed.startsWith('<ol') || trimmed.startsWith('<blockquote') || trimmed.startsWith('<hr')) {
            return trimmed;
        }
        return `<p class="my-4 text-[#4a5445] dark:text-slate-300 text-sm sm:text-base leading-relaxed">${formatInline(trimmed)}</p>`;
    });

    let result = parsedBlocks.join('\n\n');
    blockTokens.forEach(token => {
        result = result.replace(token.id, token.html);
    });
    return result;
}

function formatInline(str) {
    let res = str;
    // Bold: **text** or __text__
    res = res.replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-[#1f261c] dark:text-white">$1</strong>');
    res = res.replace(/__(.+?)__/g, '<strong class="font-bold text-[#1f261c] dark:text-white">$1</strong>');
    // Italic: *text* or _text_
    res = res.replace(/\*([^\*\n]+?)\*/g, '<em class="italic text-[#4a5445] dark:text-slate-200">$1</em>');
    res = res.replace(/_([^_\n]+?)_/g, '<em class="italic text-[#4a5445] dark:text-slate-200">$1</em>');
    // Links (supports URLs containing one level of balanced parentheses such as JSIR 74(2))
    res = res.replace(/\[([^\]]+)\]\(((?:[^()\s]|\([^()]*\))+)\)/g, (match, text, url) => {
        const isExternal = url.startsWith('http://') || url.startsWith('https://');
        const isCalc = url.includes('/calculator');
        const targetAttr = (isExternal || isCalc) ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${url}"${targetAttr} class="text-[#d9541e] dark:text-[#5FAEBE] hover:underline underline-offset-2">${text}</a>`;
    });
    return res;
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function parseFrontmatter(fileContent) {
    const match = fileContent.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!match) {
        return { frontmatter: {}, body: fileContent };
    }
    const yaml = match[1];
    const body = match[2];
    const frontmatter = {};

    yaml.split(/\r?\n/).forEach(line => {
        const colonIdx = line.indexOf(':');
        if (colonIdx > 0) {
            const key = line.slice(0, colonIdx).trim();
            let val = line.slice(colonIdx + 1).trim();
            if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
                val = val.slice(1, -1);
            }
            frontmatter[key] = val;
        }
    });

    return { frontmatter, body };
}

function build() {
    console.log('Starting Carbon ESG Portal build...');

    // 1. Clean dist
    fs.rmSync(dist, { recursive: true, force: true });
    fs.mkdirSync(dist, { recursive: true });

    // 2. Read Blog Posts
    const blogPosts = [];
    if (fs.existsSync(contentDir)) {
        const files = fs.readdirSync(contentDir).filter(f => f.endsWith('.md'));
        for (const f of files) {
            const fullPath = path.join(contentDir, f);
            const content = fs.readFileSync(fullPath, 'utf8');
            const { frontmatter, body } = parseFrontmatter(content);
            const slug = frontmatter.slug || f.replace(/\.md$/, '');
            const post = {
                ...frontmatter,
                slug,
                body
            };
            blogPosts.push(post);
        }
    }

    // Sort blog posts newest first
    blogPosts.sort((a, b) => new Date(b.publishDate || 0) - new Date(a.publishDate || 0));

    // 3. Render Homepage
    console.log('Rendering Homepage...');
    fs.writeFileSync(path.join(dist, 'index.html'), renderHomePage(blogPosts), 'utf8');

    // 4. Render Carbon Engine Page
    console.log('Rendering Carbon Engine Product Page...');
    const engineDir = path.join(dist, 'products', 'carbon-engine');
    fs.mkdirSync(engineDir, { recursive: true });
    fs.writeFileSync(path.join(engineDir, 'index.html'), renderCarbonEnginePage(), 'utf8');

    // 5. Render Demos Page
    console.log('Rendering Demos Page...');
    const demosDir = path.join(dist, 'demos');
    fs.mkdirSync(demosDir, { recursive: true });
    fs.writeFileSync(path.join(demosDir, 'index.html'), renderDemosPage(), 'utf8');

    // 6. Render Blog Index
    console.log('Rendering Blog Index...');
    const blogDir = path.join(dist, 'blog');
    fs.mkdirSync(blogDir, { recursive: true });
    fs.writeFileSync(path.join(blogDir, 'index.html'), renderBlogIndexPage(blogPosts), 'utf8');

    // 7. Render Individual Blog Posts (strip leading markdown H1 to avoid duplicate <h1> tags)
    for (const post of blogPosts) {
        console.log(`Rendering Blog Post: ${post.slug}...`);
        const postDir = path.join(blogDir, post.slug);
        fs.mkdirSync(postDir, { recursive: true });
        const cleanedBody = (post.body || '').replace(/^\s*#\s+[^\r\n]+\r?\n+/, '');
        const htmlContent = parseMarkdown(cleanedBody);
        const postHtml = renderBlogPostPage({ post, htmlContent });
        fs.writeFileSync(path.join(postDir, 'index.html'), postHtml, 'utf8');
    }

    // 8. Render Contact Page, Sitemap Page & Custom 404 Page
    console.log('Rendering Contact Page...');
    const contactDir = path.join(dist, 'contact');
    fs.mkdirSync(contactDir, { recursive: true });
    fs.writeFileSync(path.join(contactDir, 'index.html'), renderContactPage(), 'utf8');

    console.log('Rendering HTML Sitemap Page...');
    const sitemapDir = path.join(dist, 'sitemap');
    fs.mkdirSync(sitemapDir, { recursive: true });
    fs.writeFileSync(path.join(sitemapDir, 'index.html'), renderSitemapPage(blogPosts), 'utf8');

    console.log('Rendering 404 Page...');
    const notFoundHtml = renderLayout({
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
    fs.writeFileSync(path.join(dist, '404.html'), notFoundHtml, 'utf8');

    // 9. Prepare Online Calculator App
    console.log('Preparing Online Calculator Workspace...');
    const calcDir = path.join(dist, 'calculator');
    fs.mkdirSync(calcDir, { recursive: true });

    let calcHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
    // Fix canonical, social URLs, and images in calculator for carbonesg.online!
    calcHtml = calcHtml.replaceAll(
        'https://carbonservices.github.io/esg-calculator/logo-lg.png',
        'https://carbonesg.online/logo-lg.png'
    );
    calcHtml = calcHtml.replaceAll(
        'https://carbonservices.github.io/esg-calculator/',
        'https://carbonesg.online/calculator/'
    );
    calcHtml = calcHtml.replace(
        '<meta name="author" content="Carbon ESG">',
        '<meta name="author" content="Carbon Services">'
    );

    // Make #top-navbar solidly styled with brand palette & no transparency overlap
    calcHtml = calcHtml.replace(
        '<div id="top-navbar" class="fixed top-0 left-0 w-full flex items-center h-12 z-[60] justify-between transition-all duration-300 bg-transparent border-b border-transparent text-slate-900 dark:text-white">',
        '<div id="top-navbar" class="fixed top-0 left-0 w-full flex items-center h-12 z-[60] justify-between transition-all duration-300 bg-[#f7f5ef]/95 dark:bg-[#09181e]/95 backdrop-blur-md border-b border-[#9caf88]/50 dark:border-[#1c4452] shadow-sm text-[#1f261c] dark:text-white">'
    );

    // Left nav container with non-breaking min-w-0 and clean Portal brand link
    const oldLeftNav = `<div class="flex items-center h-full flex-1 overflow-hidden">
            <!-- Mobile Hamburger Menu -->
            <button aria-label="Open Menu" onclick="toggleSidebar()" class="md:hidden focus:outline-none p-2 ml-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded transition">
                <i class="fa-solid fa-bars text-lg"></i>
            </button>
            
            <!-- Carbon ESG Brand -->
            <div class="flex items-center font-bold text-sm pl-2 md:pl-4 pr-1 whitespace-nowrap h-full flex-shrink-0 cursor-pointer" onclick="window.scrollTo(0,0)">
                <img src="logo.png" alt="Logo" class="h-5 w-5 md:h-6 md:w-6 mr-2 rounded-full border border-slate-300 dark:border-slate-700"> 
                <span class="hidden sm:inline">Carbon ESG</span> <span class="ml-2 md:ml-4 text-slate-400 dark:text-slate-600 font-light">|</span>
            </div>
            
            <!-- Dynamic Project Tabs -->
            <div id="project-tabs-list" class="flex flex-nowrap h-full overflow-x-auto hide-scrollbar flex-1 ml-1 md:ml-0">
                <!-- Tabs injected by JS -->
            </div>

            <!-- New Workspace Button -->
            <button onclick="createNewProjectAndScroll()" class="ml-2 mr-2 px-3 h-8 flex items-center justify-center text-xs sm:text-sm font-bold bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 dark:hover:text-white rounded border border-slate-300 dark:border-slate-700 transition flex-shrink-0 focus:outline-none">
                <i class="fa-solid fa-plus mr-1 sm:mr-2"></i> <span class="hidden sm:inline">New Workspace</span><span class="sm:hidden">New</span>
            </button>
        </div>`;

    const newLeftNav = `<div class="flex items-center h-full flex-1 overflow-hidden min-w-0">
            <!-- Mobile Hamburger Menu -->
            <button aria-label="Open Menu" onclick="toggleSidebar()" class="md:hidden focus:outline-none p-2 ml-1 text-[#283124] dark:text-slate-300 hover:bg-[#9caf88]/20 dark:hover:bg-slate-800 rounded transition flex-shrink-0">
                <i class="fa-solid fa-bars text-base"></i>
            </button>
            
            <!-- Carbon ESG Brand / Link to Portal -->
            <a href="/" class="flex items-center font-bold text-sm pl-2 md:pl-3 pr-2 whitespace-nowrap h-full flex-shrink-0 text-[#1f261c] dark:text-white hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors group" title="Return to Portal Home">
                <img src="/logo.png" alt="Carbon ESG" width="40" height="40" class="h-6 w-6 mr-1.5 sm:mr-2 rounded-lg border border-[#9caf88]/60 dark:border-[#5FAEBE]/30 group-hover:border-[#d9541e] dark:group-hover:border-[#5FAEBE] shadow-sm"> 
                <span class="font-bold tracking-tight">Carbon ESG</span>
                <span class="ml-1.5 text-[10px] text-[#37462c] bg-[#9caf88]/25 border border-[#9caf88]/60 dark:text-[#5FAEBE] dark:bg-[#5FAEBE]/15 dark:border-[#5FAEBE]/30 px-1.5 py-0.5 rounded font-mono font-medium hidden sm:inline">Calculator</span>
            </a>
            <span class="text-[#9caf88]/60 dark:text-[#1c4452] font-light hidden sm:inline mr-1 flex-shrink-0">|</span>
            
            <!-- Dynamic Project Tabs -->
            <div id="project-tabs-list" class="flex flex-nowrap h-full overflow-x-auto hide-scrollbar flex-1 min-w-0 ml-0.5">
                <!-- Tabs injected by JS -->
            </div>

            <!-- New Workspace Button -->
            <button onclick="createNewProjectAndScroll()" class="ml-1.5 mr-2 px-2.5 sm:px-3 h-8 flex items-center justify-center text-xs font-semibold bg-[#fcfbf7] hover:bg-[#9caf88]/20 text-[#283124] dark:bg-[#0f2932] dark:hover:bg-[#143642] dark:text-slate-200 rounded-lg border border-[#9caf88]/60 dark:border-[#1c4452] transition flex-shrink-0 focus:outline-none shadow-sm" title="Create New Workspace">
                <i class="fa-solid fa-plus sm:mr-1 text-xs text-[#d9541e] dark:text-[#5FAEBE]"></i> <span class="hidden sm:inline">New Workspace</span><span class="sm:hidden text-[10px]">New</span>
            </button>
        </div>`;

    calcHtml = calcHtml.replace(oldLeftNav, newLeftNav);

    // Right Action Icons (non-colliding layout)
    const oldRightNav = `<div id="nav-actions" class="flex items-center gap-4 sm:gap-5 px-3 sm:px-4 border-l border-transparent transition-colors duration-300 h-full flex-shrink-0 text-slate-500 dark:text-slate-400">
            <button aria-label="Toggle Theme" onclick="toggleTheme()" class="hover:text-slate-900 dark:hover:text-white transition focus:outline-none" title="Toggle Theme"><i id="theme-icon" class="fa-solid fa-sun"></i></button>
            <a href="https://github.com/carbonservices" target="_blank" class="hover:text-slate-900 dark:hover:text-white transition" title="GitHub"><i class="fa-brands fa-github"></i></a>
            <a href="https://www.instagram.com/carbonservices" target="_blank" class="hidden sm:block hover:text-slate-900 dark:hover:text-white transition" title="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="mailto:carbon.esgreports@gmail.com" class="hidden sm:block hover:text-slate-900 dark:hover:text-white transition" title="Report Issue"><i class="fa-solid fa-envelope text-base"></i></a>
        </div>`;

    const newRightNav = `<div id="nav-actions" class="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 border-l border-[#9caf88]/45 dark:border-[#1c4452] transition-colors duration-300 h-full flex-shrink-0 text-[#4a5445] dark:text-slate-300">
            <a href="/" class="hidden xl:inline-flex items-center gap-1 text-xs font-semibold hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors px-2 py-1 rounded hover:bg-[#9caf88]/20 dark:hover:bg-white/5" title="Return to Portal Home"><i class="fa-solid fa-house text-xs text-[#d9541e] dark:text-[#5FAEBE]"></i> Portal</a>
            <a href="/products/carbon-engine" class="hidden 2xl:inline-flex items-center gap-1 text-xs font-semibold hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors px-2 py-1 rounded hover:bg-[#9caf88]/20 dark:hover:bg-white/5" title="Carbon Engine (On-Device AI)"><i class="fa-solid fa-cube text-xs text-[#4e5f3e] dark:text-[#5FAEBE]"></i> Engine</a>
            <a href="/blog" class="hidden 2xl:inline-flex items-center gap-1 text-xs font-semibold hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors px-2 py-1 rounded hover:bg-[#9caf88]/20 dark:hover:bg-white/5" title="Guides &amp; Case Studies"><i class="fa-solid fa-book text-xs text-[#d9541e] dark:text-emerald-400"></i> Blog</a>
            <button aria-label="Toggle Theme" onclick="toggleTheme()" class="hover:text-[#1f261c] dark:hover:text-white transition focus:outline-none p-1.5 rounded hover:bg-[#9caf88]/20 dark:hover:bg-white/5" title="Toggle Theme"><i id="theme-icon" class="fa-solid fa-sun text-sm"></i></button>
            <a href="https://github.com/carbonservices" target="_blank" rel="noopener noreferrer" class="hover:text-[#1f261c] dark:hover:text-white transition p-1.5 rounded hover:bg-[#9caf88]/20 dark:hover:bg-white/5 hidden sm:inline-block" title="GitHub"><i class="fa-brands fa-github text-sm"></i></a>
            <a href="/contact" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition p-1.5 rounded hover:bg-[#9caf88]/20 dark:hover:bg-white/5" title="Schedule a Meeting"><i class="fa-solid fa-calendar-check text-sm"></i></a>
        </div>`;

    calcHtml = calcHtml.replace(oldRightNav, newRightNav);

    // Update scroll handler to keep solid background and avoid transparent bleed-through
    const oldScrollHandler = `window.addEventListener('scroll', () => {
            const nav = document.getElementById('top-navbar');
            const actions = document.getElementById('nav-actions');
            if (window.scrollY > 20) {
                nav.classList.remove('bg-transparent', 'border-transparent', 'text-slate-900', 'dark:text-white');
                nav.classList.add('bg-white', 'dark:bg-slate-950', 'border-slate-200', 'dark:border-slate-800', 'shadow-md', 'text-slate-900', 'dark:text-white');
                
                actions.classList.remove('border-transparent');
                actions.classList.add('border-slate-200', 'dark:border-slate-800');
            } else {
                nav.classList.add('bg-transparent', 'border-transparent', 'text-slate-900', 'dark:text-white');
                nav.classList.remove('bg-white', 'dark:bg-slate-950', 'border-slate-200', 'dark:border-slate-800', 'shadow-md');
                
                actions.classList.add('border-transparent');
                actions.classList.remove('border-slate-200', 'dark:border-slate-800');
            }
        });`;

    const newScrollHandler = `window.addEventListener('scroll', () => {
            const nav = document.getElementById('top-navbar');
            if (window.scrollY > 20) {
                nav.classList.add('shadow-md');
            } else {
                nav.classList.remove('shadow-md');
            }
        });`;

    calcHtml = calcHtml.replace(oldScrollHandler, newScrollHandler);

    fs.writeFileSync(path.join(calcDir, 'index.html'), calcHtml, 'utf8');

    // 10. Copy Static Assets
    console.log('Copying static assets...');
    fs.copyFileSync(path.join(root, 'logo.png'), path.join(dist, 'logo.png'));
    fs.copyFileSync(path.join(root, 'logo-lg.png'), path.join(dist, 'logo-lg.png'));
    fs.copyFileSync(path.join(root, 'logo.png'), path.join(calcDir, 'logo.png'));
    fs.copyFileSync(path.join(root, 'logo-lg.png'), path.join(calcDir, 'logo-lg.png'));

    // Copy js/ to both dist/js/ and dist/calculator/js/
    fs.cpSync(path.join(root, 'js'), path.join(dist, 'js'), { recursive: true });
    fs.cpSync(path.join(root, 'js'), path.join(calcDir, 'js'), { recursive: true });

    // Copy case-studies/ if exists
    if (fs.existsSync(path.join(root, 'case-studies'))) {
        fs.cpSync(path.join(root, 'case-studies'), path.join(dist, 'case-studies'), { recursive: true });
        fs.cpSync(path.join(root, 'case-studies'), path.join(calcDir, 'case-studies'), { recursive: true });
    }

    // Copy assets/ (banner images, SVGs)
    if (fs.existsSync(path.join(root, 'assets'))) {
        fs.cpSync(path.join(root, 'assets'), path.join(dist, 'assets'), { recursive: true });
    }

    // 11. Generate sitemap.xml
    console.log('Generating sitemap.xml...');
    const now = new Date().toISOString().split('T')[0];
    const staticUrls = [
        { loc: 'https://carbonesg.online/', priority: '1.0', changefreq: 'weekly' },
        { loc: 'https://carbonesg.online/products/carbon-engine', priority: '0.9', changefreq: 'weekly' },
        { loc: 'https://carbonesg.online/calculator/', priority: '0.9', changefreq: 'monthly' },
        { loc: 'https://carbonesg.online/demos', priority: '0.8', changefreq: 'monthly' },
        { loc: 'https://carbonesg.online/blog', priority: '0.8', changefreq: 'daily' },
        { loc: 'https://carbonesg.online/contact', priority: '0.7', changefreq: 'monthly' },
        { loc: 'https://carbonesg.online/sitemap', priority: '0.5', changefreq: 'weekly' }
    ];

    const postUrls = blogPosts.map(p => ({
        loc: `https://carbonesg.online/blog/${p.slug}`,
        priority: '0.8',
        changefreq: 'monthly',
        lastmod: p.publishDate || now
    }));

    const allUrls = [...staticUrls, ...postUrls];
    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(u => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${escapeHtml(u.lastmod || now)}</lastmod>
    <changefreq>${escapeHtml(u.changefreq)}</changefreq>
    <priority>${escapeHtml(u.priority)}</priority>
  </url>`).join('\n')}
</urlset>
`;

    fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemapXml, 'utf8');

    // 12. Generate robots.txt
    console.log('Generating robots.txt...');
    const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /.netlify/

Sitemap: https://carbonesg.online/sitemap.xml
`;
    fs.writeFileSync(path.join(dist, 'robots.txt'), robotsTxt, 'utf8');

    console.log('Build completed successfully!');
}

if (require.main === module) {
    build();
}

module.exports = { build };
