const { renderLayout } = require('../components/layout');
const {
    SITE_URL,
    ARTICLE_IMAGES,
    RESEARCH_ORG_SCHEMA,
    GOOGLE_FAVORITES_SCRIPT_TAG,
    escapeHtml
} = require('../lib/site-constants');
const {
    renderGoogleFavoritesWidget,
    renderResearchDisclaimer
} = require('../components/research-blocks');

function renderBlogIndexPage(posts = []) {
    const breadcrumbs = [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Carbon ESG Research', url: `${SITE_URL}/blog` }
    ];

    const schema = [
        RESEARCH_ORG_SCHEMA,
        {
            '@type': 'CollectionPage',
            name: 'Carbon ESG Research | Independent Climate Policy & Reporting Analysis',
            url: `${SITE_URL}/blog`,
            description: 'Independent research, data analysis, regulatory briefs, and worked case studies from Carbon ESG Research on SEBI BRSR Core, GRI Standards, GHG accounting, COP31, and industrial decarbonization.',
            publisher: { '@id': `${SITE_URL}/blog#research` },
            mainEntity: {
                '@type': 'ItemList',
                itemListElement: posts.map((post, idx) => ({
                    '@type': 'ListItem',
                    position: idx + 1,
                    url: `${SITE_URL}/blog/${post.slug}`,
                    name: post.title
                }))
            }
        }
    ];

    const content = `
    <!-- Editorial Header with Blended Panorama -->
    <section class="relative overflow-hidden py-16 sm:py-20 border-b border-[#9caf88]/40 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#09181e]" style="isolation: isolate;">
        <img
            src="/assets/blog/cop31/asia-atlas-panorama.jpg"
            alt=""
            aria-hidden="true"
            class="absolute inset-0 w-full h-full object-cover object-center opacity-35 dark:opacity-20 pointer-events-none select-none"
        >
        <div class="editorial-hero-scrim absolute inset-0 pointer-events-none"></div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="max-w-2xl space-y-4">
                <p class="text-xs font-medium tracking-wide text-[#4e5f3e] dark:text-[#7bc0cd]">An independent research outlet of Carbon ESG</p>
                <h1 class="editorial-h1 text-[#1e271c] dark:text-[#f4f3ee]">Carbon ESG Research</h1>
                <p class="editorial-prose text-[#384233] dark:text-slate-200 text-base">
                    Independent data analysis, regulatory briefs, and worked case studies examining climate policy, industrial decarbonization, SEBI BRSR Core, GRI Standards, and emissions accounting across India and Asia. Every piece draws from primary filings, public datasets, and cited official documents.
                </p>
                <div class="pt-1">
                    ${renderGoogleFavoritesWidget('Add Carbon ESG Research as a preferred source on Google')}
                </div>
            </div>
        </div>
    </section>

    <!-- Articles Grid -->
    <section class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
            ${posts.map((post) => {
                const coverImg = ARTICLE_IMAGES[post.slug] || '';
                const safeSlug = encodeURIComponent(post.slug);
                const safeTitle = escapeHtml(post.title);
                const safeDesc = escapeHtml(post.description);
                return `
            <article class="rounded-xl overflow-hidden border border-[#9caf88]/40 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] flex flex-col justify-between">
                <div>
                    ${coverImg ? `
                    <a href="/blog/${safeSlug}" class="block aspect-[16/9] overflow-hidden bg-[#efece2] dark:bg-[#09181e]">
                        <img src="${coverImg}" alt="${safeTitle}" loading="lazy" class="w-full h-full object-cover">
                    </a>
                    ` : ''}
                    <div class="p-7 sm:p-8 space-y-3.5">
                        <p class="text-xs text-[#596453] dark:text-slate-400">
                            ${escapeHtml(post.category || 'Regulatory Guide')} &middot; ${escapeHtml(post.readTime || '8 min read')}
                        </p>
                        <h2 class="editorial-serif text-2xl text-[#1e271c] dark:text-white leading-snug hover:text-[#c2491a] dark:hover:text-[#7bc0cd]">
                            <a href="/blog/${safeSlug}">${safeTitle}</a>
                        </h2>
                        <p class="editorial-prose text-[#4a5445] dark:text-slate-300 text-sm">${safeDesc}</p>
                    </div>
                </div>

                <div class="px-7 sm:px-8 pb-6 pt-4 border-t border-[#9caf88]/30 dark:border-[#1c4452]/80 flex items-center justify-between text-xs text-[#596453] dark:text-slate-400">
                    <span>${escapeHtml(post.author || 'Biswajit Roy')} &middot; ${escapeHtml(post.publishDate)}</span>
                    <a href="/blog/${safeSlug}" class="font-medium text-[#c2491a] dark:text-[#7bc0cd] underline underline-offset-4 decoration-current/40 hover:decoration-current">
                        Read article
                    </a>
                </div>
            </article>`;
            }).join('')}
        </div>
    </section>

    <!-- Standard Research Disclaimer -->
    <section class="py-10 border-t border-[#9caf88]/40 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#09181e]" aria-label="Research disclaimer">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            ${renderResearchDisclaimer()}
        </div>
    </section>

    <!-- Quiet Advisory Note -->
    <section class="py-16 border-t border-[#9caf88]/40 dark:border-[#1c4452] bg-[#efece2] dark:bg-[#0b1e25]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div class="space-y-2 max-w-xl">
                <h2 class="editorial-h2 text-[#1e271c] dark:text-[#f4f3ee]">Questions about a filing or workflow?</h2>
                <p class="editorial-prose text-[#4a5445] dark:text-slate-300 text-sm">
                    Schedule time with our ESG and engineering team to discuss BRSR Core or GRI reporting, custom emission factors, or running Carbon Engine locally. Independent statutory verification remains separate.
                </p>
            </div>
            <a href="/contact" class="px-6 py-3 rounded-lg bg-[#c2491a] hover:bg-[#a63d14] text-white dark:bg-[#e8792c] dark:hover:bg-[#f2914b] dark:text-[#09181e] font-semibold text-sm whitespace-nowrap">
                Schedule a Meeting
            </a>
        </div>
    </section>
    `;

    return renderLayout({
        title: 'Carbon ESG Research | Independent Climate Policy & Reporting Analysis',
        description: 'Carbon ESG Research is the independent research outlet of Carbon ESG, publishing primary-source analysis, regulatory briefs, and worked case studies on SEBI BRSR Core, GRI Standards, COP31, and industrial decarbonization.',
        keywords: 'Carbon ESG Research, independent climate research India, ESG data analysis, SEBI BRSR Core case studies, GRI Standards research, COP31 India Asia analysis, industrial decarbonization India, GHG accounting research',
        canonical: `${SITE_URL}/blog`,
        activeNav: 'blog',
        extraHead: GOOGLE_FAVORITES_SCRIPT_TAG,
        breadcrumbs,
        schema,
        content
    });
}

module.exports = { renderBlogIndexPage };
