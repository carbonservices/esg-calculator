const { renderLayout } = require('../components/layout');

function renderDemosPage() {
    const breadcrumbs = [
        { name: "Home", url: "https://carbonesg.online/" },
        { name: "Demos & Media", url: "https://carbonesg.online/demos" }
    ];

    const schema = [
        {
            "@type": "VideoObject",
            "name": "Carbon Engine Desktop Walkthrough & Feature Demo",
            "description": "Demonstration of Carbon Engine free open-source C++ ESG reporting software, showing document ingestion, on-device AI extraction, review interface, and statutory report export.",
            "thumbnailUrl": "https://i.ytimg.com/vi/DcoYDrb0bxg/hqdefault.jpg",
            "uploadDate": "2026-10-31",
            "publisher": { "@id": "https://carbonesg.online/#organization" },
            "embedUrl": "https://www.youtube.com/embed/DcoYDrb0bxg",
            "contentUrl": "https://youtu.be/DcoYDrb0bxg"
        }
    ];

    const content = `
    <!-- Header with Brand Styling -->
    <section class="py-16 border-b border-[#9caf88]/45 dark:border-[#1c4452] bg-gradient-to-b from-[#9caf88]/25 via-[#f7f5ef] to-[#f7f5ef] dark:from-[#0d2229] dark:via-[#09181e] dark:to-[#09181e] transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-3xl space-y-4">
                <span class="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#9caf88]/25 text-[#37462c] border border-[#9caf88]/60 dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] dark:border-[#5FAEBE]/30 inline-flex items-center gap-1.5">
                    <i class="fa-brands fa-youtube text-[#d9541e] dark:text-rose-500"></i> Video Walkthrough
                </span>
                <h1 class="text-4xl font-extrabold text-[#1f261c] dark:text-white tracking-tight">Carbon Engine in Action</h1>
                <p class="text-[#4a5445] dark:text-slate-300 text-base leading-relaxed">
                    See how Carbon Engine reads corporate annual reports, Excel spreadsheets, and receipt images on your own workstation to draft SEBI BRSR disclosures with on-device AI.
                </p>
            </div>
        </div>
    </section>

    <!-- Main YouTube Video Player -->
    <section class="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div class="rounded-2xl overflow-hidden border border-[#9caf88]/55 dark:border-[#1c4452] bg-black shadow-2xl aspect-video">
            <iframe
                class="w-full h-full"
                src="https://www.youtube.com/embed/DcoYDrb0bxg?rel=0"
                title="Carbon Engine Desktop Walkthrough & Feature Demo"
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen>
            </iframe>
        </div>
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-5 rounded-xl bg-[#fcfbf7] dark:bg-[#0f2932] border border-[#9caf88]/45 dark:border-[#1c4452] shadow-sm">
            <div>
                <h2 class="text-lg font-bold text-[#1f261c] dark:text-white">Full Workflow Walkthrough</h2>
                <span class="text-xs text-[#646f5e] dark:text-slate-300">Extracting BRSR disclosures locally without uploading source documents</span>
            </div>
            <div class="flex flex-wrap items-center gap-3">
                <a href="https://youtu.be/DcoYDrb0bxg" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#9caf88]/20 hover:bg-[#9caf88]/35 text-[#2f3b26] border border-[#9caf88]/55 dark:bg-rose-500/10 dark:hover:bg-rose-500/20 dark:text-rose-400 font-semibold text-xs dark:border-rose-500/30 transition-colors">
                    <i class="fa-brands fa-youtube text-[#d9541e] dark:text-rose-400"></i> Watch on YouTube
                </a>
                <a href="/products/carbon-engine" class="px-4 py-2 rounded-lg bg-[#f7f5ef] dark:bg-white/5 hover:bg-[#9caf88]/20 dark:hover:bg-white/10 text-[#1f261c] dark:text-white font-semibold text-xs border border-[#9caf88]/55 dark:border-[#1c4452] transition-colors">
                    Product Details
                </a>
                <a href="https://github.com/carbonservices/carbon-engine/releases" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#d9541e] hover:bg-[#bf4616] text-white dark:bg-[#f97316] dark:hover:bg-[#fb923c] dark:text-[#09181e] font-bold text-xs transition-all shadow-md shadow-[#d9541e]/20 dark:shadow-[#f97316]/25">
                    <i class="fa-solid fa-download"></i> Download Free App
                </a>
            </div>
        </div>

        <!-- YouTube Channel Callout -->
        <div class="p-6 rounded-2xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-gradient-to-r from-[#9caf88]/15 via-[#fcfbf7] to-[#9caf88]/15 dark:from-[#0d2229] dark:via-[#0f2932] dark:to-[#0d2229] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 shadow-sm">
            <div class="flex items-start gap-4">
                <div class="w-11 h-11 rounded-xl bg-[#d9541e]/15 text-[#d9541e] dark:bg-rose-500/15 dark:text-rose-500 flex items-center justify-center text-xl flex-shrink-0 border border-[#d9541e]/30 dark:border-rose-500/25">
                    <i class="fa-brands fa-youtube"></i>
                </div>
                <div class="space-y-1">
                    <h3 class="text-base font-bold text-[#1f261c] dark:text-white">Carbon ESG YouTube Channel (<span class="font-mono text-[#4e5f3e] dark:text-[#5FAEBE]">@carbonesg</span>)</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Subscribe for step-by-step Carbon Engine tutorials, new release walkthroughs, BRSR Core calculation guides, and GRI reporting workflows.
                    </p>
                </div>
            </div>
            <a href="https://www.youtube.com/@carbonesg" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#d9541e] hover:bg-[#bf4616] dark:bg-[#f97316] dark:hover:bg-[#fb923c] text-white dark:text-[#09181e] font-semibold text-xs transition-colors whitespace-nowrap shadow-sm">
                <i class="fa-brands fa-youtube"></i> Visit @carbonesg <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
            </a>
        </div>
    </section>

    <!-- 3-Step Practical Walkthrough -->
    <section class="py-16 bg-[#efece2] dark:bg-[#0d2229]/60 border-t border-[#9caf88]/45 dark:border-[#1c4452] transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div class="text-center max-w-2xl mx-auto space-y-3">
                <span class="text-xs font-bold text-[#d9541e] dark:text-[#f97316] uppercase tracking-widest">How It Works</span>
                <h2 class="text-3xl font-extrabold text-[#1f261c] dark:text-white">Three Steps to a Review-Ready Draft</h2>
                <p class="text-[#4a5445] dark:text-slate-300 text-sm">Once the local AI models are downloaded, extraction runs offline on your own computer.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 space-y-4 shadow-sm">
                    <span class="text-2xl font-black text-[#d9541e] dark:text-[#f97316]">01</span>
                    <h3 class="text-lg font-bold text-[#1f261c] dark:text-white">Add Your Documents</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Add folders containing annual report PDFs, Excel spreadsheets (.xlsx), utility invoices, receipt images, and plain text files directly from your workstation.
                    </p>
                </div>

                <div class="rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 space-y-4 shadow-sm">
                    <span class="text-2xl font-black text-[#4e5f3e] dark:text-[#84CBD7]">02</span>
                    <h3 class="text-lg font-bold text-[#1f261c] dark:text-white">Local AI Extraction</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        On-device AI scans across 17 BRSR sections (Section A, Section B, and Principles 1 to 9), drafting mandatory metrics and narratives with statutory BRSR terminology.
                    </p>
                </div>

                <div class="rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 space-y-4 shadow-sm">
                    <span class="text-2xl font-black text-[#d9541e] dark:text-[#B4E0E8]">03</span>
                    <h3 class="text-lg font-bold text-[#1f261c] dark:text-white">Review, Update &amp; Export</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Inspect inferences alongside source excerpts, fill in missing items manually, refine extracted values, and export structured HTML or PDF reports.
                    </p>
                </div>
            </div>
        </div>
    </section>
    `;

    return renderLayout({
        title: 'Product Demo & Video Walkthrough | Carbon ESG',
        description: 'Watch video demonstrations of Carbon Engine and see how open-source, on-device software automates statutory SEBI BRSR drafting.',
        keywords: 'Carbon Engine demo, BRSR walkthrough video, @carbonesg YouTube, local AI BRSR extraction, Carbon ESG demo',
        canonical: 'https://carbonesg.online/demos',
        activeNav: 'demos',
        breadcrumbs,
        schema,
        content
    });
}

module.exports = { renderDemosPage };
