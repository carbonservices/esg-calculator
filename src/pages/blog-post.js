const { renderLayout } = require('../components/layout');
const {
    SITE_URL,
    RESEARCH_ORG_SCHEMA,
    GOOGLE_FAVORITES_SCRIPT_TAG,
    escapeHtml,
    getAssetVersion
} = require('../lib/site-constants');
const {
    renderGoogleFavoritesWidget,
    renderResearchDisclaimer
} = require('../components/research-blocks');

const TTS_SCRIPT_VERSION = getAssetVersion('js/blog-tts.js');
const TTS_CSS_VERSION = getAssetVersion('assets/blog-tts.css');

function renderBlogPostPage({ post, htmlContent }) {
    const canonical = `${SITE_URL}/blog/${post.slug}`;
    const safeTitle = escapeHtml(post.title);
    const safeDesc = escapeHtml(post.description);
    const safeAuthor = escapeHtml(post.author || 'Biswajit Roy');
    const safeCategory = escapeHtml(post.category || 'Regulatory Guide');
    const safeReadTime = escapeHtml(post.readTime || '8 min read');
    const safeDate = escapeHtml(post.publishDate);

    const breadcrumbs = [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Carbon ESG Research', url: `${SITE_URL}/blog` },
        { name: post.title, url: canonical }
    ];

    const schema = [
        RESEARCH_ORG_SCHEMA,
        {
            '@type': 'AnalysisNewsArticle',
            headline: post.title,
            description: post.description,
            image: `${SITE_URL}/assets/brand-banner.png`,
            datePublished: post.publishDate,
            dateModified: post.publishDate,
            articleSection: post.category || 'ESG Research',
            author: {
                '@type': 'Organization',
                name: 'Carbon ESG Research',
                url: `${SITE_URL}/blog`
            },
            editor: {
                '@type': 'Person',
                name: post.author || 'Biswajit Roy'
            },
            publisher: { '@id': `${SITE_URL}/#organization` },
            isPartOf: { '@id': `${SITE_URL}/blog#research` },
            mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
            keywords: post.keywords || 'Carbon ESG Research, BRSR Core, ESG reporting, carbon accounting'
        }
    ];

    const content = `
    <!-- Article Header -->
    <header class="py-14 sm:py-16 border-b border-[#9caf88]/40 dark:border-[#1c4452] bg-[#efece2]/65 dark:bg-[#0b1e25] transition-colors">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <p class="text-xs text-[#596453] dark:text-slate-400">
                ${safeCategory} &middot; ${safeReadTime} &middot; Published ${safeDate}
            </p>
            <h1 class="editorial-h1 text-[#1e271c] dark:text-[#f4f3ee]">${safeTitle}</h1>
            <p class="editorial-prose text-base sm:text-lg text-[#384233] dark:text-slate-300">${safeDesc}</p>

            <div class="pt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#596453] dark:text-slate-400 border-t border-[#9caf88]/40 dark:border-[#1c4452]">
                <div>
                    <span class="font-medium text-[#1e271c] dark:text-white">${safeAuthor}</span>
                    <span class="mx-1.5">&middot;</span>
                    <a href="/blog" class="hover:text-[#c2491a] dark:hover:text-[#7bc0cd]">Carbon ESG Research</a>
                    <span class="mx-1.5">&middot;</span>
                    <span>Independent primary-source analysis</span>
                </div>
                <div class="flex items-center gap-3">
                    <span>Share:</span>
                    <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(canonical)}" target="_blank" rel="noopener noreferrer" class="hover:text-[#c2491a] dark:hover:text-[#7bc0cd]" aria-label="Share on X">
                        <i class="fa-brands fa-x-twitter text-sm" aria-hidden="true"></i>
                    </a>
                    <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonical)}" target="_blank" rel="noopener noreferrer" class="hover:text-[#c2491a] dark:hover:text-[#7bc0cd]" aria-label="Share on LinkedIn">
                        <i class="fa-brands fa-linkedin text-sm" aria-hidden="true"></i>
                    </a>
                </div>
            </div>
        </div>
    </header>

    <!-- Main Article Body & Sticky Sidebar -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div class="lg:col-span-8 space-y-6">
                <!-- Local Browser Text-to-Speech Reader -->
                <section id="blog-tts-player" class="rounded-2xl border border-[#9caf88]/55 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-4 sm:p-5 shadow-sm space-y-3" aria-label="Article audio reader" data-tts-state="idle">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex items-center gap-2 text-xs font-semibold text-[#1f261c] dark:text-white">
                            <span class="tts-indicator w-2 h-2 rounded-full bg-[#9caf88] dark:bg-[#5FAEBE]" aria-hidden="true"></span>
                            <span>Listen to this article</span>
                            <span class="font-normal text-[#646f5e] dark:text-slate-400">· Local browser audio</span>
                        </div>
                        <p id="tts-status" role="status" class="text-xs text-[#4a5445] dark:text-slate-300 m-0">Ready to read aloud.</p>
                    </div>

                    <div class="flex flex-wrap items-center gap-3">
                        <div id="tts-toolbar" role="toolbar" focusgroup="toolbar wrap" aria-label="Audio playback controls" aria-controls="blog-article-content" class="flex flex-wrap items-center gap-1.5">
                            <div role="group" aria-label="Playback" class="flex items-center gap-1.5">
                                <button type="button" id="tts-play-btn" class="tts-btn tts-btn-primary" aria-label="Play article audio">
                                    <i class="fa-solid fa-play text-[11px]" aria-hidden="true"></i>
                                    <span>Play</span>
                                </button>
                                <button type="button" id="tts-pause-btn" class="tts-btn" aria-label="Pause article audio" aria-disabled="true">
                                    <i class="fa-solid fa-pause text-[11px]" aria-hidden="true"></i>
                                    <span>Pause</span>
                                </button>
                                <button type="button" id="tts-stop-btn" class="tts-btn" aria-label="Stop article audio" aria-disabled="true">
                                    <i class="fa-solid fa-stop text-[11px]" aria-hidden="true"></i>
                                    <span>Stop</span>
                                </button>
                            </div>
                            <span role="separator" aria-orientation="vertical" class="tts-separator"></span>
                            <div role="group" aria-label="Section navigation" class="flex items-center gap-1.5">
                                <button type="button" id="tts-prev-btn" class="tts-btn tts-btn-icon" aria-label="Previous section" title="Previous section" aria-disabled="true">
                                    <i class="fa-solid fa-backward-step text-xs" aria-hidden="true"></i>
                                </button>
                                <button type="button" id="tts-next-btn" class="tts-btn tts-btn-icon" aria-label="Next section" title="Next section">
                                    <i class="fa-solid fa-forward-step text-xs" aria-hidden="true"></i>
                                </button>
                            </div>
                        </div>

                        <div class="flex flex-wrap items-center gap-3 sm:ml-auto">
                            <div class="flex items-center gap-1.5">
                                <label for="tts-rate-select" class="text-xs font-medium text-[#4a5445] dark:text-slate-300">Speed</label>
                                <select id="tts-rate-select" class="tts-select">
                                    <option value="0.75">0.75×</option>
                                    <option value="1" selected>1×</option>
                                    <option value="1.25">1.25×</option>
                                    <option value="1.5">1.5×</option>
                                    <option value="1.75">1.75×</option>
                                    <option value="2">2×</option>
                                </select>
                            </div>
                            <div class="flex items-center gap-1.5">
                                <label for="tts-voice-select" class="text-xs font-medium text-[#4a5445] dark:text-slate-300">Voice</label>
                                <select id="tts-voice-select" class="tts-select max-w-[11rem] sm:max-w-[13rem]">
                                    <option value="">Default English</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div class="space-y-1.5">
                        <progress id="tts-progress" class="tts-progress w-full" value="0" max="100" aria-label="Reading progress"></progress>
                        <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#646f5e] dark:text-slate-400">
                            <span id="tts-section-label">Not started</span>
                            <span id="tts-time-label">Estimating length…</span>
                        </div>
                    </div>
                </section>

                <!-- Article Markdown Content -->
                <article id="blog-article-content" class="max-w-none text-[#283124] dark:text-slate-200 text-sm sm:text-base leading-relaxed space-y-4">
                    ${htmlContent}
                </article>

                <!-- Standard Research Disclaimer & Google Favorites (Outside TTS article scope) -->
                <aside aria-label="Research disclaimer and follow links" class="mt-10 pt-6 border-t border-[#9caf88]/45 dark:border-[#1c4452] space-y-5">
                    ${renderResearchDisclaimer({ compact: true })}
                    ${renderGoogleFavoritesWidget('Prefer Carbon ESG Research on Google')}
                </aside>
            </div>

            <!-- Sticky Sidebar -->
            <aside class="lg:col-span-4 space-y-6">
                <div class="sticky top-24 space-y-6">
                    <div class="border-t-2 border-[#c2491a] dark:border-[#e8792c] pt-5 pb-6 px-6 bg-[#fcfbf7] dark:bg-[#0f2932] rounded-b-xl border-x border-b border-x-[#9caf88]/35 border-b-[#9caf88]/40 dark:border-x-[#1c4452] dark:border-b-[#1c4452] space-y-3.5">
                        <p class="text-xs text-[#596453] dark:text-[#f2be97]">Desktop application</p>
                        <h3 class="editorial-serif text-xl text-[#1e271c] dark:text-white">Carbon Engine</h3>
                        <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                            Process annual report PDFs, Excel spreadsheets, and receipt images locally on your workstation to draft BRSR filings offline.
                        </p>
                        <a href="/products/carbon-engine#download" class="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#c2491a] hover:bg-[#a63d14] text-white dark:bg-[#e8792c] dark:hover:bg-[#f2914b] dark:text-[#09181e] font-semibold text-xs">
                            <i class="fa-solid fa-download" aria-hidden="true"></i> Download Desktop App
                        </a>
                    </div>

                    <div class="border-t-2 border-[#7f9668] dark:border-[#5FAEBE] pt-5 pb-6 px-6 bg-[#fcfbf7] dark:bg-[#0f2932]/85 rounded-b-xl border-x border-b border-x-[#9caf88]/35 border-b-[#9caf88]/40 dark:border-x-[#1c4452] dark:border-b-[#1c4452] space-y-3.5">
                        <p class="text-xs text-[#596453] dark:text-[#9cd2dc]">Browser workspace</p>
                        <h3 class="editorial-serif text-lg text-[#1e271c] dark:text-white">Online Calculator</h3>
                        <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                            Check Scope 1 and Scope 2 metrics, water and waste balances, and GRI readiness in your browser while keeping financial records local.
                        </p>
                        <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-2 py-2 rounded-lg bg-[#f7f5ef] hover:bg-[#efece2] dark:bg-[#09181e] dark:hover:bg-[#143642] text-[#1e271c] dark:text-[#7bc0cd] font-medium text-xs border border-[#7f9668]/55 dark:border-[#5FAEBE]/40">
                            Launch Calculator <i class="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-70 ml-1" aria-hidden="true"></i>
                        </a>
                    </div>

                    <div class="pt-1 text-center">
                        <a href="/blog" class="text-xs text-[#596453] dark:text-slate-400 hover:text-[#c2491a] dark:hover:text-[#7bc0cd] underline underline-offset-4 decoration-[#9caf88]/50 inline-flex items-center gap-1.5">
                            Back to all articles
                        </a>
                    </div>
                </div>
            </aside>
        </div>
    </div>
    <script src="/js/blog-tts.js?v=${TTS_SCRIPT_VERSION}" defer></script>
    `;

    return renderLayout({
        title: `${post.title} | Carbon ESG Research`,
        description: post.description,
        keywords: `${post.keywords || 'ESG reporting, BRSR Core'}, Carbon ESG Research, independent climate analysis`,
        ogType: 'article',
        articleMeta: {
            publishDate: post.publishDate,
            author: 'Carbon ESG Research',
            section: post.category || 'ESG & Statutory Reporting'
        },
        canonical,
        activeNav: 'blog',
        extraHead: `    <link rel="stylesheet" href="/assets/blog-tts.css?v=${TTS_CSS_VERSION}">\n    ${GOOGLE_FAVORITES_SCRIPT_TAG}`,
        breadcrumbs,
        schema,
        content
    });
}

module.exports = { renderBlogPostPage };
