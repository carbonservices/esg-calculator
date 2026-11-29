const { renderLayout } = require('../components/layout');

function renderBlogPostPage({ post, htmlContent }) {
    const canonical = `https://carbonesg.online/blog/${post.slug}`;
    const breadcrumbs = [
        { name: "Home", url: "https://carbonesg.online/" },
        { name: "Blog", url: "https://carbonesg.online/blog" },
        { name: post.title, url: canonical }
    ];

    const schema = [
        {
            "@type": "TechArticle",
            "headline": post.title,
            "description": post.description,
            "image": "https://carbonesg.online/assets/brand-banner.png",
            "datePublished": post.publishDate,
            "dateModified": post.publishDate,
            "author": {
                "@type": "Person",
                "name": post.author || "Biswajit Roy"
            },
            "publisher": {
                "@id": "https://carbonesg.online/#organization"
            },
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": canonical
            },
            "keywords": post.keywords || "BRSR Core, ESG reporting, carbon accounting"
        }
    ];

    const content = `
    <!-- Article Header -->
    <header class="py-16 border-b border-[#9caf88]/45 dark:border-[#1c4452] bg-gradient-to-b from-[#9caf88]/25 via-[#f7f5ef] to-[#f7f5ef] dark:from-[#0d2229] dark:via-[#09181e] dark:to-[#09181e] transition-colors">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div class="flex items-center gap-3 text-xs text-[#646f5e] dark:text-slate-400">
                <span class="text-[#37462c] dark:text-[#5FAEBE] font-semibold bg-[#9caf88]/25 dark:bg-[#5FAEBE]/15 px-2.5 py-1 rounded border border-[#9caf88]/55 dark:border-[#5FAEBE]/30">
                    ${post.category || 'Regulatory Guide'}
                </span>
                <span>•</span>
                <span>${post.readTime || '8 min read'}</span>
                <span>•</span>
                <span>Published ${post.publishDate}</span>
            </div>

            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1f261c] dark:text-white tracking-tight leading-tight">
                ${post.title}
            </h1>

            <p class="text-lg text-[#4a5445] dark:text-slate-300 leading-relaxed font-normal">
                ${post.description}
            </p>

            <div class="pt-2 flex items-center justify-between text-xs text-[#646f5e] dark:text-slate-400 border-t border-[#9caf88]/45 dark:border-[#1c4452]">
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-full bg-[#fcfbf7] dark:bg-[#09181e] border border-[#9caf88]/55 dark:border-[#1c4452] flex items-center justify-center text-[#d9541e] dark:text-[#5FAEBE] text-xs">
                        <i class="fa-solid fa-user-shield"></i>
                    </div>
                    <div>
                        <div class="font-semibold text-[#1f261c] dark:text-white">${post.author || 'Biswajit Roy'}</div>
                        <div class="text-[11px] text-[#646f5e] dark:text-slate-400">Author &amp; Systems Architect</div>
                    </div>
                </div>

                <div class="flex items-center gap-3">
                    <span class="text-[#646f5e] dark:text-slate-400">Share:</span>
                    <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(canonical)}" target="_blank" rel="noopener noreferrer" class="text-[#646f5e] dark:text-slate-400 hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors" aria-label="Share on X">
                        <i class="fa-brands fa-x-twitter text-sm"></i>
                    </a>
                    <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonical)}" target="_blank" rel="noopener noreferrer" class="text-[#646f5e] dark:text-slate-400 hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors" aria-label="Share on LinkedIn">
                        <i class="fa-brands fa-linkedin text-sm"></i>
                    </a>
                </div>
            </div>
        </div>
    </header>

    <!-- Main Article Body & Sticky Sidebar -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <!-- Article Markdown Content -->
            <article class="lg:col-span-8 max-w-none text-[#283124] dark:text-slate-200 text-sm sm:text-base leading-relaxed space-y-4">
                ${htmlContent}
            </article>

            <!-- Sticky Sidebar: Actions & Tools -->
            <aside class="lg:col-span-4 space-y-8">
                <div class="sticky top-24 space-y-6">
                    <!-- Hero Product: Desktop Engine Download Card -->
                    <div class="rounded-2xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 space-y-4 shadow-sm dark:shadow-xl">
                        <span class="text-xs font-mono font-medium text-[#37462c] dark:text-[#5FAEBE] bg-[#9caf88]/25 dark:bg-[#5FAEBE]/15 px-2 py-0.5 rounded border border-[#9caf88]/55 dark:border-[#5FAEBE]/30">
                            Recommended App
                        </span>
                        <h3 class="text-lg font-bold text-[#1f261c] dark:text-white flex items-center gap-2">
                            <i class="fa-solid fa-desktop text-[#d9541e] dark:text-[#f97316]"></i> Carbon Engine Desktop App
                        </h3>
                        <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                            Process annual report PDFs, Excel spreadsheets, and receipt images locally on your workstation to draft BRSR filings offline.
                        </p>
                        <a href="/products/carbon-engine#download" class="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#d9541e] hover:bg-[#bf4616] text-white dark:bg-[#f97316] dark:hover:bg-[#fb923c] dark:text-[#09181e] font-bold text-xs transition-all shadow-md shadow-[#d9541e]/20 dark:shadow-[#f97316]/25">
                            <i class="fa-solid fa-download"></i> Download Desktop App
                        </a>
                    </div>

                    <!-- Secondary Tool Card: Online Calculator -->
                    <div class="rounded-2xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932]/70 p-6 space-y-4 shadow-sm">
                        <h3 class="text-base font-bold text-[#1f261c] dark:text-white flex items-center gap-2">
                            <i class="fa-solid fa-calculator text-[#4e5f3e] dark:text-[#5FAEBE]"></i> Carbon ESG Online Calculator
                        </h3>
                        <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                            Calculate Scope 1 and Scope 2 metrics, water and waste balances, and GRI readiness in your browser while keeping financial records local.
                        </p>
                        <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-2 py-2 rounded-lg bg-[#f7f5ef] hover:bg-[#9caf88]/25 dark:bg-[#09181e] dark:hover:bg-[#143642] text-[#283124] dark:text-[#5FAEBE] font-semibold text-xs border border-[#9caf88]/60 dark:border-[#5FAEBE]/40 transition-colors">
                            Launch Calculator <i class="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-70 ml-1"></i>
                        </a>
                    </div>

                    <!-- Return to Blog -->
                    <div class="text-center">
                        <a href="/blog" class="text-xs text-[#646f5e] dark:text-slate-400 hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors inline-flex items-center gap-1.5">
                            <i class="fa-solid fa-arrow-left"></i> Back to All Articles
                        </a>
                    </div>
                </div>
            </aside>
        </div>
    </div>
    `;

    return renderLayout({
        title: `${post.title} | Carbon ESG`,
        description: post.description,
        keywords: post.keywords,
        ogType: 'article',
        articleMeta: {
            publishDate: post.publishDate,
            author: post.author || 'Biswajit Roy',
            section: post.category || 'ESG & Statutory Reporting'
        },
        canonical,
        activeNav: 'blog',
        breadcrumbs,
        schema,
        content
    });
}

module.exports = { renderBlogPostPage };
