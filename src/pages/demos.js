const { renderLayout } = require('../components/layout');

function renderDemosPage() {
    const breadcrumbs = [
        { name: "Home", url: "https://carbonesg.online/" },
        { name: "Demos & Media", url: "https://carbonesg.online/demos" }
    ];

    const schema = [
        {
            "@type": "VideoObject",
            "name": "Carbon Engine | 100% Private and Offline ESG BRSR Compliance Software",
            "description": "Walkthrough of Carbon Engine, free open-source desktop software for drafting SEBI BRSR disclosures locally from annual report PDFs, Excel workbooks, and receipt images with on-device AI extraction, side-by-side review, and HTML/PDF export.",
            "thumbnailUrl": [
                "https://i.ytimg.com/vi/DcoYDrb0bxg/maxresdefault.jpg",
                "https://i.ytimg.com/vi/DcoYDrb0bxg/sddefault.jpg",
                "https://i.ytimg.com/vi/DcoYDrb0bxg/hqdefault.jpg"
            ],
            "uploadDate": "2026-11-10T12:06:59-08:00",
            "duration": "PT1M27S",
            "embedUrl": "https://www.youtube.com/embed/DcoYDrb0bxg",
            "url": "https://carbonesg.online/demos",
            "sameAs": "https://youtu.be/DcoYDrb0bxg",
            "inLanguage": "en",
            "isFamilyFriendly": true,
            "publisher": { "@id": "https://carbonesg.online/#organization" }
        }
    ];

    const content = `
    <!-- Dedicated Video Watch Page -->
    <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12 space-y-6">
        <div class="rounded-xl overflow-hidden border border-[#9caf88]/45 dark:border-[#1c4452] bg-black aspect-video shadow-sm">
            <iframe
                class="w-full h-full"
                width="1280"
                height="720"
                src="https://www.youtube.com/embed/DcoYDrb0bxg?rel=0"
                title="Carbon Engine | 100% Private and Offline ESG BRSR Compliance Software"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen>
            </iframe>
        </div>

        <div class="space-y-4 pb-8 border-b border-[#9caf88]/40 dark:border-[#1c4452]">
            <div class="space-y-2">
                <h1 class="editorial-serif text-2xl sm:text-3xl font-normal text-[#1e271c] dark:text-[#f4f3ee] leading-snug">
                    Carbon Engine | 100% Private and Offline ESG BRSR Compliance Software
                </h1>
                <p class="text-xs text-[#596453] dark:text-slate-400">
                    Published <time datetime="2026-11-10T12:06:59-08:00">November 10, 2026</time> &middot; 1:27 &middot;
                    <a href="https://www.youtube.com/@carbonesg" target="_blank" rel="noopener noreferrer" class="text-[#37462c] dark:text-[#7bc0cd] hover:underline">@carbonesg</a>
                </p>
            </div>

            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <p class="editorial-prose text-sm text-[#384233] dark:text-slate-300 max-w-2xl">
                    Demonstration of Carbon Engine reading annual report PDFs, Excel spreadsheets (.xlsx), utility invoices, and receipt images locally on a workstation to draft SEBI BRSR disclosures without uploading source files to a remote cloud.
                </p>
                <div class="flex flex-wrap items-center gap-3 text-sm flex-shrink-0">
                    <a href="https://youtu.be/DcoYDrb0bxg" target="_blank" rel="noopener noreferrer" class="font-medium text-[#37462c] dark:text-[#7bc0cd] underline underline-offset-4 decoration-[#7f9668]/60 hover:text-[#c2491a] inline-flex items-center gap-1.5">
                        <i class="fa-brands fa-youtube text-[#c2491a] dark:text-[#f2914b]" aria-hidden="true"></i> Watch on YouTube
                    </a>
                    <a href="https://github.com/carbonservices/carbon-engine/releases" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#c2491a] hover:bg-[#a63d14] text-white dark:bg-[#e8792c] dark:hover:bg-[#f2914b] dark:text-[#09181e] font-semibold text-xs">
                        <i class="fa-solid fa-download" aria-hidden="true"></i> Download App
                    </a>
                </div>
            </div>
        </div>

        <!-- Concise Walkthrough Summary -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
            <div class="space-y-1.5">
                <p class="text-xs font-medium text-[#c2491a] dark:text-[#e8792c]">01 &middot; Add documents</p>
                <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                    Select local folders with annual report PDFs, Excel workbooks, invoices, receipt images, or plain text files.
                </p>
            </div>
            <div class="space-y-1.5">
                <p class="text-xs font-medium text-[#c2491a] dark:text-[#e8792c]">02 &middot; Local extraction</p>
                <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                    On-device AI maps disclosures across 17 BRSR sections covering Section A, Section B, and Principles 1 through 9.
                </p>
            </div>
            <div class="space-y-1.5">
                <p class="text-xs font-medium text-[#c2491a] dark:text-[#e8792c]">03 &middot; Review and export</p>
                <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                    Verify inferences against source excerpts, edit missing items, and export HTML or PDF drafts.
                </p>
            </div>
        </div>

        <div class="pt-6 border-t border-[#9caf88]/35 dark:border-[#1c4452] flex flex-wrap items-center justify-between gap-3 text-xs text-[#596453] dark:text-slate-400">
            <span>More tutorials and release walkthroughs on <a href="https://www.youtube.com/@carbonesg" target="_blank" rel="noopener noreferrer" class="text-[#37462c] dark:text-[#7bc0cd] underline underline-offset-2">@carbonesg</a></span>
            <div class="flex items-center gap-4">
                <a href="/products/carbon-engine" class="hover:text-[#c2491a] dark:hover:text-[#7bc0cd] underline underline-offset-2">Product details</a>
                <a href="https://github.com/carbonservices/carbon-engine/issues" target="_blank" rel="noopener noreferrer" class="hover:text-[#c2491a] dark:hover:text-[#7bc0cd] underline underline-offset-2">Report an issue</a>
            </div>
        </div>
    </section>
    `;

    return renderLayout({
        title: 'Carbon Engine Demo Video | Offline SEBI BRSR Software Walkthrough',
        description: 'Watch the 1:27 walkthrough of Carbon Engine, free open-source desktop software for drafting SEBI BRSR reports privately on your own computer.',
        keywords: 'Carbon Engine demo, BRSR walkthrough video, @carbonesg YouTube, local AI BRSR extraction, Carbon ESG demo',
        canonical: 'https://carbonesg.online/demos',
        ogType: 'video.other',
        ogImage: 'https://i.ytimg.com/vi/DcoYDrb0bxg/maxresdefault.jpg',
        ogImageAlt: 'Carbon Engine desktop walkthrough video thumbnail',
        extraHead: `    <meta property="og:video" content="https://www.youtube.com/embed/DcoYDrb0bxg">
    <meta property="og:video:secure_url" content="https://www.youtube.com/embed/DcoYDrb0bxg">
    <meta property="og:video:type" content="text/html">
    <meta property="og:video:width" content="1280">
    <meta property="og:video:height" content="720">
    <meta property="video:release_date" content="2026-11-10T12:06:59-08:00">
    <meta property="video:duration" content="87">`,
        activeNav: 'demos',
        breadcrumbs,
        schema,
        content
    });
}

module.exports = { renderDemosPage };
