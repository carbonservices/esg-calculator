const { renderLayout } = require('../components/layout');
const { ARTICLE_IMAGES, escapeHtml } = require('../lib/site-constants');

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
    <style>
        .home-editorial {
            --in-oklab: ;
            --hero-base: #f7f5ef;
            --hero-scrim-strong: rgba(247, 245, 239, 0.96);
            --hero-scrim-mid: rgba(247, 245, 239, 0.78);
            --hero-scrim-soft: rgba(247, 245, 239, 0.18);
            --band-tint: #efece2;
            --contour-stroke: rgba(78, 95, 62, 0.16);
        }
        html.dark .home-editorial {
            --hero-base: #09181e;
            --hero-scrim-strong: rgba(9, 24, 30, 0.95);
            --hero-scrim-mid: rgba(9, 24, 30, 0.80);
            --hero-scrim-soft: rgba(9, 24, 30, 0.42);
            --band-tint: #0b1e25;
            --contour-stroke: rgba(95, 174, 190, 0.14);
        }
        @supports (background: linear-gradient(in oklab, white, black)) {
            .home-editorial {
                --in-oklab: in oklab;
            }
        }
        .home-serif {
            font-family: Georgia, "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Palatino, serif;
            text-wrap: balance;
        }
        .home-display-size {
            font-size: clamp(2.1rem, 1.4rem + 2.4vw, 3.35rem);
            line-height: 1.15;
            letter-spacing: -0.015em;
        }
        .home-section-title {
            font-size: clamp(1.65rem, 1.25rem + 1.2vw, 2.35rem);
            line-height: 1.22;
            letter-spacing: -0.01em;
        }
        .home-prose {
            line-height: 1.65;
            text-wrap: pretty;
            max-width: 60ch;
        }
        .home-poster-scrim {
            background:
                linear-gradient(to bottom var(--in-oklab), var(--hero-base) 0%, var(--hero-scrim-mid) 15%, transparent 34%),
                linear-gradient(to top var(--in-oklab), var(--hero-base) 0%, transparent 7%);
        }
        .home-closing-scrim {
            background:
                linear-gradient(to bottom var(--in-oklab), var(--hero-base) 0%, var(--hero-scrim-mid) 48%, var(--hero-base) 100%);
        }
        @media (prefers-reduced-motion: no-preference) {
            .home-editorial a,
            .home-editorial summary {
                transition: color 180ms ease, background-color 180ms ease, border-color 180ms ease;
            }
        }
    </style>

    <div class="home-editorial">
        <!-- Editorial Nature-Led Hero with Jharkhand Mining & Agriculture Poster -->
        <section class="relative overflow-hidden border-b border-[#9caf88]/40 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#09181e]" style="isolation: isolate;">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-12 sm:pt-14 lg:pt-16 pb-6 sm:pb-8">
                <div class="max-w-2xl space-y-5">
                    <div class="flex items-center gap-3 text-sm text-[#37462c] dark:text-[#9cd2dc]">
                        <img src="/logo-lg.png" alt="Carbon ESG emblem" width="40" height="40" class="w-10 h-10 object-contain">
                        <span class="home-serif tracking-wide">Carbon ESG &middot; Open-Source Reporting</span>
                    </div>

                    <h1 class="home-serif home-display-size font-normal text-[#1e271c] dark:text-[#f4f3ee]">
                        Clear sustainability accounting, grounded in your own records
                    </h1>

                    <p class="home-prose text-base sm:text-lg text-[#384233] dark:text-slate-200">
                        Draft SEBI BRSR reports from source documents with our local desktop application, or verify emissions, water, waste, and GRI disclosures right in your browser. Built for sustainability teams, consultants, and reviewers who prefer transparent math and local stewardship of sensitive files.
                    </p>

                    <div class="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                        <a href="/products/carbon-engine" class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#c2491a] hover:bg-[#a63d14] text-white dark:bg-[#e8792c] dark:hover:bg-[#f2914b] dark:text-[#09181e] font-semibold text-sm">
                            <i class="fa-solid fa-download text-xs" aria-hidden="true"></i> Download Desktop App
                        </a>
                        <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#fcfbf7]/95 hover:bg-[#efece2] text-[#1e271c] dark:bg-[#0f2932]/90 dark:hover:bg-[#163a47] dark:text-[#cfe9ee] font-medium text-sm border border-[#7f9668]/60 dark:border-[#5FAEBE]/40">
                            <i class="fa-solid fa-calculator text-xs text-[#4e5f3e] dark:text-[#5FAEBE]" aria-hidden="true"></i> Launch Online Calculator
                            <i class="fa-solid fa-arrow-up-right-from-square text-[11px] opacity-70" aria-hidden="true"></i>
                        </a>
                    </div>

                    <p class="pt-1 text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        SEBI BRSR Core (9 attributes) &middot; GRI Standards &middot; Free &amp; open-source &middot; Local document and metric storage
                    </p>
                </div>
            </div>

            <div class="relative z-10 w-full aspect-[16/9] max-h-[46rem] -mt-4 sm:-mt-12 lg:-mt-28 xl:-mt-32 overflow-hidden">
                <img
                    src="/assets/jharkhand-responsible-mining-agriculture-poster-realistic.jpg"
                    alt="Smiling mining family standing proudly in front of a yellow coal haul truck and an open-cast mine with washery, conveyors, dust suppression, and reclaimed slopes in Dhanbad, Jharkhand, transitioning across a river to wind turbines, a red tractor, and farmers cultivating terraced rice paddies"
                    width="1344"
                    height="756"
                    fetchpriority="high"
                    class="w-full h-full object-cover object-[50%_80%] opacity-100 dark:opacity-85 select-none"
                >
                <div class="home-poster-scrim absolute inset-0 pointer-events-none"></div>
            </div>
        </section>

        <!-- Embedded Walkthrough Section (Editorial Split, No Pill Badge) -->
        <section class="py-16 sm:py-24 bg-[#f7f5ef] dark:bg-[#09181e]">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start lg:items-center">
                    <div class="lg:col-span-5 space-y-5">
                        <h2 class="home-serif home-section-title font-normal text-[#1e271c] dark:text-[#f4f3ee]">
                            See Carbon Engine extract BRSR disclosures locally
                        </h2>
                        <p class="home-prose text-sm sm:text-base text-[#4a5445] dark:text-slate-300">
                            Follow how Carbon Engine reads annual reports and operational files on a standard computer, maps disclosures across statutory sections, and exports structured drafts without sending records to a remote cloud.
                        </p>
                        <ul class="space-y-3 text-sm text-[#384233] dark:text-slate-300 pt-1">
                            <li class="border-l-2 border-[#9caf88] dark:border-[#5FAEBE]/60 pl-4 py-0.5 leading-relaxed">
                                One-time setup downloads compact open-weights models (~1.65 GB) directly to your machine.
                            </li>
                            <li class="border-l-2 border-[#9caf88] dark:border-[#5FAEBE]/60 pl-4 py-0.5 leading-relaxed">
                                Reads annual report PDFs, Excel workbooks (.xlsx), plain text files, and receipt images with built-in OCR.
                            </li>
                            <li class="border-l-2 border-[#9caf88] dark:border-[#5FAEBE]/60 pl-4 py-0.5 leading-relaxed">
                                Maps disclosures across 17 BRSR sections covering Section A, Section B, and Principles 1 through 9.
                            </li>
                            <li class="border-l-2 border-[#9caf88] dark:border-[#5FAEBE]/60 pl-4 py-0.5 leading-relaxed">
                                Side-by-side editor lets you review every field, add missing notes, and export HTML or PDF reports.
                            </li>
                        </ul>
                        <div class="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                            <a href="/demos" class="font-medium text-[#37462c] dark:text-[#7bc0cd] underline underline-offset-4 decoration-[#9caf88] dark:decoration-[#5FAEBE]/50 hover:text-[#c2491a] dark:hover:text-[#f2914b]">
                                Visit Demo Hub
                            </a>
                            <a href="https://www.youtube.com/@carbonesg" target="_blank" rel="noopener noreferrer" class="font-medium text-[#c2491a] dark:text-[#f2914b] underline underline-offset-4 decoration-[#c2491a]/40 hover:decoration-current inline-flex items-center gap-1.5">
                                <i class="fa-brands fa-youtube" aria-hidden="true"></i> @carbonesg channel
                            </a>
                        </div>
                    </div>

                    <div class="lg:col-span-7 space-y-2.5">
                        <div class="rounded-xl overflow-hidden border border-[#9caf88]/50 dark:border-[#1c4452] bg-black aspect-video">
                            <iframe
                                class="w-full h-full"
                                src="https://www.youtube.com/embed/DcoYDrb0bxg?rel=0"
                                title="Carbon Engine Local BRSR Extraction Walkthrough"
                                referrerpolicy="strict-origin-when-cross-origin"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowfullscreen>
                            </iframe>
                        </div>
                        <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-[#596453] dark:text-slate-400 px-0.5">
                            <span>Official walkthrough from <a href="https://www.youtube.com/@carbonesg" target="_blank" rel="noopener noreferrer" class="text-[#37462c] dark:text-[#7bc0cd] hover:underline">@carbonesg</a> on YouTube</span>
                            <a href="https://youtu.be/DcoYDrb0bxg" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 hover:text-[#c2491a] dark:hover:text-[#7bc0cd]">
                                Open on YouTube <i class="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Open-Source Suite with Subtle Topographic Contours -->
        <section class="relative overflow-hidden py-16 sm:py-24 bg-[#efece2] dark:bg-[#0b1e25] border-y border-[#9caf88]/40 dark:border-[#1c4452]" style="isolation: isolate;">
            <svg aria-hidden="true" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" class="absolute inset-0 w-full h-full pointer-events-none select-none">
                <g fill="none" stroke="var(--contour-stroke)" stroke-width="1.2">
                    <path d="M-100 120 C 200 40, 420 260, 740 160 C 980 85, 1120 180, 1300 110"/>
                    <path d="M-100 180 C 220 95, 440 315, 760 215 C 1000 140, 1140 235, 1300 165"/>
                    <path d="M-100 245 C 240 155, 470 375, 790 270 C 1020 195, 1150 295, 1300 225"/>
                    <path d="M-100 310 C 260 225, 500 430, 820 325 C 1040 255, 1160 350, 1300 290"/>
                    <path d="M-100 380 C 280 295, 530 485, 850 385 C 1060 315, 1180 410, 1300 355"/>
                </g>
            </svg>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="max-w-2xl mb-14 space-y-3">
                    <p class="text-xs font-medium tracking-wide text-[#4e5f3e] dark:text-[#7bc0cd]">Two open-source companions</p>
                    <h2 class="home-serif home-section-title font-normal text-[#1e271c] dark:text-[#f4f3ee]">Choose the workspace that fits your desk</h2>
                    <p class="home-prose text-sm sm:text-base text-[#4a5445] dark:text-slate-300">
                        Use Carbon Engine to extract BRSR disclosures from source files offline, or open the browser calculator for metric reconciliation and GRI readiness checks.
                    </p>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
                    <div class="border-t-2 border-[#7f9668] dark:border-[#5FAEBE] pt-7 flex flex-col justify-between bg-[#fcfbf7]/85 dark:bg-[#0f2932]/85 p-7 sm:p-8 rounded-b-xl border-x border-b border-x-[#9caf88]/30 border-b-[#9caf88]/35 dark:border-x-[#1c4452] dark:border-b-[#1c4452]">
                        <div class="space-y-4">
                            <p class="text-xs text-[#596453] dark:text-[#9cd2dc]">Browser workspace &middot; No installation</p>
                            <h3 class="home-serif text-2xl text-[#1e271c] dark:text-white">Carbon ESG Online Calculator</h3>
                            <p class="home-prose text-sm text-[#4a5445] dark:text-slate-300">
                                An interactive calculation ledger for consultants and sustainability managers entering activity data, testing intensity ratios, or building a validated GRI Content Index.
                            </p>
                            <ul class="space-y-2.5 pt-2 text-sm text-[#384233] dark:text-slate-300">
                                <li>&middot; Turnover and volume-based GHG, water, and energy intensity formulas</li>
                                <li>&middot; One-page landscape PDF summary ready for board and audit reviews</li>
                                <li>&middot; Nine GRI 1 reporting gates and automated Content Index output</li>
                            </ul>
                        </div>
                        <div class="pt-7 mt-7 border-t border-[#9caf88]/35 dark:border-[#1c4452] flex flex-wrap items-center gap-5 text-sm">
                            <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#37462c] dark:text-[#7bc0cd] underline underline-offset-4 decoration-[#7f9668] dark:decoration-[#5FAEBE]/60 hover:text-[#c2491a] dark:hover:text-[#f2914b] inline-flex items-center gap-1.5">
                                Launch Calculator <i class="fa-solid fa-arrow-up-right-from-square text-[11px]" aria-hidden="true"></i>
                            </a>
                            <a href="/calculator/#gri" target="_blank" rel="noopener noreferrer" class="text-[#4a5445] dark:text-slate-300 hover:text-[#1e271c] dark:hover:text-white underline underline-offset-4 decoration-[#9caf88]/50">
                                Open GRI Readiness Tool
                            </a>
                        </div>
                    </div>

                    <div class="border-t-2 border-[#c2491a] dark:border-[#e8792c] pt-7 flex flex-col justify-between bg-[#fcfbf7]/85 dark:bg-[#0f2932]/85 p-7 sm:p-8 rounded-b-xl border-x border-b border-x-[#9caf88]/30 border-b-[#9caf88]/35 dark:border-x-[#1c4452] dark:border-b-[#1c4452]">
                        <div class="space-y-4">
                            <p class="text-xs text-[#596453] dark:text-[#f2be97]">Desktop application &middot; Windows and Linux</p>
                            <h3 class="home-serif text-2xl text-[#1e271c] dark:text-white">Carbon Engine</h3>
                            <p class="home-prose text-sm text-[#4a5445] dark:text-slate-300">
                                Parses PDFs, Excel spreadsheets, and receipt images locally to draft statutory BRSR reports. Fill missing entries manually and verify every inferred line before export.
                            </p>
                            <ul class="space-y-2.5 pt-2 text-sm text-[#384233] dark:text-slate-300">
                                <li>&middot; Multi-format ingestion with offline OCR for scanned receipts</li>
                                <li>&middot; Drafts quantitative KPIs and narrative disclosures in statutory terminology</li>
                                <li>&middot; Review side-by-side and export structured HTML or PDF filings</li>
                            </ul>
                        </div>
                        <div class="pt-7 mt-7 border-t border-[#9caf88]/35 dark:border-[#1c4452] flex flex-wrap items-center gap-5 text-sm">
                            <a href="/products/carbon-engine" class="font-semibold text-[#c2491a] dark:text-[#f2914b] underline underline-offset-4 decoration-[#c2491a]/60 dark:decoration-[#e8792c]/60 hover:text-[#a63d14] dark:hover:text-[#f6b17f]">
                                Download Desktop App
                            </a>
                            <a href="/demos" class="text-[#4a5445] dark:text-slate-300 hover:text-[#1e271c] dark:hover:text-white underline underline-offset-4 decoration-[#9caf88]/50">
                                Watch walkthrough
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Who It Serves (Numbered Editorial Columns, Inspired by Report Contents Pages) -->
        <section class="py-16 sm:py-24 bg-[#f7f5ef] dark:bg-[#09181e] border-b border-[#9caf88]/40 dark:border-[#1c4452]">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-2xl mb-14 space-y-3">
                    <p class="text-xs font-medium tracking-wide text-[#4e5f3e] dark:text-[#7bc0cd]">Who uses Carbon ESG</p>
                    <h2 class="home-serif home-section-title font-normal text-[#1e271c] dark:text-[#f4f3ee]">Practical reporting across advisory, industry, and audit</h2>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
                    <div class="border-t border-[#9caf88] dark:border-[#2a5b6c] pt-6 space-y-4">
                        <span class="home-serif text-3xl text-[#c2491a] dark:text-[#e8792c]">01</span>
                        <h3 class="home-serif text-xl text-[#1e271c] dark:text-white">ESG consultants</h3>
                        <p class="home-prose text-sm text-[#4a5445] dark:text-slate-300">
                            Manage separate client workspaces as portable JSON files with no per-seat subscriptions. Reconcile SEBI BRSR Core figures alongside GRI Standards and share clean one-page PDF summaries for board reviews.
                        </p>
                        <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-sm font-medium text-[#37462c] dark:text-[#7bc0cd] underline underline-offset-4 decoration-[#9caf88] dark:decoration-[#5FAEBE]/50 hover:text-[#c2491a] dark:hover:text-[#f2914b]">
                            Open consultant workspace <i class="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true"></i>
                        </a>
                    </div>

                    <div class="border-t border-[#9caf88] dark:border-[#2a5b6c] pt-6 space-y-4">
                        <span class="home-serif text-3xl text-[#c2491a] dark:text-[#e8792c]">02</span>
                        <h3 class="home-serif text-xl text-[#1e271c] dark:text-white">Sustainability teams</h3>
                        <p class="home-prose text-sm text-[#4a5445] dark:text-slate-300">
                            Track emissions, energy intensity, water withdrawal and discharge balances, and waste records across financial years while keeping unreleased production numbers and utility bills on your own workstation.
                        </p>
                        <a href="/products/carbon-engine" class="inline-flex items-center gap-1.5 text-sm font-medium text-[#37462c] dark:text-[#7bc0cd] underline underline-offset-4 decoration-[#9caf88] dark:decoration-[#5FAEBE]/50 hover:text-[#c2491a] dark:hover:text-[#f2914b]">
                            Explore Carbon Engine
                        </a>
                    </div>

                    <div class="border-t border-[#9caf88] dark:border-[#2a5b6c] pt-6 space-y-4">
                        <span class="home-serif text-3xl text-[#c2491a] dark:text-[#e8792c]">03</span>
                        <h3 class="home-serif text-xl text-[#1e271c] dark:text-white">Statutory auditors</h3>
                        <p class="home-prose text-sm text-[#4a5445] dark:text-slate-300">
                            Check client submissions against transparent line-by-line formulas instead of opaque spreadsheet macros, using referenced CEA grid and IPCC factors plus nine GRI 1 completeness checks.
                        </p>
                        <a href="/blog/tata-steel-brsr-core-reporting-case-study" class="inline-flex items-center gap-1.5 text-sm font-medium text-[#37462c] dark:text-[#7bc0cd] underline underline-offset-4 decoration-[#9caf88] dark:decoration-[#5FAEBE]/50 hover:text-[#c2491a] dark:hover:text-[#f2914b]">
                            Read Tata Steel case study
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Why Local Execution Matters (Clean Ledger Table) -->
        <section class="py-16 sm:py-24 bg-[#f7f5ef] dark:bg-[#09181e]">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="max-w-2xl mb-12 space-y-3">
                    <p class="text-xs font-medium tracking-wide text-[#4e5f3e] dark:text-[#7bc0cd]">Privacy and stewardship</p>
                    <h2 class="home-serif home-section-title font-normal text-[#1e271c] dark:text-[#f4f3ee]">Why keeping records local matters</h2>
                    <p class="home-prose text-sm sm:text-base text-[#4a5445] dark:text-slate-300">
                        Draft sustainability reports hold unpublished fuel invoices, plant output, and cost data. Processing files on your own hardware keeps custody straightforward.
                    </p>
                </div>

                <div class="overflow-x-auto border-y border-[#9caf88]/55 dark:border-[#1c4452]">
                    <table class="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr class="border-b border-[#9caf88]/55 dark:border-[#1c4452] text-[#1e271c] dark:text-slate-100">
                                <th class="py-4 pr-6 font-semibold">Aspect</th>
                                <th class="py-4 px-6 font-semibold text-[#596453] dark:text-slate-400">Hosted cloud tools</th>
                                <th class="py-4 pl-6 font-semibold text-[#37462c] dark:text-[#7bc0cd]">Carbon ESG (desktop and browser)</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-[#9caf88]/30 dark:divide-[#1c4452]/80 text-[#384233] dark:text-slate-300">
                            <tr>
                                <td class="py-4 pr-6 font-medium text-[#1e271c] dark:text-white">Where reporting data lives</td>
                                <td class="py-4 px-6 text-[#596453] dark:text-slate-400">Uploaded to external vendor server clusters</td>
                                <td class="py-4 pl-6">Source files and metrics stay local (disk or browser storage)</td>
                            </tr>
                            <tr>
                                <td class="py-4 pr-6 font-medium text-[#1e271c] dark:text-white">Offline capability</td>
                                <td class="py-4 px-6 text-[#596453] dark:text-slate-400">Requires continuous internet access and cloud logins</td>
                                <td class="py-4 pl-6">Desktop runs fully offline after one-time model setup</td>
                            </tr>
                            <tr>
                                <td class="py-4 pr-6 font-medium text-[#1e271c] dark:text-white">Unpublished data (SEBI PIT)</td>
                                <td class="py-4 px-6 text-[#596453] dark:text-slate-400">Draft documents and financials transit third-party APIs</td>
                                <td class="py-4 pl-6">Financials and drafts stay local (calculator uses basic GA4 usage events only)</td>
                            </tr>
                            <tr>
                                <td class="py-4 pr-6 font-medium text-[#1e271c] dark:text-white">Cost and license</td>
                                <td class="py-4 px-6 text-[#596453] dark:text-slate-400">Recurring subscriptions and per-page metering</td>
                                <td class="py-4 pl-6">Free and open-source (GPLv3 desktop, Apache 2.0 calculator)</td>
                            </tr>
                            <tr>
                                <td class="py-4 pr-6 font-medium text-[#1e271c] dark:text-white">Reproducibility</td>
                                <td class="py-4 px-6 text-[#596453] dark:text-slate-400">Hosted model updates can alter outputs between runs</td>
                                <td class="py-4 pl-6">Deterministic statutory formulas and pinned local weights</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- Recent Guides & Case Studies with Editorial Illustrations -->
        ${posts && posts.length > 0 ? `
        <section class="py-16 sm:py-24 bg-[#efece2] dark:bg-[#0b1e25] border-t border-[#9caf88]/40 dark:border-[#1c4452]">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
                    <div class="space-y-2">
                        <p class="text-xs font-medium tracking-wide text-[#4e5f3e] dark:text-[#7bc0cd]">Carbon ESG Research</p>
                        <h2 class="home-serif home-section-title font-normal text-[#1e271c] dark:text-[#f4f3ee]">Independent analysis and case studies</h2>
                    </div>
                    <a href="/blog" class="text-sm font-medium text-[#37462c] dark:text-[#7bc0cd] underline underline-offset-4 decoration-[#7f9668] dark:decoration-[#5FAEBE]/60 hover:text-[#c2491a] dark:hover:text-[#f2914b]">
                        Visit Carbon ESG Research
                    </a>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                    ${posts.slice(0, 3).map(post => {
                        const coverImg = ARTICLE_IMAGES[post.slug] || '';
                        const safeSlug = encodeURIComponent(post.slug);
                        const safeTitle = escapeHtml(post.title);
                        const safeDesc = escapeHtml(post.description);
                        const safeCat = escapeHtml(post.category || 'Compliance');
                        return `
                    <article class="flex flex-col justify-between bg-[#fcfbf7] dark:bg-[#0f2932] rounded-xl overflow-hidden border border-[#9caf88]/35 dark:border-[#1c4452]">
                        <div>
                            ${coverImg ? `
                            <a href="/blog/${safeSlug}" class="block aspect-[16/9] overflow-hidden bg-[#efece2] dark:bg-[#09181e]">
                                <img src="${coverImg}" alt="${safeTitle}" loading="lazy" class="w-full h-full object-cover">
                            </a>
                            ` : `
                            <div class="aspect-[16/9] bg-[#9caf88]/20 dark:bg-[#143642]/60 flex items-end p-5">
                                <span class="home-serif text-lg text-[#37462c] dark:text-[#9cd2dc]">${safeCat}</span>
                            </div>
                            `}
                            <div class="p-6 space-y-3">
                                <p class="text-xs text-[#596453] dark:text-slate-400">
                                    ${safeCat} &middot; ${escapeHtml(post.readTime || '8 min read')}
                                </p>
                                <h3 class="home-serif text-xl text-[#1e271c] dark:text-white leading-snug hover:text-[#c2491a] dark:hover:text-[#7bc0cd]">
                                    <a href="/blog/${safeSlug}">${safeTitle}</a>
                                </h3>
                                <p class="text-sm text-[#4a5445] dark:text-slate-300 leading-relaxed line-clamp-3">
                                    ${safeDesc}
                                </p>
                            </div>
                        </div>

                        <div class="px-6 pb-6 pt-4 border-t border-[#9caf88]/25 dark:border-[#1c4452]/80 flex items-center justify-between text-xs text-[#596453] dark:text-slate-400">
                            <span>${escapeHtml(post.publishDate)}</span>
                            <a href="/blog/${safeSlug}" class="font-medium text-[#c2491a] dark:text-[#7bc0cd] underline underline-offset-4 decoration-current/40 hover:decoration-current">
                                Read article
                            </a>
                        </div>
                    </article>
                    `;
                    }).join('')}
                </div>
            </div>
        </section>
        ` : ''}

        <!-- FAQ Section (Hairline Appendix Style) -->
        <section class="py-16 sm:py-24 bg-[#f7f5ef] dark:bg-[#09181e]">
            <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="mb-12 space-y-2">
                    <p class="text-xs font-medium tracking-wide text-[#4e5f3e] dark:text-[#7bc0cd]">Common questions</p>
                    <h2 class="home-serif home-section-title font-normal text-[#1e271c] dark:text-[#f4f3ee]">Answers for reporting teams</h2>
                </div>

                <div class="divide-y divide-[#9caf88]/45 dark:divide-[#1c4452] border-y border-[#9caf88]/45 dark:border-[#1c4452]">
                    <details class="group py-5 [&_summary::-webkit-details-marker]:none">
                        <summary class="flex items-center justify-between cursor-pointer font-medium text-[#1e271c] dark:text-white group-open:text-[#c2491a] dark:group-open:text-[#7bc0cd]">
                            <span>What is the difference between the Online Calculator and Carbon Engine?</span>
                            <span class="ml-4 flex-shrink-0 text-[#596453] dark:text-slate-400 group-open:rotate-180">
                                <i class="fa-solid fa-chevron-down text-xs" aria-hidden="true"></i>
                            </span>
                        </summary>
                        <div class="mt-3 home-prose text-[#4a5445] dark:text-slate-300 text-sm">
                            The Online Calculator is a browser workspace for entering numbers, checking ratios, validating water and waste balances, and exporting a one-page PDF summary. Carbon Engine is an open-source desktop application (GPLv3) for Windows and Linux that reads corporate PDFs, Excel spreadsheets, and receipt images locally using on-device AI. Both are free to use without subscriptions or accounts.
                        </div>
                    </details>

                    <details class="group py-5 [&_summary::-webkit-details-marker]:none">
                        <summary class="flex items-center justify-between cursor-pointer font-medium text-[#1e271c] dark:text-white group-open:text-[#c2491a] dark:group-open:text-[#7bc0cd]">
                            <span>Is Carbon Engine open-source and free to download?</span>
                            <span class="ml-4 flex-shrink-0 text-[#596453] dark:text-slate-400 group-open:rotate-180">
                                <i class="fa-solid fa-chevron-down text-xs" aria-hidden="true"></i>
                            </span>
                        </summary>
                        <div class="mt-3 home-prose text-[#4a5445] dark:text-slate-300 text-sm">
                            Yes. Carbon Engine is free and open-source under the GPLv3 license. You can download the desktop application from GitHub, run it on your own computer, and process documents without any subscription, license fee, or user account.
                        </div>
                    </details>

                    <details class="group py-5 [&_summary::-webkit-details-marker]:none">
                        <summary class="flex items-center justify-between cursor-pointer font-medium text-[#1e271c] dark:text-white group-open:text-[#c2491a] dark:group-open:text-[#7bc0cd]">
                            <span>How do ESG consultants manage multiple client filings?</span>
                            <span class="ml-4 flex-shrink-0 text-[#596453] dark:text-slate-400 group-open:rotate-180">
                                <i class="fa-solid fa-chevron-down text-xs" aria-hidden="true"></i>
                            </span>
                        </summary>
                        <div class="mt-3 home-prose text-[#4a5445] dark:text-slate-300 text-sm">
                            Consultants can create separate workspaces for each client, save them locally in their browser, and export them as standalone JSON workbooks. These workbooks can be emailed directly to clients or external auditors, who can open them in their own browsers without creating an account.
                        </div>
                    </details>

                    <details class="group py-5 [&_summary::-webkit-details-marker]:none">
                        <summary class="flex items-center justify-between cursor-pointer font-medium text-[#1e271c] dark:text-white group-open:text-[#c2491a] dark:group-open:text-[#7bc0cd]">
                            <span>Does using this software satisfy statutory audit requirements?</span>
                            <span class="ml-4 flex-shrink-0 text-[#596453] dark:text-slate-400 group-open:rotate-180">
                                <i class="fa-solid fa-chevron-down text-xs" aria-hidden="true"></i>
                            </span>
                        </summary>
                        <div class="mt-3 home-prose text-[#4a5445] dark:text-slate-300 text-sm">
                            The platform automates the mathematical formulas required by SEBI BRSR Core (such as CEA Grid emission factors, turnover intensity ratios, and water balance reconciliations) to prevent calculation errors. However, statutory regulations require an accredited third-party auditor to independently verify and sign off on your figures (such as Reasonable Assurance) before official filing.
                        </div>
                    </details>

                    <details class="group py-5 [&_summary::-webkit-details-marker]:none">
                        <summary class="flex items-center justify-between cursor-pointer font-medium text-[#1e271c] dark:text-white group-open:text-[#c2491a] dark:group-open:text-[#7bc0cd]">
                            <span>Is the Online Calculator completely free to use?</span>
                            <span class="ml-4 flex-shrink-0 text-[#596453] dark:text-slate-400 group-open:rotate-180">
                                <i class="fa-solid fa-chevron-down text-xs" aria-hidden="true"></i>
                            </span>
                        </summary>
                        <div class="mt-3 home-prose text-[#4a5445] dark:text-slate-300 text-sm">
                            Yes. The Carbon ESG Online Calculator is free to use under the Apache 2.0 license with no trial limits or registration. Financial records, ESG numbers, supporting evidence, and calculated results stay in your browser's local storage, while basic GA4 analytics records organization name, reporting year, and feature usage events.
                        </div>
                    </details>

                    <details class="group py-5 [&_summary::-webkit-details-marker]:none">
                        <summary class="flex items-center justify-between cursor-pointer font-medium text-[#1e271c] dark:text-white group-open:text-[#c2491a] dark:group-open:text-[#7bc0cd]">
                            <span>Where can I find the source code or download Carbon Engine?</span>
                            <span class="ml-4 flex-shrink-0 text-[#596453] dark:text-slate-400 group-open:rotate-180">
                                <i class="fa-solid fa-chevron-down text-xs" aria-hidden="true"></i>
                            </span>
                        </summary>
                        <div class="mt-3 home-prose text-[#4a5445] dark:text-slate-300 text-sm">
                            Carbon Engine is hosted on GitHub at <a href="https://github.com/carbonservices/carbon-engine" target="_blank" rel="noopener noreferrer" class="text-[#c2491a] dark:text-[#7bc0cd] underline underline-offset-2 font-mono text-xs">github.com/carbonservices/carbon-engine</a>. You can inspect the code, download releases, or report issues directly on the <a href="https://github.com/carbonservices/carbon-engine/issues" target="_blank" rel="noopener noreferrer" class="text-[#c2491a] dark:text-[#7bc0cd] underline underline-offset-2">issue tracker</a>.
                        </div>
                    </details>
                </div>
            </div>
        </section>

        <!-- Closing Band Blended with Asia Panorama -->
        <section class="relative overflow-hidden py-20 sm:py-24 border-t border-[#9caf88]/40 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#09181e]" style="isolation: isolate;">
            <img
                src="/assets/blog/cop31/asia-atlas-panorama.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                class="absolute inset-0 w-full h-full object-cover object-center opacity-35 dark:opacity-20 pointer-events-none select-none"
            >
            <div class="home-closing-scrim absolute inset-0 pointer-events-none"></div>

            <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
                <h2 class="home-serif home-section-title font-normal text-[#1e271c] dark:text-[#f4f3ee]">Begin your next report with transparent numbers</h2>
                <p class="home-prose mx-auto text-[#384233] dark:text-slate-200 text-sm sm:text-base">
                    Download Carbon Engine to extract BRSR disclosures from source documents on your workstation, or open the online calculator for quick browser checks.
                </p>
                <div class="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                    <a href="/products/carbon-engine#download" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#c2491a] hover:bg-[#a63d14] text-white dark:bg-[#e8792c] dark:hover:bg-[#f2914b] dark:text-[#09181e] font-semibold text-sm">
                        <i class="fa-solid fa-download text-xs" aria-hidden="true"></i> Download Desktop App
                    </a>
                    <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#fcfbf7]/95 hover:bg-[#efece2] text-[#1e271c] dark:bg-[#0f2932]/90 dark:hover:bg-[#163a47] dark:text-[#cfe9ee] font-medium text-sm border border-[#7f9668]/60 dark:border-[#5FAEBE]/40">
                        <i class="fa-solid fa-calculator text-xs text-[#4e5f3e] dark:text-[#5FAEBE]" aria-hidden="true"></i> Open Online Calculator
                        <i class="fa-solid fa-arrow-up-right-from-square text-[11px] opacity-70" aria-hidden="true"></i>
                    </a>
                </div>
            </div>
        </section>
    </div>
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
