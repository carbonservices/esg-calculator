const { renderLayout } = require('../components/layout');

function renderBlogIndexPage(posts = []) {
    const breadcrumbs = [
        { name: "Home", url: "https://carbonesg.online/" },
        { name: "Blog & Insights", url: "https://carbonesg.online/blog" }
    ];

    const schema = [
        {
            "@type": "CollectionPage",
            "name": "Statutory ESG & BRSR Insights | Carbon ESG Blog",
            "url": "https://carbonesg.online/blog",
            "description": "Guides, regulatory analysis, and worked case studies on SEBI BRSR Core, GRI Standards, GHG Protocol accounting, and on-device AI extraction.",
            "publisher": { "@id": "https://carbonesg.online/#organization" },
            "mainEntity": {
                "@type": "ItemList",
                "itemListElement": posts.map((post, idx) => ({
                    "@type": "ListItem",
                    "position": idx + 1,
                    "url": `https://carbonesg.online/blog/${post.slug}`,
                    "name": post.title
                }))
            }
        }
    ];

    const content = `
    <!-- Header -->
    <section class="py-16 border-b border-[#9caf88]/45 dark:border-[#1c4452] bg-gradient-to-b from-[#9caf88]/25 via-[#f7f5ef] to-[#f7f5ef] dark:from-[#0d2229] dark:via-[#09181e] dark:to-[#09181e] transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-3xl space-y-4">
                <span class="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#9caf88]/25 text-[#37462c] border border-[#9caf88]/60 dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] dark:border-[#5FAEBE]/30 inline-flex items-center gap-1.5">
                    <i class="fa-solid fa-book-open text-[#d9541e] dark:text-[#5FAEBE]"></i> Knowledge Base &amp; Regulatory Guides
                </span>
                <h1 class="text-4xl font-extrabold text-[#1f261c] dark:text-white tracking-tight">Statutory ESG &amp; Carbon Accounting Insights</h1>
                <p class="text-[#4a5445] dark:text-slate-300 text-base leading-relaxed">
                    Formula-driven guides and worked case studies on SEBI BRSR Core, GHG Protocol Scope 1-3 accounting, local AI extraction workflows, and corporate sustainability reporting.
                </p>
            </div>
        </div>
    </section>

    <!-- Articles Grid -->
    <section class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            ${posts.map(post => `
            <article class="rounded-2xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-8 flex flex-col justify-between hover:border-[#d9541e] dark:hover:border-[#5FAEBE] transition-all hover:shadow-xl hover:shadow-[#9caf88]/15 dark:hover:shadow-[#5FAEBE]/5 shadow-sm group">
                <div class="space-y-4">
                    <div class="flex items-center justify-between text-xs text-[#646f5e] dark:text-slate-400">
                        <span class="text-[#37462c] dark:text-[#5FAEBE] font-semibold bg-[#9caf88]/20 dark:bg-[#5FAEBE]/15 px-2.5 py-1 rounded border border-[#9caf88]/50 dark:border-[#5FAEBE]/30">
                            ${post.category || 'Regulatory Guide'}
                        </span>
                        <span><i class="fa-regular fa-clock mr-1"></i> ${post.readTime || '8 min read'}</span>
                    </div>

                    <h2 class="text-2xl font-bold text-[#1f261c] dark:text-white group-hover:text-[#d9541e] dark:group-hover:text-[#5FAEBE] transition-colors leading-snug">
                        <a href="/blog/${post.slug}">${post.title}</a>
                    </h2>

                    <p class="text-[#4a5445] dark:text-slate-300 text-sm leading-relaxed">
                        ${post.description}
                    </p>
                </div>

                <div class="pt-6 border-t border-[#9caf88]/40 dark:border-[#1c4452] mt-6 flex items-center justify-between text-xs text-[#646f5e] dark:text-slate-400">
                    <div class="flex items-center gap-2">
                        <div class="w-6 h-6 rounded-full bg-[#f7f5ef] dark:bg-[#09181e] border border-[#9caf88]/50 dark:border-[#1c4452] flex items-center justify-center text-[10px] text-[#4e5f3e] dark:text-[#5FAEBE]">
                            <i class="fa-solid fa-feather"></i>
                        </div>
                        <span class="text-[#283124] dark:text-slate-300">${post.author || 'Biswajit Roy'}</span>
                        <span class="text-[#9caf88]">•</span>
                        <span>${post.publishDate}</span>
                    </div>
                    <a href="/blog/${post.slug}" class="font-bold text-[#d9541e] dark:text-[#5FAEBE] hover:underline flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                        Read Article <i class="fa-solid fa-arrow-right"></i>
                    </a>
                </div>
            </article>
            `).join('')}
        </div>
    </section>

    <!-- Call to Action Banner -->
    <section class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-[#9caf88]/55 dark:border-[#1c4452] bg-gradient-to-r from-[#9caf88]/20 via-[#fcfbf7] to-[#9caf88]/20 dark:from-[#0d2229] dark:via-[#0f2932] dark:to-[#0d2229] p-8 sm:p-12 flex flex-col md:flex-row justify-between items-center gap-8 shadow-sm dark:shadow-xl">
            <div class="space-y-3 max-w-xl text-center md:text-left">
                <h2 class="text-2xl font-bold text-[#1f261c] dark:text-white">Need ESG Advisory or Custom Implementation?</h2>
                <p class="text-[#4a5445] dark:text-slate-300 text-sm">
                    Schedule a meeting with our ESG and engineering team to discuss BRSR Core or GRI reporting advisory, custom emission factor workflows, or deploying Carbon Engine across your organization. Independent statutory audit verification remains separate.
                </p>
            </div>
            <a href="/contact" class="px-6 py-3.5 rounded-xl bg-[#d9541e] hover:bg-[#bf4616] text-white dark:bg-[#f97316] dark:hover:bg-[#fb923c] dark:text-[#09181e] font-bold text-sm transition-all whitespace-nowrap shadow-lg shadow-[#d9541e]/20 dark:shadow-[#f97316]/25">
                Schedule a Meeting
            </a>
        </div>
    </section>
    `;

    return renderLayout({
        title: 'Statutory ESG & BRSR Insights | Carbon ESG Blog',
        description: 'Read guides, case studies, and compliance analysis on SEBI BRSR Core, Scope 1-3 GHG calculations, GRI Standards, and local AI architectures.',
        keywords: 'BRSR Core guides, GRI case studies, Scope 1 2 3 GHG calculation, SEBI BRSR compliance, on-device ESG AI, India grid EHV transmission losses',
        canonical: 'https://carbonesg.online/blog',
        activeNav: 'blog',
        breadcrumbs,
        schema,
        content
    });
}

module.exports = { renderBlogIndexPage };
