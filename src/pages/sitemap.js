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
            title: "Carbon ESG Research",
            href: "/blog",
            desc: "Independent research outlet of Carbon ESG publishing data analysis, climate policy briefs, and worked corporate case studies."
        },
        {
            title: "Schedule a Meeting",
            href: "/contact",
            desc: "Click-through calendar scheduler for ESG consulting, software walkthroughs, and custom setup."
        }
    ];

    const content = `
    <!-- Editorial Header -->
    <section class="py-14 border-b border-[#9caf88]/40 dark:border-[#1c4452] bg-[#efece2]/65 dark:bg-[#0b1e25]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-2xl space-y-4">
                <p class="text-xs font-medium tracking-wide text-[#4e5f3e] dark:text-[#7bc0cd]">Directory</p>
                <h1 class="editorial-h1 text-[#1e271c] dark:text-[#f4f3ee]">Carbon ESG sitemap</h1>
                <p class="editorial-prose text-[#384233] dark:text-slate-300 text-base">
                    Browse every product page, interactive calculator, worked case study, and guide across the site. Search engines can also read
                    <a href="/sitemap.xml" class="font-mono text-sm text-[#c2491a] dark:text-[#7bc0cd] underline underline-offset-4">sitemap.xml</a>.
                </p>
            </div>
        </div>
    </section>

    <!-- Open-Air Two-Column Index -->
    <section class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div class="lg:col-span-5 space-y-6">
                <div class="flex items-baseline justify-between border-b border-[#9caf88]/55 dark:border-[#1c4452] pb-3">
                    <h2 class="editorial-serif text-xl text-[#1e271c] dark:text-white">Core pages and tools</h2>
                    <span class="text-xs text-[#596453] dark:text-slate-400">${corePages.length} pages</span>
                </div>
                <ul class="divide-y divide-[#9caf88]/30 dark:divide-[#1c4452]/80">
                    ${corePages.map(item => `
                    <li class="py-4 first:pt-0 space-y-1">
                        <a href="${item.href}"${item.external ? ' target="_blank" rel="noopener noreferrer"' : ''} class="editorial-serif text-base text-[#1e271c] dark:text-white hover:text-[#c2491a] dark:hover:text-[#7bc0cd] inline-flex items-center gap-1.5">
                            ${escapeHtml(item.title)}
                            ${item.external ? '<i class="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-70" aria-hidden="true"></i>' : ''}
                        </a>
                        <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">${escapeHtml(item.desc)}</p>
                    </li>`).join('')}
                </ul>
            </div>

            <div class="lg:col-span-7 space-y-6">
                <div class="flex items-baseline justify-between border-b border-[#9caf88]/55 dark:border-[#1c4452] pb-3">
                    <h2 class="editorial-serif text-xl text-[#1e271c] dark:text-white">Carbon ESG Research</h2>
                    <span class="text-xs text-[#596453] dark:text-slate-400">${posts.length} articles</span>
                </div>
                <ul class="divide-y divide-[#9caf88]/30 dark:divide-[#1c4452]/80">
                    ${posts.map(post => `
                    <li class="py-4 first:pt-0 space-y-1">
                        <p class="text-[11px] text-[#596453] dark:text-slate-400">
                            ${escapeHtml(post.category || 'ESG Guide')} &middot; ${escapeHtml(post.publishDate || '')}
                        </p>
                        <a href="/blog/${escapeHtml(post.slug)}" class="block editorial-serif text-base text-[#1e271c] dark:text-white hover:text-[#c2491a] dark:hover:text-[#7bc0cd]">
                            ${escapeHtml(post.title)}
                        </a>
                        <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">${escapeHtml(post.description)}</p>
                    </li>`).join('')}
                </ul>
            </div>
        </div>

        <div class="pt-8 border-t border-[#9caf88]/45 dark:border-[#1c4452] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div class="space-y-1">
                <h2 class="editorial-serif text-lg text-[#1e271c] dark:text-white">Crawl files and public channels</h2>
                <p class="text-xs text-[#4a5445] dark:text-slate-300">Direct links to XML metadata, source releases, and video walkthroughs.</p>
            </div>
            <div class="flex flex-wrap gap-5 text-xs font-medium">
                <a href="/sitemap.xml" class="font-mono text-[#37462c] dark:text-[#7bc0cd] underline underline-offset-4 hover:text-[#c2491a]">sitemap.xml</a>
                <a href="/robots.txt" class="font-mono text-[#37462c] dark:text-[#7bc0cd] underline underline-offset-4 hover:text-[#c2491a]">robots.txt</a>
                <a href="https://github.com/carbonservices/carbon-engine/releases" target="_blank" rel="noopener noreferrer" class="text-[#c2491a] dark:text-[#f2914b] underline underline-offset-4">GitHub Releases</a>
                <a href="https://www.youtube.com/@carbonesg" target="_blank" rel="noopener noreferrer" class="text-[#37462c] dark:text-[#7bc0cd] underline underline-offset-4 hover:text-[#c2491a]">YouTube (@carbonesg)</a>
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
