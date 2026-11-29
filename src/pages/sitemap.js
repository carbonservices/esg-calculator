const { renderLayout, escapeHtml } = require('../components/layout');

function renderSitemapPage(posts = []) {
    const breadcrumbs = [
        { name: "Home", url: "https://carbonesg.online/" },
        { name: "Sitemap", url: "https://carbonesg.online/sitemap" }
    ];

    const schema = [
        {
            "@type": "WebPage",
            "name": "Website Sitemap | Carbon ESG",
            "url": "https://carbonesg.online/sitemap",
            "description": "Complete HTML directory of all tools, product pages, case studies, regulatory guides, and downloads on Carbon ESG.",
            "publisher": { "@id": "https://carbonesg.online/#organization" }
        }
    ];

    const corePages = [
        {
            title: "Home",
            href: "/",
            desc: "Overview of Carbon Engine desktop AI extraction, browser calculator tools, and local data privacy."
        },
        {
            title: "Carbon Engine (Desktop App)",
            href: "/products/carbon-engine",
            desc: "Open-source Windows & Linux desktop application for offline BRSR report extraction."
        },
        {
            title: "Carbon ESG Online Calculator",
            href: "/calculator/",
            external: true,
            desc: "Browser workspace for SEBI BRSR Core intensities, water/waste balances, and PDF dashboard export."
        },
        {
            title: "GRI 1 Readiness Tool",
            href: "/calculator/#gri",
            external: true,
            desc: "Interactive GRI Standards metrics, 9 quality gates, and GRI Content Index generator."
        },
        {
            title: "Product Demos & Video Walkthrough",
            href: "/demos",
            desc: "Step-by-step video walkthrough of Carbon Engine and links to @carbonesg on YouTube."
        },
        {
            title: "Blog & Case Studies",
            href: "/blog",
            desc: "Index of worked corporate ESG case studies, carbon accounting formulas, and SEBI compliance guides."
        },
        {
            title: "Schedule a Meeting",
            href: "/contact",
            desc: "Click-through calendar scheduler for ESG consulting, software walkthroughs, and custom setup."
        }
    ];

    const content = `
    <!-- Header -->
    <section class="py-14 border-b border-[#9caf88]/45 dark:border-[#1c4452] bg-gradient-to-b from-[#9caf88]/25 via-[#f7f5ef] to-[#f7f5ef] dark:from-[#0d2229] dark:via-[#09181e] dark:to-[#09181e] transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-3xl space-y-4">
                <span class="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#9caf88]/25 text-[#37462c] border border-[#9caf88]/60 dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] dark:border-[#5FAEBE]/30 inline-flex items-center gap-1.5">
                    <i class="fa-solid fa-sitemap text-[#d9541e] dark:text-[#f97316]"></i> Site Directory
                </span>
                <h1 class="text-4xl font-extrabold text-[#1f261c] dark:text-white tracking-tight">Carbon ESG Sitemap</h1>
                <p class="text-[#4a5445] dark:text-slate-300 text-base leading-relaxed">
                    Browse every product page, interactive calculator, worked corporate case study, and technical guide across the site. Search engines can also read our
                    <a href="/sitemap.xml" class="font-mono text-sm font-semibold text-[#d9541e] dark:text-[#5FAEBE] hover:underline">sitemap.xml</a>.
                </p>
            </div>
        </div>
    </section>

    <!-- Main Sitemap Grid -->
    <section class="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- Core Tools & Portal Pages -->
            <div class="lg:col-span-5 rounded-2xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 sm:p-7 shadow-sm space-y-5">
                <div class="flex items-center justify-between border-b border-[#9caf88]/35 dark:border-[#1c4452] pb-3">
                    <h2 class="text-lg font-bold text-[#1f261c] dark:text-white flex items-center gap-2">
                        <i class="fa-solid fa-compass text-[#d9541e] dark:text-[#f97316]"></i> Core Pages &amp; Tools
                    </h2>
                    <span class="text-xs font-mono text-[#646f5e] dark:text-slate-400">${corePages.length} links</span>
                </div>
                <ul class="space-y-4">
                    ${corePages.map(item => `
                    <li class="space-y-1">
                        <a href="${item.href}"${item.external ? ' target="_blank" rel="noopener noreferrer"' : ''} class="text-sm font-bold text-[#1f261c] dark:text-white hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors inline-flex items-center gap-1.5">
                            ${escapeHtml(item.title)}
                            ${item.external ? '<i class="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-70"></i>' : ''}
                        </a>
                        <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">${escapeHtml(item.desc)}</p>
                    </li>`).join('')}
                </ul>
            </div>

            <!-- Blog Articles & Case Studies -->
            <div class="lg:col-span-7 rounded-2xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 sm:p-7 shadow-sm space-y-5">
                <div class="flex items-center justify-between border-b border-[#9caf88]/35 dark:border-[#1c4452] pb-3">
                    <h2 class="text-lg font-bold text-[#1f261c] dark:text-white flex items-center gap-2">
                        <i class="fa-solid fa-book-open text-[#4e5f3e] dark:text-[#5FAEBE]"></i> Case Studies &amp; Regulatory Guides
                    </h2>
                    <span class="text-xs font-mono text-[#646f5e] dark:text-slate-400">${posts.length} articles</span>
                </div>
                <ul class="divide-y divide-[#9caf88]/30 dark:divide-[#1c4452]">
                    ${posts.map(post => `
                    <li class="py-3.5 first:pt-0 last:pb-0 space-y-1">
                        <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#646f5e] dark:text-slate-400">
                            <span class="font-semibold text-[#37462c] dark:text-[#5FAEBE]">${escapeHtml(post.category || 'ESG Guide')}</span>
                            <span class="font-mono">${escapeHtml(post.publishDate || '')}</span>
                        </div>
                        <a href="/blog/${escapeHtml(post.slug)}" class="block text-sm font-bold text-[#1f261c] dark:text-white hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">
                            ${escapeHtml(post.title)}
                        </a>
                        <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">${escapeHtml(post.description)}</p>
                    </li>`).join('')}
                </ul>
            </div>
        </div>

        <!-- Technical & External Channels -->
        <div class="rounded-2xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#efece2] dark:bg-[#061217] p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div class="space-y-1">
                <h2 class="text-base font-bold text-[#1f261c] dark:text-white">Machine-Readable Sitemap &amp; Public Channels</h2>
                <p class="text-xs text-[#4a5445] dark:text-slate-300">Direct links to XML crawl metadata, source repositories, and release binaries.</p>
            </div>
            <div class="flex flex-wrap gap-3 text-xs font-semibold">
                <a href="/sitemap.xml" class="px-3.5 py-2 rounded-lg bg-[#fcfbf7] dark:bg-[#0f2932] text-[#1f261c] dark:text-[#5FAEBE] border border-[#9caf88]/60 dark:border-[#5FAEBE]/30 hover:border-[#d9541e] transition-colors font-mono">
                    sitemap.xml
                </a>
                <a href="/robots.txt" class="px-3.5 py-2 rounded-lg bg-[#fcfbf7] dark:bg-[#0f2932] text-[#1f261c] dark:text-slate-200 border border-[#9caf88]/60 dark:border-[#1c4452] hover:border-[#d9541e] transition-colors font-mono">
                    robots.txt
                </a>
                <a href="https://github.com/carbonservices/carbon-engine/releases" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-[#d9541e] hover:bg-[#bf4616] text-white dark:bg-[#f97316] dark:hover:bg-[#fb923c] dark:text-[#09181e] transition-colors">
                    GitHub Releases <i class="fa-solid fa-arrow-up-right-from-square text-[10px] ml-1"></i>
                </a>
                <a href="https://www.youtube.com/@carbonesg" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-[#fcfbf7] dark:bg-[#0f2932] text-[#1f261c] dark:text-slate-200 border border-[#9caf88]/60 dark:border-[#1c4452] hover:border-[#d9541e] transition-colors">
                    YouTube (@carbonesg) <i class="fa-solid fa-arrow-up-right-from-square text-[10px] ml-1"></i>
                </a>
            </div>
        </div>
    </section>
    `;

    return renderLayout({
        title: 'Sitemap | Carbon ESG',
        description: 'Complete sitemap of Carbon ESG tools, Carbon Engine downloads, worked BRSR and GRI case studies, and sustainability guides.',
        keywords: 'Carbon ESG sitemap, BRSR Core guides directory, Carbon Engine pages',
        canonical: 'https://carbonesg.online/sitemap',
        breadcrumbs,
        schema,
        content
    });
}

module.exports = { renderSitemapPage };
