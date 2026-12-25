const { renderLayout } = require('../components/layout');

function renderCarbonEnginePage() {
    const schema = [
        {
            "@type": "SoftwareApplication",
            "name": "Carbon Engine",
            "operatingSystem": ["Windows 10", "Windows 11", "Ubuntu 24.04", "Debian Linux x86_64"],
            "applicationCategory": "BusinessApplication",
            "softwareVersion": "1.0.0",
            "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
            },
            "description": "Free and open-source on-device desktop application that parses PDFs, Excel spreadsheets, and receipt images to draft statutory BRSR reports using local AI.",
            "publisher": { "@id": "https://carbonesg.online/#organization" },
            "license": "https://www.gnu.org/licenses/gpl-3.0.en.html",
            "downloadUrl": "https://github.com/carbonservices/carbon-engine/releases/latest",
            "featureList": [
                "Reads PDFs, Excel workbooks (.xlsx), plain text, and receipt images locally",
                "Drafts both mandatory metrics and qualitative narratives using statutory BRSR terminology",
                "Side-by-side review interface to fill missing fields and update inferred entries",
                "Extraction across 17 BRSR sections (Section A, Section B, and Principles 1 to 9)",
                "On-device AI processing with zero cloud document uploads",
                "Export structured reports to standalone HTML and PDF"
            ]
        }
    ];

    const breadcrumbs = [
        { name: "Home", url: "https://carbonesg.online/" },
        { name: "Products", url: "https://carbonesg.online/products/carbon-engine" },
        { name: "Carbon Engine", url: "https://carbonesg.online/products/carbon-engine" }
    ];

    const content = `
    <!-- Editorial Hero Blended with Industrial Transition Illustration -->
    <section class="relative overflow-hidden py-16 sm:py-24 border-b border-[#9caf88]/40 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#09181e]" style="isolation: isolate;">
        <img
            src="/assets/blog/cop31/india-clean-industry-landscape.jpg"
            alt="Editorial illustration of industrial facilities transitioning alongside solar farms, wind turbines, clean rivers, and farmland"
            width="1600"
            height="900"
            fetchpriority="high"
            class="absolute inset-0 w-full h-full object-cover object-right opacity-65 dark:opacity-28 pointer-events-none select-none"
        >
        <div class="editorial-hero-scrim absolute inset-0 pointer-events-none"></div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="max-w-2xl space-y-5">
                <p class="text-xs font-medium tracking-wide text-[#4e5f3e] dark:text-[#7bc0cd]">Desktop application &middot; Free and open-source</p>
                <h1 class="editorial-h1 text-[#1e271c] dark:text-[#f4f3ee]">
                    Carbon Engine: private document extraction on your own desk
                </h1>
                <p class="editorial-prose text-base sm:text-lg text-[#384233] dark:text-slate-200">
                    Read annual report PDFs, Excel spreadsheets, and receipt images locally to draft SEBI BRSR filings without uploading files to external servers. Verify citations, fill missing fields, and edit every line before export.
                </p>
                <div class="pt-2 flex flex-wrap gap-3.5">
                    <a href="#download" class="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#c2491a] hover:bg-[#a63d14] text-white dark:bg-[#e8792c] dark:hover:bg-[#f2914b] dark:text-[#09181e] font-semibold text-sm">
                        <i class="fa-solid fa-download text-xs" aria-hidden="true"></i> Download Free App
                    </a>
                    <a href="/demos" class="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#fcfbf7]/95 hover:bg-[#efece2] dark:bg-[#0f2932]/90 dark:hover:bg-[#163a47] text-[#1e271c] dark:text-[#cfe9ee] text-sm font-medium border border-[#7f9668]/55 dark:border-[#5FAEBE]/40">
                        Watch walkthrough
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- Four-Step Reporting Workflow -->
    <section class="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-14 space-y-2.5">
            <p class="text-xs font-medium tracking-wide text-[#4e5f3e] dark:text-[#7bc0cd]">Reporting workflow</p>
            <h2 class="editorial-h2 text-[#1e271c] dark:text-[#f4f3ee]">From source folders to review-ready drafts</h2>
            <p class="editorial-prose text-sm text-[#4a5445] dark:text-slate-300">Four practical steps designed to reduce manual copy-pasting across multi-page filings.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div class="border-t border-[#9caf88] dark:border-[#2a5b6c] pt-5 space-y-3">
                <span class="editorial-serif text-3xl text-[#c2491a] dark:text-[#e8792c]">01</span>
                <h3 class="editorial-serif text-lg text-[#1e271c] dark:text-white">Multi-format ingestion</h3>
                <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                    Add local folders holding annual report PDFs, Excel workbooks (.xlsx), utility bills, receipt images (.png/.jpg), and plain text records.
                </p>
            </div>

            <div class="border-t border-[#9caf88] dark:border-[#2a5b6c] pt-5 space-y-3">
                <span class="editorial-serif text-3xl text-[#c2491a] dark:text-[#e8792c]">02</span>
                <h3 class="editorial-serif text-lg text-[#1e271c] dark:text-white">Local extraction</h3>
                <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                    Local Gemma 2 2B and BGE-Small models scan all 17 BRSR sections, populating metrics and narratives using statutory phrasing.
                </p>
            </div>

            <div class="border-t border-[#9caf88] dark:border-[#2a5b6c] pt-5 space-y-3">
                <span class="editorial-serif text-3xl text-[#c2491a] dark:text-[#e8792c]">03</span>
                <h3 class="editorial-serif text-lg text-[#1e271c] dark:text-white">Balance validation</h3>
                <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                    Verifies water withdrawal equals consumption plus discharge and flags legacy waste stock discrepancies before external review.
                </p>
            </div>

            <div class="border-t border-[#9caf88] dark:border-[#2a5b6c] pt-5 space-y-3">
                <span class="editorial-serif text-3xl text-[#c2491a] dark:text-[#e8792c]">04</span>
                <h3 class="editorial-serif text-lg text-[#1e271c] dark:text-white">Review and export</h3>
                <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                    Inspect extracted lines beside source excerpts, fill missing disclosures, lock verified records, and export HTML or PDF reports.
                </p>
            </div>
        </div>
    </section>

    <!-- Practical Capabilities (Open Editorial Columns) -->
    <section class="py-16 sm:py-20 bg-[#f7f5ef] dark:bg-[#09181e] border-t border-[#9caf88]/40 dark:border-[#1c4452]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-2xl mb-14 space-y-2.5">
                <p class="text-xs font-medium tracking-wide text-[#4e5f3e] dark:text-[#7bc0cd]">Key capabilities</p>
                <h2 class="editorial-h2 text-[#1e271c] dark:text-[#f4f3ee]">Built for everyday reporting work</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
                <div class="border-t border-[#9caf88]/55 dark:border-[#1c4452] pt-5 space-y-2">
                    <h3 class="editorial-serif text-lg text-[#1e271c] dark:text-white">Offline document processing</h3>
                    <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Protects unpublished corporate records (SEBI PIT Rules). Once the ~1.65 GB AI models download, extraction runs offline on your machine.
                    </p>
                </div>

                <div class="border-t border-[#9caf88]/55 dark:border-[#1c4452] pt-5 space-y-2">
                    <h3 class="editorial-serif text-lg text-[#1e271c] dark:text-white">Runs on standard workstations</h3>
                    <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Pre-built installers target standard x86_64 CPUs with AVX2 support. Optional NVIDIA CUDA acceleration is available when built from source.
                    </p>
                </div>

                <div class="border-t border-[#9caf88]/55 dark:border-[#1c4452] pt-5 space-y-2">
                    <h3 class="editorial-serif text-lg text-[#1e271c] dark:text-white">Mandatory metrics and narratives</h3>
                    <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Populates both quantitative indicators (Scope 1 and 2 emissions, energy, water, waste) and narrative answers in SEBI BRSR wording.
                    </p>
                </div>

                <div class="border-t border-[#9caf88]/55 dark:border-[#1c4452] pt-5 space-y-2">
                    <h3 class="editorial-serif text-lg text-[#1e271c] dark:text-white">Balance and variance checks</h3>
                    <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Checks water withdrawal against consumption and discharge, and highlights historical legacy waste stock variances clearly.
                    </p>
                </div>

                <div class="border-t border-[#9caf88]/55 dark:border-[#1c4452] pt-5 space-y-2">
                    <h3 class="editorial-serif text-lg text-[#1e271c] dark:text-white">Manual fill and post-AI edits</h3>
                    <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Side-by-side review lets you enter missing items manually and refine inferred fields, with optional GitHub bug reporting when online.
                    </p>
                </div>

                <div class="border-t border-[#9caf88]/55 dark:border-[#1c4452] pt-5 space-y-2">
                    <h3 class="editorial-serif text-lg text-[#1e271c] dark:text-white">Standalone HTML and PDF export</h3>
                    <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Lock verified drafts to generate standalone HTML documents or executive PDFs ready for review meetings and audit prep.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Download Section -->
    <section id="download" class="relative overflow-hidden py-16 sm:py-24 bg-[#efece2] dark:bg-[#0b1e25] border-y border-[#9caf88]/40 dark:border-[#1c4452]" style="isolation: isolate;">
        <svg aria-hidden="true" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" class="absolute inset-0 w-full h-full pointer-events-none select-none">
            <g fill="none" stroke="var(--ed-contour)" stroke-width="1.2">
                <path d="M-80 120 C 260 40, 520 260, 860 150 C 1040 95, 1140 160, 1280 110"/>
                <path d="M-80 190 C 260 110, 520 330, 860 220 C 1040 165, 1140 230, 1280 180"/>
                <path d="M-80 260 C 260 180, 520 400, 860 290 C 1040 235, 1140 300, 1280 250"/>
            </g>
        </svg>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="max-w-xl mx-auto text-center mb-12 space-y-2.5">
                <h2 class="editorial-h2 text-[#1e271c] dark:text-[#f4f3ee]">Download Carbon Engine</h2>
                <p class="text-[#4a5445] dark:text-slate-300 text-sm">Free and open-source (GPLv3) desktop installers for Windows and Linux.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div class="border-t-2 border-[#c2491a] dark:border-[#e8792c] rounded-b-xl border-x border-b border-x-[#9caf88]/35 border-b-[#9caf88]/40 dark:border-x-[#1c4452] dark:border-b-[#1c4452] bg-[#fcfbf7]/90 dark:bg-[#0f2932]/90 p-7 sm:p-8 flex flex-col justify-between space-y-6">
                    <div class="space-y-3">
                        <p class="text-xs text-[#596453] dark:text-[#f2be97] flex items-center gap-2">
                            <i class="fa-brands fa-windows" aria-hidden="true"></i> Windows installer
                        </p>
                        <h3 class="editorial-serif text-xl text-[#1e271c] dark:text-white">Windows 10 / 11 (64-bit)</h3>
                        <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                            Standalone installer containing the interactive client, background engine, and system tray companion.
                        </p>
                        <div class="space-y-1 text-xs text-[#596453] dark:text-slate-400 font-mono pt-1">
                            <div>CarbonESG-*-Windows-x64.exe</div>
                            <div>64-bit Windows 10/11, AVX2 CPU</div>
                        </div>
                    </div>
                    <a href="https://github.com/carbonservices/carbon-engine/releases/latest" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#c2491a] hover:bg-[#a63d14] text-white dark:bg-[#e8792c] dark:hover:bg-[#f2914b] dark:text-[#09181e] font-semibold text-sm">
                        <i class="fa-solid fa-download text-xs" aria-hidden="true"></i> Download for Windows (.exe)
                    </a>
                </div>

                <div class="border-t-2 border-[#7f9668] dark:border-[#5FAEBE] rounded-b-xl border-x border-b border-x-[#9caf88]/35 border-b-[#9caf88]/40 dark:border-x-[#1c4452] dark:border-b-[#1c4452] bg-[#fcfbf7]/90 dark:bg-[#0f2932]/90 p-7 sm:p-8 flex flex-col justify-between space-y-6">
                    <div class="space-y-3">
                        <p class="text-xs text-[#596453] dark:text-[#9cd2dc] flex items-center gap-2">
                            <i class="fa-brands fa-linux" aria-hidden="true"></i> Linux package
                        </p>
                        <h3 class="editorial-serif text-xl text-[#1e271c] dark:text-white">Debian / Ubuntu (x86_64)</h3>
                        <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed">
                            Debian package with background service management for automated local document processing.
                        </p>
                        <div class="space-y-1 text-xs text-[#596453] dark:text-slate-400 font-mono pt-1">
                            <div>CarbonESG-*-Linux-x64-*.deb</div>
                            <div>Debian / Ubuntu x86_64 (libtesseract5, Qt 6)</div>
                        </div>
                    </div>
                    <a href="https://github.com/carbonservices/carbon-engine/releases/latest" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#f7f5ef] hover:bg-[#e8e3d3] dark:bg-[#09181e] dark:hover:bg-[#143642] text-[#1e271c] dark:text-[#cfe9ee] font-semibold text-sm border border-[#7f9668]/60 dark:border-[#5FAEBE]/40">
                        <i class="fa-solid fa-download text-xs text-[#4e5f3e] dark:text-[#5FAEBE]" aria-hidden="true"></i> Download for Linux (.deb)
                    </a>
                </div>
            </div>

            <p class="text-center mt-8 text-xs text-[#596453] dark:text-slate-400">
                Source code and earlier releases on
                <a href="https://github.com/carbonservices/carbon-engine" target="_blank" rel="noopener noreferrer" class="text-[#c2491a] dark:text-[#7bc0cd] underline underline-offset-4">GitHub</a>.
            </p>
        </div>
    </section>

    <!-- System Requirements (Clean Ledger Table) -->
    <section class="py-16 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="editorial-h2 text-[#1e271c] dark:text-[#f4f3ee] mb-8">Hardware and system requirements</h2>
        <div class="overflow-x-auto border-y border-[#9caf88]/55 dark:border-[#1c4452]">
            <table class="w-full text-left text-sm border-collapse">
                <thead>
                    <tr class="border-b border-[#9caf88]/55 dark:border-[#1c4452] text-[#1e271c] dark:text-slate-100">
                        <th class="py-4 pr-6 font-semibold">Component</th>
                        <th class="py-4 px-6 font-semibold text-[#596453] dark:text-slate-400">Minimum</th>
                        <th class="py-4 pl-6 font-semibold text-[#37462c] dark:text-[#7bc0cd]">Recommended</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-[#9caf88]/30 dark:divide-[#1c4452]/80 text-[#384233] dark:text-slate-300">
                    <tr>
                        <td class="py-4 pr-6 font-medium text-[#1e271c] dark:text-white">Processor (CPU)</td>
                        <td class="py-4 px-6">x86_64 with AVX2 (Intel 4th Gen+ / AMD Zen 1+)</td>
                        <td class="py-4 pl-6">8+ cores with AVX2/AVX-512 (Core i7/i9 or Ryzen 7/9)</td>
                    </tr>
                    <tr>
                        <td class="py-4 pr-6 font-medium text-[#1e271c] dark:text-white">Memory (RAM)</td>
                        <td class="py-4 px-6">8 GB for installers (16 GB for source builds)</td>
                        <td class="py-4 pl-6">16 GB to 32 GB+ for 300+ page reports</td>
                    </tr>
                    <tr>
                        <td class="py-4 pr-6 font-medium text-[#1e271c] dark:text-white">Graphics (GPU)</td>
                        <td class="py-4 px-6">CPU-only inference (default installer)</td>
                        <td class="py-4 pl-6">Optional NVIDIA GPU (8 GB+ VRAM, CUDA source build)</td>
                    </tr>
                    <tr>
                        <td class="py-4 pr-6 font-medium text-[#1e271c] dark:text-white">Storage</td>
                        <td class="py-4 px-6">10 GB free (~1.65 GB models + runtime)</td>
                        <td class="py-4 pl-6">SSD with 20 GB+ free space</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>
    `;

    return renderLayout({
        title: 'Carbon Engine: Private, On-Device Document Extraction | Carbon ESG',
        description: 'Free desktop app that parses PDFs, Excel spreadsheets, and receipt images locally to draft SEBI BRSR reports with mandatory KPIs and narratives using on-device AI.',
        keywords: 'Carbon Engine, on-device ESG AI, BRSR extraction software, offline BRSR reporting, local LLM sustainability, Gemma 2 BRSR, SEBI BRSR Core desktop app',
        canonical: 'https://carbonesg.online/products/carbon-engine',
        activeNav: 'carbon-engine',
        breadcrumbs,
        schema,
        content
    });
}

module.exports = { renderCarbonEnginePage };
