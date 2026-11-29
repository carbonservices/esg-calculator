const { renderLayout } = require('../components/layout');

function renderHomePage(posts = []) {
    const schema = [
        {
            "@type": "SoftwareApplication",
            "name": "Carbon Engine",
            "operatingSystem": ["Windows 10", "Windows 11", "Ubuntu 22.04+", "Linux x86_64"],
            "applicationCategory": "BusinessApplication",
            "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
            },
            "description": "Free and open-source on-device desktop application for statutory ESG and SEBI BRSR reporting powered by local AI document extraction.",
            "publisher": { "@id": "https://carbonesg.online/#organization" },
            "url": "https://carbonesg.online/products/carbon-engine"
        },
        {
            "@type": "WebApplication",
            "name": "Carbon ESG Calculator",
            "operatingSystem": "Any modern web browser",
            "applicationCategory": "BusinessApplication",
            "isAccessibleForFree": true,
            "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
            },
            "description": "Free interactive browser workspace for SEBI BRSR Core and GRI ESG calculations, mass-balance validation, and landscape PDF dashboard export.",
            "publisher": { "@id": "https://carbonesg.online/#organization" },
            "url": "https://carbonesg.online/calculator/"
        },
        {
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "What is the difference between the Online Calculator and Carbon Engine?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "The Online Calculator is a free browser workspace for entering activity data, checking intensity ratios, validating water and waste balances, and downloading a one-page PDF summary. Carbon Engine is a free, open-source desktop application (GPLv3) for Windows and Linux that reads corporate PDFs, Excel spreadsheets, and receipt images locally using on-device AI."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Is Carbon Engine open-source and free to download?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. Carbon Engine is 100% free and open-source under the GPLv3 license. You can download the desktop application from GitHub, run it on your own computer, and process documents without any subscription, license fee, or user account."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Where is my data stored?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "All financial records, ESG figures, supporting evidence, and report drafts stay on your device. In the Online Calculator, reporting data is stored in browser storage, while basic GA4 analytics records organization name, reporting year, and feature usage events. In Carbon Engine, documents, AI models (~1.65 GB downloaded once on setup), and SQLite databases remain in your local <Documents>/Carbon ESG/ folder."
                    }
                },
                {
                    "@type": "Question",
                    "name": "How can ESG consultants manage multiple client filings?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Consultants can create separate workspaces for each client, save them locally in their browser, and export them as standalone JSON files. You can email the JSON workbook to your client or audit team, and they can open it instantly in their own browser without signing up."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Does using this software satisfy statutory audit requirements?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "The platform automates the exact mathematical formulas required by SEBI BRSR Core and GRI Standards, helping you avoid calculation and balance mistakes. However, statutory regulations require an accredited external auditor to conduct independent verification (such as Reasonable Assurance) before official filing."
                    }
                }
            ]
        }
    ];

    const content = `
    <!-- Hero Section (Clean, Authoritative, Modeled after Calculator Workspace) -->
    <section class="relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-[#9caf88]/45 dark:border-[#1c4452] bg-gradient-to-b from-[#9caf88]/25 via-[#f7f5ef] to-[#f7f5ef] dark:from-[#0d2229] dark:via-[#09181e] dark:to-[#09181e] transition-colors">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[#9caf88]/20 dark:bg-[#5FAEBE]/10 blur-[130px] pointer-events-none rounded-full"></div>
        
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="flex flex-col md:flex-row items-center gap-8 lg:gap-14 py-4">
                <!-- Large Logo Badge (Mirroring Calculator Hero Layout) -->
                <div class="flex-shrink-0 text-center md:text-left">
                    <img src="/logo-lg.png" alt="Carbon ESG Shield Logo" width="256" height="256" fetchpriority="high" class="w-32 h-32 sm:w-44 sm:h-44 md:w-56 md:h-56 lg:w-64 lg:h-64 object-contain drop-shadow-2xl mx-auto md:mx-0">
                </div>

                <!-- Core Value Proposition -->
                <div class="flex-1 text-center md:text-left space-y-5">
                    <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#9caf88]/25 border border-[#9caf88]/60 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:border-[#5FAEBE]/30 dark:text-[#5FAEBE] text-xs font-semibold tracking-wide">
                        <span class="w-2 h-2 rounded-full bg-[#d9541e] dark:bg-[#f97316] animate-pulse"></span>
                        Free &amp; Open-Source ESG Tools
                    </div>

                    <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1f261c] dark:text-white tracking-tight leading-[1.2]">
                        Carbon ESG Reporting <br class="hidden sm:inline">
                        <span class="text-[#d9541e] dark:text-[#f97316]">Calculator &amp; Local AI Workspaces</span>
                    </h1>

                    <p class="text-base sm:text-lg text-[#4a5445] dark:text-slate-300 font-normal leading-relaxed max-w-2xl">
                        Draft SEBI BRSR reports from source documents with our local desktop app, or verify GHG, water, waste, and GRI metrics right in your browser. Built for <strong class="text-[#1f261c] dark:text-white">ESG consultants, sustainability teams, and assurance reviewers</strong> who value transparent math and local control over sensitive records.
                    </p>

                    <!-- Primary CTAs -->
                    <div class="pt-2 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                        <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#fcfbf7] dark:bg-[#0f2932] hover:bg-[#9caf88]/20 dark:hover:bg-[#143642] text-[#1f261c] dark:text-[#5FAEBE] font-semibold text-base border border-[#9caf88]/60 dark:border-[#5FAEBE]/40 transition-all hover:border-[#d9541e] dark:hover:border-[#5FAEBE] shadow-sm">
                            <i class="fa-solid fa-calculator text-[#4e5f3e] dark:text-[#5FAEBE]"></i> Launch Online Calculator <i class="fa-solid fa-arrow-up-right-from-square text-xs opacity-75 ml-1"></i>
                        </a>
                        <a href="/products/carbon-engine" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#d9541e] hover:bg-[#bf4616] text-white dark:bg-[#f97316] dark:hover:bg-[#fb923c] dark:text-[#09181e] font-bold text-base transition-all shadow-lg shadow-[#d9541e]/25 dark:shadow-[#f97316]/25 hover:scale-[1.02]">
                            <i class="fa-solid fa-download"></i> Download Desktop App
                        </a>
                    </div>

                    <!-- Trust Points -->
                    <div class="pt-4 flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-xs text-[#4a5445] dark:text-slate-300">
                        <div class="flex items-center gap-1.5"><i class="fa-solid fa-check text-[#d9541e] dark:text-[#5FAEBE]"></i> SEBI BRSR Core 9 Attributes</div>
                        <div class="flex items-center gap-1.5"><i class="fa-solid fa-check text-[#d9541e] dark:text-[#5FAEBE]"></i> GRI Standards</div>
                        <div class="flex items-center gap-1.5"><i class="fa-solid fa-check text-[#d9541e] dark:text-[#5FAEBE]"></i> Free &amp; Open-Source</div>
                        <div class="flex items-center gap-1.5"><i class="fa-solid fa-check text-[#d9541e] dark:text-[#5FAEBE]"></i> Local Document &amp; Metric Storage</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Embedded YouTube Demo Walkthrough Section -->
    <section class="py-20 transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div class="lg:col-span-5 space-y-5">
                    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9caf88]/25 text-[#37462c] border border-[#9caf88]/55 dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] dark:border-transparent text-xs font-semibold">
                        <i class="fa-brands fa-youtube text-[#d9541e] dark:text-rose-500"></i> Product Walkthrough
                    </div>
                    <h2 class="text-3xl font-extrabold text-[#1f261c] dark:text-white">See Carbon Engine Extract BRSR Disclosures Locally</h2>
                    <p class="text-[#4a5445] dark:text-slate-300 text-sm leading-relaxed">
                        Walk through how Carbon Engine ingests annual reports and operational files, maps disclosures across statutory sections using local AI, and exports a structured report from a standard computer.
                    </p>
                    <ul class="space-y-3 text-sm text-[#4a5445] dark:text-slate-300">
                        <li class="flex items-start gap-2.5">
                            <i class="fa-solid fa-circle-check text-[#556b44] dark:text-[#5FAEBE] mt-1"></i>
                            <span><strong class="text-[#1f261c] dark:text-white">One-Time Model Setup:</strong> Downloads compact open-weights AI models (~1.65 GB total) directly to your computer once.</span>
                        </li>
                        <li class="flex items-start gap-2.5">
                            <i class="fa-solid fa-circle-check text-[#556b44] dark:text-[#5FAEBE] mt-1"></i>
                            <span><strong class="text-[#1f261c] dark:text-white">Multi-Format Ingestion:</strong> Reads report PDFs, Excel spreadsheets (.xlsx), plain text files, and receipt images with built-in OCR.</span>
                        </li>
                        <li class="flex items-start gap-2.5">
                            <i class="fa-solid fa-circle-check text-[#556b44] dark:text-[#5FAEBE] mt-1"></i>
                            <span><strong class="text-[#1f261c] dark:text-white">Structured Section Mapping:</strong> Scans across 17 BRSR sections covering Section A, Section B, and Principles 1 through 9.</span>
                        </li>
                        <li class="flex items-start gap-2.5">
                            <i class="fa-solid fa-circle-check text-[#556b44] dark:text-[#5FAEBE] mt-1"></i>
                            <span><strong class="text-[#1f261c] dark:text-white">Review, Update &amp; Export:</strong> Side-by-side editor lets you fill missing fields, refine inferred values, and export HTML or PDF reports.</span>
                        </li>
                    </ul>
                    <div class="pt-2 flex flex-wrap items-center gap-5">
                        <a href="/demos" class="inline-flex items-center gap-2 text-sm font-semibold text-[#4e5f3e] dark:text-[#5FAEBE] hover:underline">
                            Visit Demo Hub <i class="fa-solid fa-arrow-right"></i>
                        </a>
                        <a href="https://www.youtube.com/@carbonesg" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-sm font-semibold text-[#d9541e] dark:text-[#f97316] hover:underline">
                            <i class="fa-brands fa-youtube"></i> YouTube Channel (@carbonesg)
                        </a>
                    </div>
                </div>

                <div class="lg:col-span-7 space-y-3">
                    <div class="rounded-2xl overflow-hidden border border-[#9caf88]/55 dark:border-[#1c4452] shadow-2xl bg-black aspect-video">
                        <iframe
                            class="w-full h-full"
                            src="https://www.youtube.com/embed/DcoYDrb0bxg?rel=0"
                            title="Carbon Engine Local BRSR Extraction Walkthrough"
                            referrerpolicy="strict-origin-when-cross-origin"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowfullscreen>
                        </iframe>
                    </div>
                    <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-[#646f5e] dark:text-slate-400 px-1">
                        <span>Streaming from our official <a href="https://www.youtube.com/@carbonesg" target="_blank" rel="noopener noreferrer" class="text-[#4e5f3e] dark:text-[#5FAEBE] hover:underline font-medium">@carbonesg</a> YouTube channel</span>
                        <a href="https://youtu.be/DcoYDrb0bxg" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">
                            Open on YouTube <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Product Showcase: Two Free Tools -->
    <section class="py-20 bg-[#efece2] dark:bg-[#061217] border-y border-[#9caf88]/45 dark:border-[#1c4452] transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <h2 class="text-xs font-bold text-[#d9541e] dark:text-[#f97316] uppercase tracking-widest">Open-Source ESG Suite</h2>
                <p class="text-3xl sm:text-4xl font-extrabold text-[#1f261c] dark:text-white">Choose the Right Tool for Your Workflow</p>
                <p class="text-[#4a5445] dark:text-slate-300 text-sm sm:text-base">Download Carbon Engine to extract BRSR disclosures from source files on your workstation, or open the browser calculator for quick metric and GRI checks.</p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                <!-- Tool 1: Instant In-Browser Workspace -->
                <div class="rounded-2xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-8 flex flex-col justify-between hover:border-[#d9541e] dark:hover:border-[#5FAEBE] transition-all hover:shadow-xl hover:shadow-[#9caf88]/15 dark:hover:shadow-[#5FAEBE]/5 shadow-sm group">
                    <div class="space-y-6">
                        <div class="flex items-center justify-between">
                            <span class="px-3 py-1 rounded-full text-xs font-medium bg-[#9caf88]/25 text-[#37462c] border border-[#9caf88]/55 dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] dark:border-[#5FAEBE]/30">
                                In-Browser Workspace
                            </span>
                            <span class="text-xs text-[#646f5e] dark:text-slate-400">Zero Setup • Runs in Browser</span>
                        </div>

                        <div class="space-y-2">
                            <h3 class="text-2xl font-bold text-[#1f261c] dark:text-white group-hover:text-[#d9541e] dark:group-hover:text-[#5FAEBE] transition-colors flex items-center gap-2">
                                Carbon ESG Online Calculator
                                <i class="fa-solid fa-arrow-right text-sm opacity-0 group-hover:opacity-100 transition-opacity"></i>
                            </h3>
                            <p class="text-[#4a5445] dark:text-slate-300 text-sm leading-relaxed">
                                A ready-to-use calculation and reporting dashboard. Ideal for consultants and ESG managers entering data, running sensitivity checks, or preparing a validated GRI index.
                            </p>
                        </div>

                        <div class="space-y-3 pt-2">
                            <div class="flex items-start gap-3 text-xs text-[#4a5445] dark:text-slate-300">
                                <i class="fa-solid fa-chart-line text-[#556b44] dark:text-[#5FAEBE] mt-0.5"></i>
                                <span><strong class="text-[#1f261c] dark:text-white">Instant Intensities:</strong> Pre-configured formulas for turnover-based and volume-based GHG, water, and energy intensity.</span>
                            </div>
                            <div class="flex items-start gap-3 text-xs text-[#4a5445] dark:text-slate-300">
                                <i class="fa-solid fa-file-pdf text-[#d9541e] dark:text-rose-500 mt-0.5"></i>
                                <span><strong class="text-[#1f261c] dark:text-white">One-Click PDF Reports:</strong> Export a one-page landscape executive summary formatted for presentations and audit reviews.</span>
                            </div>
                            <div class="flex items-start gap-3 text-xs text-[#4a5445] dark:text-slate-300">
                                <i class="fa-solid fa-list-check text-[#556b44] dark:text-emerald-400 mt-0.5"></i>
                                <span><strong class="text-[#1f261c] dark:text-white">GRI Quality Gates:</strong> Checks 9 GRI 1 reporting requirements and generates a standard GRI Content Index.</span>
                            </div>
                        </div>
                    </div>

                    <div class="pt-8 border-t border-[#9caf88]/35 dark:border-[#1c4452] mt-8 flex flex-col sm:flex-row items-center gap-3">
                        <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto text-center px-5 py-2.5 rounded-lg bg-[#fcfbf7] hover:bg-[#9caf88]/20 text-[#1f261c] border border-[#9caf88]/60 dark:bg-[#09181e] dark:hover:bg-[#143642] dark:text-[#5FAEBE] dark:border-[#5FAEBE]/40 font-semibold text-sm transition-colors">
                            Launch Free Calculator <i class="fa-solid fa-arrow-up-right-from-square text-[11px] opacity-80 ml-1"></i>
                        </a>
                        <a href="/calculator/#gri" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto text-center px-4 py-2.5 rounded-lg bg-[#f7f5ef] hover:bg-[#9caf88]/20 dark:bg-[#0d2229] dark:hover:bg-[#13313a] text-[#283124] dark:text-slate-200 text-sm border border-[#9caf88]/55 dark:border-[#1c4452]">
                            Open GRI Readiness Tool <i class="fa-solid fa-arrow-up-right-from-square text-[11px] opacity-70 ml-1"></i>
                        </a>
                    </div>
                </div>

                <!-- Tool 2: Free & Open-Source Desktop Application -->
                <div class="rounded-2xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-8 flex flex-col justify-between hover:border-[#d9541e] dark:hover:border-[#f97316] transition-all hover:shadow-xl hover:shadow-[#9caf88]/15 dark:hover:shadow-[#f97316]/10 shadow-sm group">
                    <div class="space-y-6">
                        <div class="flex items-center justify-between">
                            <span class="px-3 py-1 rounded-full text-xs font-medium bg-[#9caf88]/25 text-[#37462c] border border-[#9caf88]/55 dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] dark:border-[#5FAEBE]/30">
                                Open-Source Desktop App
                            </span>
                            <span class="text-xs text-[#646f5e] dark:text-slate-400">Free Download • Windows &amp; Linux</span>
                        </div>

                        <div class="space-y-2">
                            <h3 class="text-2xl font-bold text-[#1f261c] dark:text-white group-hover:text-[#d9541e] dark:group-hover:text-[#f97316] transition-colors flex items-center gap-2">
                                Carbon Engine
                                <i class="fa-solid fa-arrow-right text-sm opacity-0 group-hover:opacity-100 transition-opacity"></i>
                            </h3>
                            <p class="text-[#4a5445] dark:text-slate-300 text-sm leading-relaxed">
                                Parses PDFs, Excel spreadsheets, and receipt images locally to draft statutory BRSR reports. Lets you fill missing entries manually and update inferred values during review.
                            </p>
                        </div>

                        <div class="space-y-3 pt-2">
                            <div class="flex items-start gap-3 text-xs text-[#4a5445] dark:text-slate-300">
                                <i class="fa-solid fa-file-invoice text-[#556b44] dark:text-[#5FAEBE] mt-0.5"></i>
                                <span><strong class="text-[#1f261c] dark:text-white">Multi-Format Ingestion:</strong> Reads PDFs, Excel workbooks (.xlsx), plain text files, and receipt images offline with OCR support.</span>
                            </div>
                            <div class="flex items-start gap-3 text-xs text-[#4a5445] dark:text-slate-300">
                                <i class="fa-solid fa-brain text-[#d9541e] dark:text-[#f97316] mt-0.5"></i>
                                <span><strong class="text-[#1f261c] dark:text-white">Metrics &amp; Narratives:</strong> Drafts both mandatory KPIs and qualitative responses using statutory BRSR terminology.</span>
                            </div>
                            <div class="flex items-start gap-3 text-xs text-[#4a5445] dark:text-slate-300">
                                <i class="fa-solid fa-pen-to-square text-[#556b44] dark:text-[#5FAEBE] mt-0.5"></i>
                                <span><strong class="text-[#1f261c] dark:text-white">Review &amp; Update:</strong> Enter missing items manually, adjust inferred fields, and export structured HTML or PDF reports.</span>
                            </div>
                        </div>
                    </div>

                    <div class="pt-8 border-t border-[#9caf88]/35 dark:border-[#1c4452] mt-8 flex flex-col sm:flex-row items-center gap-3">
                        <a href="/products/carbon-engine" class="w-full sm:w-auto text-center px-5 py-2.5 rounded-lg bg-[#d9541e] hover:bg-[#bf4616] text-white dark:bg-[#f97316] dark:hover:bg-[#fb923c] dark:text-[#09181e] font-bold text-sm transition-colors shadow-sm shadow-[#d9541e]/20 dark:shadow-[#f97316]/25">
                            Download Desktop App
                        </a>
                        <a href="/demos" class="w-full sm:w-auto text-center px-4 py-2.5 rounded-lg bg-[#f7f5ef] hover:bg-[#9caf88]/20 dark:bg-[#0d2229] dark:hover:bg-[#13313a] text-[#283124] dark:text-slate-200 text-sm border border-[#9caf88]/55 dark:border-[#1c4452] flex items-center justify-center gap-2">
                            <i class="fa-solid fa-circle-play text-[#d9541e] dark:text-[#f97316]"></i> Watch Walkthrough
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Core Use Cases for Consultants & Businesses -->
    <section class="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#9caf88]/45 dark:border-[#1c4452]">
        <div class="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 class="text-xs font-bold text-[#d9541e] dark:text-[#f97316] uppercase tracking-widest">Built For Consultants &amp; Reporting Teams</h2>
            <p class="text-3xl sm:text-4xl font-extrabold text-[#1f261c] dark:text-white">Simple, Reliable Tools for ESG Reporting</p>
            <p class="text-[#4a5445] dark:text-slate-300 text-sm sm:text-base">Whether you are preparing a client's annual filing or reporting internal sustainability numbers, Carbon ESG keeps calculations straightforward and auditable.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Use Case 1: ESG Consultants & Advisory Practices -->
            <div class="rounded-2xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-8 flex flex-col justify-between hover:border-[#d9541e] dark:hover:border-[#5FAEBE] transition-all hover:shadow-xl hover:shadow-[#9caf88]/15 dark:hover:shadow-[#5FAEBE]/5 shadow-sm">
                <div class="space-y-4">
                    <div class="w-12 h-12 rounded-xl bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center border border-[#9caf88]/55 dark:border-[#5FAEBE]/30 text-xl">
                        <i class="fa-solid fa-briefcase"></i>
                    </div>
                    <h3 class="text-xl font-bold text-[#1f261c] dark:text-white">For ESG Consultants</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Deliver auditable ESG advisory across multiple corporate clients without vendor lock-in or recurring per-seat fees.
                    </p>
                    <ul class="space-y-2.5 text-xs text-[#4a5445] dark:text-slate-300 pt-2 border-t border-[#9caf88]/35 dark:border-[#1c4452]">
                        <li class="flex items-start gap-2">
                            <i class="fa-solid fa-circle-check text-[#556b44] dark:text-[#5FAEBE] mt-0.5"></i>
                            <span><strong class="text-[#1f261c] dark:text-white">Portable Client Workspaces:</strong> Save and manage separate client workspaces as standalone JSON files.</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <i class="fa-solid fa-circle-check text-[#556b44] dark:text-[#5FAEBE] mt-0.5"></i>
                            <span><strong class="text-[#1f261c] dark:text-white">Two Frameworks, One Input:</strong> Reconcile SEBI BRSR Core figures directly with GRI Standards for global stakeholders.</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <i class="fa-solid fa-circle-check text-[#556b44] dark:text-[#5FAEBE] mt-0.5"></i>
                            <span><strong class="text-[#1f261c] dark:text-white">Executive Board Decks:</strong> Generate clean one-page landscape PDF summaries ready for client reviews.</span>
                        </li>
                    </ul>
                </div>
                <div class="pt-6 mt-6 border-t border-[#9caf88]/35 dark:border-[#1c4452]">
                    <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-[#d9541e] dark:text-[#5FAEBE] hover:underline flex items-center gap-1">
                        Open Free Consultant Workspace <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                    </a>
                </div>
            </div>

            <!-- Use Case 2: In-House Corporate Sustainability Teams -->
            <div class="rounded-2xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-8 flex flex-col justify-between hover:border-[#d9541e] dark:hover:border-[#5FAEBE] transition-all hover:shadow-xl hover:shadow-[#9caf88]/15 dark:hover:shadow-[#5FAEBE]/5 shadow-sm">
                <div class="space-y-4">
                    <div class="w-12 h-12 rounded-xl bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center border border-[#9caf88]/55 dark:border-[#5FAEBE]/30 text-xl">
                        <i class="fa-solid fa-building-shield"></i>
                    </div>
                    <h3 class="text-xl font-bold text-[#1f261c] dark:text-white">For Sustainability Teams</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Prepare your annual disclosures with verified mathematical formulas and automatic balance checks.
                    </p>
                    <ul class="space-y-2.5 text-xs text-[#4a5445] dark:text-slate-300 pt-2 border-t border-[#9caf88]/35 dark:border-[#1c4452]">
                        <li class="flex items-start gap-2">
                            <i class="fa-solid fa-circle-check text-[#556b44] dark:text-[#5FAEBE] mt-0.5"></i>
                            <span><strong class="text-[#1f261c] dark:text-white">Multi-Year Tracking:</strong> Compare GHG footprint, energy intensity, and water usage across financial years.</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <i class="fa-solid fa-circle-check text-[#556b44] dark:text-[#5FAEBE] mt-0.5"></i>
                            <span><strong class="text-[#1f261c] dark:text-white">Mass-Balance Checks:</strong> Catch water withdrawal vs. discharge imbalances and waste anomalies before external audits.</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <i class="fa-solid fa-circle-check text-[#556b44] dark:text-[#5FAEBE] mt-0.5"></i>
                            <span><strong class="text-[#1f261c] dark:text-white">Local Confidentiality:</strong> Keep unreleased production figures and fuel bills on your own workstation.</span>
                        </li>
                    </ul>
                </div>
                <div class="pt-6 mt-6 border-t border-[#9caf88]/35 dark:border-[#1c4452]">
                    <a href="/products/carbon-engine" class="text-xs font-semibold text-[#d9541e] dark:text-[#5FAEBE] hover:underline flex items-center gap-1">
                        Learn About Carbon Engine Desktop <i class="fa-solid fa-arrow-right text-[10px]"></i>
                    </a>
                </div>
            </div>

            <!-- Use Case 3: Statutory Auditors & Assurance Providers -->
            <div class="rounded-2xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-8 flex flex-col justify-between hover:border-[#d9541e] dark:hover:border-[#5FAEBE] transition-all hover:shadow-xl hover:shadow-[#9caf88]/15 dark:hover:shadow-[#5FAEBE]/5 shadow-sm">
                <div class="space-y-4">
                    <div class="w-12 h-12 rounded-xl bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center border border-[#9caf88]/55 dark:border-[#5FAEBE]/30 text-xl">
                        <i class="fa-solid fa-scale-balanced"></i>
                    </div>
                    <h3 class="text-xl font-bold text-[#1f261c] dark:text-white">For Statutory Auditors</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Verify client figures quickly during assurance reviews with transparent mathematical conversions.
                    </p>
                    <ul class="space-y-2.5 text-xs text-[#4a5445] dark:text-slate-300 pt-2 border-t border-[#9caf88]/35 dark:border-[#1c4452]">
                        <li class="flex items-start gap-2">
                            <i class="fa-solid fa-circle-check text-[#556b44] dark:text-[#5FAEBE] mt-0.5"></i>
                            <span><strong class="text-[#1f261c] dark:text-white">Referenced Default Factors:</strong> Includes illustrative CEA grid and IPCC-referenced factors with customizable citations.</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <i class="fa-solid fa-circle-check text-[#556b44] dark:text-[#5FAEBE] mt-0.5"></i>
                            <span><strong class="text-[#1f261c] dark:text-white">9 GRI 1 Quality Gates:</strong> Checks required disclosures, omission explanations, and statement completeness.</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <i class="fa-solid fa-circle-check text-[#556b44] dark:text-[#5FAEBE] mt-0.5"></i>
                            <span><strong class="text-[#1f261c] dark:text-white">Transparent Math:</strong> Clear line-by-line formulas replace opaque spreadsheet macros.</span>
                        </li>
                    </ul>
                </div>
                <div class="pt-6 mt-6 border-t border-[#9caf88]/35 dark:border-[#1c4452]">
                    <a href="/blog/tata-steel-brsr-core-reporting-case-study" class="text-xs font-semibold text-[#d9541e] dark:text-[#5FAEBE] hover:underline flex items-center gap-1">
                        Review Audited Tata Steel Case Study <i class="fa-solid fa-arrow-right text-[10px]"></i>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- Why Local Execution Matters (Simplified, No Fluff) -->
    <section class="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 class="text-xs font-bold text-[#d9541e] dark:text-[#f97316] uppercase tracking-widest">Data Privacy &amp; Control</h2>
            <p class="text-3xl sm:text-4xl font-extrabold text-[#1f261c] dark:text-white">Why Local Execution Matters for ESG</p>
            <p class="text-[#4a5445] dark:text-slate-300 text-base">Draft sustainability reports contain unpublished operational figures and financial costs. Processing documents and numbers locally keeps control in your hands.</p>
        </div>

        <div class="overflow-x-auto rounded-2xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] shadow-xl">
            <table class="w-full text-left border-collapse text-sm">
                <thead>
                    <tr class="border-b border-[#9caf88]/45 dark:border-[#1c4452] bg-[#efece2] dark:bg-[#0d2229] text-[#1f261c] dark:text-slate-200">
                        <th class="p-5 font-semibold">Feature / Aspect</th>
                        <th class="p-5 font-semibold text-[#d9541e] dark:text-rose-400">Cloud-Based SaaS Tools</th>
                        <th class="p-5 font-semibold text-[#37462c] dark:text-[#5FAEBE]">Carbon ESG (Desktop &amp; Browser)</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-[#9caf88]/35 dark:divide-[#1c4452] text-[#4a5445] dark:text-slate-300">
                    <tr class="hover:bg-[#9caf88]/10 dark:hover:bg-white/5 transition-colors">
                        <td class="p-5 font-medium text-[#1f261c] dark:text-white">Where Reporting Data Lives</td>
                        <td class="p-5 text-[#646f5e] dark:text-slate-400">Uploaded to external vendor server clusters</td>
                        <td class="p-5 text-[#37462c] dark:text-[#5FAEBE] font-semibold"><i class="fa-solid fa-check text-[#d9541e] dark:text-[#5FAEBE] mr-2"></i> Source files &amp; metrics stay local (local disk / browser)</td>
                    </tr>
                    <tr class="hover:bg-[#9caf88]/10 dark:hover:bg-white/5 transition-colors">
                        <td class="p-5 font-medium text-[#1f261c] dark:text-white">Offline Capability</td>
                        <td class="p-5 text-[#646f5e] dark:text-slate-400">Requires continuous internet access and cloud logins</td>
                        <td class="p-5 text-[#37462c] dark:text-[#5FAEBE] font-semibold"><i class="fa-solid fa-check text-[#d9541e] dark:text-[#5FAEBE] mr-2"></i> Desktop runs fully offline once models are downloaded</td>
                    </tr>
                    <tr class="hover:bg-[#9caf88]/10 dark:hover:bg-white/5 transition-colors">
                        <td class="p-5 font-medium text-[#1f261c] dark:text-white">Unpublished Data (SEBI PIT)</td>
                        <td class="p-5 text-[#646f5e] dark:text-slate-400">Draft documents and financials transit third-party APIs</td>
                        <td class="p-5 text-[#37462c] dark:text-[#5FAEBE] font-semibold"><i class="fa-solid fa-check text-[#d9541e] dark:text-[#5FAEBE] mr-2"></i> Financials &amp; drafts stay local (web calculator uses basic GA4 analytics only)</td>
                    </tr>
                    <tr class="hover:bg-[#9caf88]/10 dark:hover:bg-white/5 transition-colors">
                        <td class="p-5 font-medium text-[#1f261c] dark:text-white">Cost &amp; Source License</td>
                        <td class="p-5 text-[#646f5e] dark:text-slate-400">Recurring SaaS subscriptions and metered per-page fees</td>
                        <td class="p-5 text-[#37462c] dark:text-[#5FAEBE] font-semibold"><i class="fa-solid fa-check text-[#d9541e] dark:text-[#5FAEBE] mr-2"></i> Free and open-source (GPLv3 Desktop / Apache 2.0 Calculator)</td>
                    </tr>
                    <tr class="hover:bg-[#9caf88]/10 dark:hover:bg-white/5 transition-colors">
                        <td class="p-5 font-medium text-[#1f261c] dark:text-white">Reproducibility</td>
                        <td class="p-5 text-[#646f5e] dark:text-slate-400">Hosted model updates can change behavior between runs</td>
                        <td class="p-5 text-[#37462c] dark:text-[#5FAEBE] font-semibold"><i class="fa-solid fa-check text-[#d9541e] dark:text-[#5FAEBE] mr-2"></i> Deterministic statutory formulas and pinned local AI weights</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>

    <!-- Recent Blog Posts / Case Studies Preview -->
    ${posts && posts.length > 0 ? `
    <section class="py-20 bg-[#efece2] dark:bg-[#061217] border-t border-[#9caf88]/45 dark:border-[#1c4452] transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
                <div>
                    <h2 class="text-xs font-bold text-[#d9541e] dark:text-[#f97316] uppercase tracking-widest mb-2">Worked Case Studies</h2>
                    <p class="text-3xl font-extrabold text-[#1f261c] dark:text-white">Real-World Statutory ESG Filings</p>
                </div>
                <a href="/blog" class="text-sm font-semibold text-[#4e5f3e] dark:text-[#5FAEBE] hover:text-[#d9541e] hover:underline flex items-center gap-1.5">
                    Browse All Case Studies &amp; Guides <i class="fa-solid fa-arrow-right"></i>
                </a>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${posts.slice(0, 3).map(post => `
                <article class="rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 flex flex-col justify-between hover:border-[#d9541e] dark:hover:border-[#5FAEBE] transition-all hover:shadow-lg hover:shadow-[#9caf88]/15 dark:hover:shadow-[#5FAEBE]/5 shadow-sm group">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between text-xs text-[#646f5e] dark:text-slate-400">
                            <span class="text-[#37462c] dark:text-[#5FAEBE] font-medium bg-[#9caf88]/25 dark:bg-[#5FAEBE]/15 px-2.5 py-0.5 rounded border border-[#9caf88]/55 dark:border-[#5FAEBE]/30">${post.category || 'Compliance'}</span>
                            <span>${post.readTime || '8 min read'}</span>
                        </div>
                        <h3 class="text-lg font-bold text-[#1f261c] dark:text-white group-hover:text-[#d9541e] dark:group-hover:text-[#5FAEBE] transition-colors leading-snug">
                            <a href="/blog/${post.slug}">${post.title}</a>
                        </h3>
                        <p class="text-[#4a5445] dark:text-slate-300 text-xs leading-relaxed line-clamp-3">
                            ${post.description}
                        </p>
                    </div>

                    <div class="pt-6 border-t border-[#9caf88]/35 dark:border-[#1c4452] mt-6 flex items-center justify-between text-xs text-[#646f5e] dark:text-slate-400">
                        <span>${post.publishDate}</span>
                        <a href="/blog/${post.slug}" class="font-semibold text-[#d9541e] dark:text-[#5FAEBE] hover:underline flex items-center gap-1">
                            Read Case Study <i class="fa-solid fa-angle-right"></i>
                        </a>
                    </div>
                </article>
                `).join('')}
            </div>
        </div>
    </section>
    ` : ''}

    <!-- FAQ Accordion Section for Consultants & Businesses -->
    <section class="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 space-y-3">
            <h2 class="text-xs font-bold text-[#d9541e] dark:text-[#f97316] uppercase tracking-widest">Frequently Asked Questions</h2>
            <p class="text-3xl font-extrabold text-[#1f261c] dark:text-white">Answers for Consultants &amp; Reporting Teams</p>
        </div>

        <div class="space-y-4">
            <details class="group rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 [&_summary::-webkit-details-marker]:none shadow-sm">
                <summary class="flex items-center justify-between cursor-pointer font-semibold text-[#1f261c] dark:text-white group-open:text-[#d9541e] dark:group-open:text-[#5FAEBE] transition-colors">
                    <span>What is the difference between the Online Calculator and Carbon Engine?</span>
                    <span class="ml-4 flex-shrink-0 transition-transform duration-300 group-open:rotate-180">
                        <i class="fa-solid fa-chevron-down text-[#646f5e] dark:text-slate-400"></i>
                    </span>
                </summary>
                <div class="mt-4 text-[#4a5445] dark:text-slate-300 text-sm leading-relaxed border-t border-[#9caf88]/35 dark:border-[#1c4452] pt-4">
                    The <strong class="text-[#1f261c] dark:text-white">Online Calculator</strong> is a browser workspace for entering numbers, checking ratios, validating water and waste balances, and exporting a one-page PDF summary. <strong class="text-[#1f261c] dark:text-white">Carbon Engine</strong> is an open-source desktop application (GPLv3) for Windows and Linux that reads corporate PDFs, Excel spreadsheets, and receipt images locally using on-device AI. Both are free to use without subscriptions or accounts.
                </div>
            </details>

            <details class="group rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 [&_summary::-webkit-details-marker]:none shadow-sm">
                <summary class="flex items-center justify-between cursor-pointer font-semibold text-[#1f261c] dark:text-white group-open:text-[#d9541e] dark:group-open:text-[#5FAEBE] transition-colors">
                    <span>Is Carbon Engine open-source and free to download?</span>
                    <span class="ml-4 flex-shrink-0 transition-transform duration-300 group-open:rotate-180">
                        <i class="fa-solid fa-chevron-down text-[#646f5e] dark:text-slate-400"></i>
                    </span>
                </summary>
                <div class="mt-4 text-[#4a5445] dark:text-slate-300 text-sm leading-relaxed border-t border-[#9caf88]/35 dark:border-[#1c4452] pt-4">
                    Yes. Carbon Engine is 100% free and open-source under the GPLv3 license. You can download the desktop application from GitHub, run it on your own computer, and process documents without any subscription, license fee, or user account.
                </div>
            </details>

            <details class="group rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 [&_summary::-webkit-details-marker]:none shadow-sm">
                <summary class="flex items-center justify-between cursor-pointer font-semibold text-[#1f261c] dark:text-white group-open:text-[#d9541e] dark:group-open:text-[#5FAEBE] transition-colors">
                    <span>How do ESG consultants manage multiple client filings?</span>
                    <span class="ml-4 flex-shrink-0 transition-transform duration-300 group-open:rotate-180">
                        <i class="fa-solid fa-chevron-down text-[#646f5e] dark:text-slate-400"></i>
                    </span>
                </summary>
                <div class="mt-4 text-[#4a5445] dark:text-slate-300 text-sm leading-relaxed border-t border-[#9caf88]/35 dark:border-[#1c4452] pt-4">
                    Consultants can create separate workspaces for each client, save them locally in their browser, and export them as standalone JSON workbooks. These workbooks can be emailed directly to clients or external auditors, who can open them in their own browsers without creating an account.
                </div>
            </details>

            <details class="group rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 [&_summary::-webkit-details-marker]:none shadow-sm">
                <summary class="flex items-center justify-between cursor-pointer font-semibold text-[#1f261c] dark:text-white group-open:text-[#d9541e] dark:group-open:text-[#5FAEBE] transition-colors">
                    <span>Does using this software satisfy statutory audit requirements?</span>
                    <span class="ml-4 flex-shrink-0 transition-transform duration-300 group-open:rotate-180">
                        <i class="fa-solid fa-chevron-down text-[#646f5e] dark:text-slate-400"></i>
                    </span>
                </summary>
                <div class="mt-4 text-[#4a5445] dark:text-slate-300 text-sm leading-relaxed border-t border-[#9caf88]/35 dark:border-[#1c4452] pt-4">
                    The platform automates the exact mathematical formulas required by SEBI BRSR Core (such as CEA Grid emission factors, turnover intensity ratios, and water balance reconciliations) to prevent calculation errors. However, statutory regulations legally require an accredited third-party auditor to independently verify and sign off on your figures (such as Reasonable Assurance) before official filing.
                </div>
            </details>

            <details class="group rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 [&_summary::-webkit-details-marker]:none shadow-sm">
                <summary class="flex items-center justify-between cursor-pointer font-semibold text-[#1f261c] dark:text-white group-open:text-[#d9541e] dark:group-open:text-[#5FAEBE] transition-colors">
                    <span>Is the Online Calculator completely free to use?</span>
                    <span class="ml-4 flex-shrink-0 transition-transform duration-300 group-open:rotate-180">
                        <i class="fa-solid fa-chevron-down text-[#646f5e] dark:text-slate-400"></i>
                    </span>
                </summary>
                <div class="mt-4 text-[#4a5445] dark:text-slate-300 text-sm leading-relaxed border-t border-[#9caf88]/35 dark:border-[#1c4452] pt-4">
                    Yes. The Carbon ESG Online Calculator is free to use under the Apache 2.0 license with no trial limits or registration. All financial records, ESG numbers, supporting evidence, and calculated results stay in your browser's local storage, while basic GA4 analytics records organization name, reporting year, and feature usage events.
                </div>
            </details>

            <details class="group rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 [&_summary::-webkit-details-marker]:none shadow-sm">
                <summary class="flex items-center justify-between cursor-pointer font-semibold text-[#1f261c] dark:text-white group-open:text-[#d9541e] dark:group-open:text-[#5FAEBE] transition-colors">
                    <span>Where can I find the source code or download Carbon Engine?</span>
                    <span class="ml-4 flex-shrink-0 transition-transform duration-300 group-open:rotate-180">
                        <i class="fa-solid fa-chevron-down text-[#646f5e] dark:text-slate-400"></i>
                    </span>
                </summary>
                <div class="mt-4 text-[#4a5445] dark:text-slate-300 text-sm leading-relaxed border-t border-[#9caf88]/35 dark:border-[#1c4452] pt-4">
                    Carbon Engine is hosted on GitHub at <a href="https://github.com/carbonservices/carbon-engine" target="_blank" rel="noopener noreferrer" class="text-[#d9541e] dark:text-[#5FAEBE] hover:underline font-mono">github.com/carbonservices/carbon-engine</a>. You can inspect the code, download releases, or report issues directly on our <a href="https://github.com/carbonservices/carbon-engine/issues" target="_blank" rel="noopener noreferrer" class="text-[#d9541e] dark:text-[#5FAEBE] hover:underline">issue tracker 🐞</a>.
                </div>
            </details>
        </div>
    </section>

    <!-- Final Call to Action -->
    <section class="py-20 border-t border-[#9caf88]/45 dark:border-[#1c4452] bg-gradient-to-t from-[#efece2] to-[#f7f5ef] dark:from-[#061217] dark:to-[#09181e] transition-colors">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 class="text-3xl sm:text-4xl font-extrabold text-[#1f261c] dark:text-white">Ready to Streamline Your Next ESG Report?</h2>
            <p class="text-[#4a5445] dark:text-slate-300 text-base max-w-2xl mx-auto">
                Download Carbon Engine to extract BRSR disclosures from source documents on your workstation, or open the online calculator for quick browser checks.
            </p>
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#fcfbf7] dark:bg-[#0f2932] hover:bg-[#9caf88]/20 dark:hover:bg-[#143642] text-[#1f261c] dark:text-[#5FAEBE] font-semibold text-sm border border-[#9caf88]/60 dark:border-[#5FAEBE]/40 shadow-sm">
                    <i class="fa-solid fa-calculator text-[#4e5f3e] dark:text-[#5FAEBE]"></i> Open Online Calculator <i class="fa-solid fa-arrow-up-right-from-square text-xs opacity-75 ml-1"></i>
                </a>
                <a href="/products/carbon-engine#download" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#d9541e] hover:bg-[#bf4616] text-white dark:bg-[#f97316] dark:hover:bg-[#fb923c] dark:text-[#09181e] font-bold text-sm transition-all shadow-lg shadow-[#d9541e]/25 dark:shadow-[#f97316]/25">
                    <i class="fa-solid fa-download"></i> Download Desktop App
                </a>
            </div>
        </div>
    </section>
    `;

    return renderLayout({
        title: 'Carbon ESG | Statutory BRSR Core & GRI Reporting Platform',
        description: 'Free, 100% private calculation and reporting workspace for statutory SEBI BRSR Core and GRI ESG compliance. Built for consultants and reporting enterprises.',
        canonical: 'https://carbonesg.online/',
        activeNav: 'home',
        schema,
        content
    });
}

module.exports = { renderHomePage };
