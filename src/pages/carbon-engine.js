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
    <!-- Header Hero -->
    <section class="py-16 lg:py-20 border-b border-[#9caf88]/45 dark:border-[#1c4452] bg-gradient-to-b from-[#9caf88]/25 via-[#f7f5ef] to-[#f7f5ef] dark:from-[#0d2229] dark:to-[#09181e] transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-3xl space-y-5">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9caf88]/25 text-[#37462c] border border-[#9caf88]/60 dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] dark:border-[#5FAEBE]/30 text-xs font-mono font-medium">
                    <i class="fa-solid fa-code-branch text-[#d9541e] dark:text-[#5FAEBE]"></i> Free &amp; Open-Source Desktop Application
                </div>
                <h1 class="text-4xl sm:text-5xl font-extrabold text-[#1f261c] dark:text-white tracking-tight leading-tight">
                    Carbon Engine: Private, <br>
                    <span class="text-[#d9541e] dark:text-[#f97316]">On-Device Document Extraction</span>
                </h1>
                <p class="text-base sm:text-lg text-[#4a5445] dark:text-slate-300 leading-relaxed font-normal">
                    Carbon Engine reads annual report PDFs, Excel spreadsheets, and receipt images locally to help you draft SEBI BRSR filings without sending source files to the cloud. After on-device AI populates mandatory KPIs and narratives using statutory BRSR wording, you can verify citations, fill missing fields, and update any inferred entry before export.
                </p>
                <div class="pt-2 flex flex-wrap gap-3.5">
                    <a href="#download" class="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#d9541e] hover:bg-[#bf4616] text-white dark:bg-[#f97316] dark:hover:bg-[#fb923c] dark:text-[#09181e] font-bold text-sm transition-all shadow-lg shadow-[#d9541e]/20 dark:shadow-[#f97316]/25">
                        <i class="fa-solid fa-download"></i> Download Free App
                    </a>
                    <a href="/demos" class="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#fcfbf7] dark:bg-[#0f2932] hover:bg-[#9caf88]/20 dark:hover:bg-[#143642] text-[#1f261c] dark:text-slate-200 text-sm border border-[#9caf88]/60 dark:border-[#1c4452] transition-colors shadow-sm">
                        <i class="fa-solid fa-video text-[#d9541e] dark:text-[#5FAEBE]"></i> Watch Video Demo
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- Capabilities & Consultant Workflow -->
    <section class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl overflow-hidden border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0d2229] shadow-xl">
            <div class="p-6 bg-[#efece2] dark:bg-[#061217] border-b border-[#9caf88]/45 dark:border-[#1c4452] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                    <h2 class="text-lg font-bold text-[#1f261c] dark:text-white flex items-center gap-2">
                        <i class="fa-solid fa-briefcase text-[#d9541e] dark:text-[#5FAEBE]"></i> Reporting Workflow: From Source Files to Review-Ready Drafts
                    </h2>
                    <p class="text-xs text-[#646f5e] dark:text-slate-400 mt-1">Four practical steps designed to reduce manual copy-pasting across multi-page filings.</p>
                </div>
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9caf88]/25 text-[#37462c] border border-[#9caf88]/60 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/30 text-xs font-semibold">
                    <i class="fa-solid fa-circle-check text-[#d9541e] dark:text-emerald-400"></i> Standardized for SEBI BRSR Core
                </div>
            </div>

            <!-- 4-Step Practical Journey Grid -->
            <div class="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-[#fcfbf7] dark:bg-[#0d2229]">
                <!-- Step 1 -->
                <div class="p-5 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#0f2932] space-y-3">
                    <div class="flex items-center justify-between">
                        <span class="w-8 h-8 rounded-lg bg-[#9caf88]/30 text-[#37462c] dark:bg-[#5FAEBE]/20 dark:text-[#5FAEBE] flex items-center justify-center font-bold text-xs">01</span>
                        <i class="fa-solid fa-folder-open text-[#646f5e] dark:text-slate-400"></i>
                    </div>
                    <h3 class="text-sm font-bold text-[#1f261c] dark:text-white">Multi-Format Ingestion</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Add local project folders containing annual report PDFs, Excel spreadsheets (.xlsx), utility bills, receipt images (.png/.jpg), and plain text records.
                    </p>
                </div>

                <!-- Step 2 -->
                <div class="p-5 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#0f2932] space-y-3">
                    <div class="flex items-center justify-between">
                        <span class="w-8 h-8 rounded-lg bg-[#d9541e]/15 text-[#d9541e] dark:bg-amber-500/20 dark:text-amber-400 flex items-center justify-center font-bold text-xs">02</span>
                        <i class="fa-solid fa-wand-magic-sparkles text-[#646f5e] dark:text-slate-400"></i>
                    </div>
                    <h3 class="text-sm font-bold text-[#1f261c] dark:text-white">Automated Statutory Extraction</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Local Gemma 2 2B and BGE-Small models scan all 17 BRSR sections, populating metrics and narratives using statutory BRSR phrasing.
                    </p>
                </div>

                <!-- Step 3 -->
                <div class="p-5 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#0f2932] space-y-3">
                    <div class="flex items-center justify-between">
                        <span class="w-8 h-8 rounded-lg bg-[#9caf88]/30 text-[#37462c] dark:bg-purple-500/20 dark:text-purple-400 flex items-center justify-center font-bold text-xs">03</span>
                        <i class="fa-solid fa-scale-balanced text-[#646f5e] dark:text-slate-400"></i>
                    </div>
                    <h3 class="text-sm font-bold text-[#1f261c] dark:text-white">Mass-Balance Validation</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Catches calculation errors before the statutory auditor sees them. Verifies water withdrawal equals consumption plus discharge and flags waste stock discrepancies.
                    </p>
                </div>

                <!-- Step 4 -->
                <div class="p-5 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#0f2932] space-y-3">
                    <div class="flex items-center justify-between">
                        <span class="w-8 h-8 rounded-lg bg-[#d9541e]/15 text-[#d9541e] dark:bg-emerald-500/20 dark:text-emerald-400 flex items-center justify-center font-bold text-xs">04</span>
                        <i class="fa-solid fa-file-pdf text-[#646f5e] dark:text-slate-400"></i>
                    </div>
                    <h3 class="text-sm font-bold text-[#1f261c] dark:text-white">Review &amp; Update Data</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                        Inspect extracted figures side-by-side with source excerpts. Manually update inferred data, fill in missing disclosures, lock verified records, and export client-ready reports.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Practical Features Grid -->
    <section class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#9caf88]/45 dark:border-[#1c4452]">
        <div class="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 class="text-xs font-bold text-[#d9541e] dark:text-[#f97316] uppercase tracking-widest">Key Capabilities</h2>
            <p class="text-3xl font-extrabold text-[#1f261c] dark:text-white">Built for Practical ESG Workflows</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="p-6 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] space-y-3 shadow-sm">
                <div class="w-10 h-10 rounded-lg bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center text-lg">
                    <i class="fa-solid fa-lock"></i>
                </div>
                <h3 class="text-base font-bold text-[#1f261c] dark:text-white">Offline Document Processing</h3>
                <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                    Designed to protect unpublished corporate records (SEBI PIT Rules). Once the ~1.65 GB AI models are downloaded, extraction runs offline on your machine.
                </p>
            </div>

            <div class="p-6 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] space-y-3 shadow-sm">
                <div class="w-10 h-10 rounded-lg bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center text-lg">
                    <i class="fa-solid fa-microchip"></i>
                </div>
                <h3 class="text-base font-bold text-[#1f261c] dark:text-white">Runs on Standard Workstations</h3>
                <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                    Pre-built installers target standard x86_64 CPUs with AVX2 support. Optional NVIDIA CUDA GPU acceleration is supported when built from source with CUDA Toolkit.
                </p>
            </div>

            <div class="p-6 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] space-y-3 shadow-sm">
                <div class="w-10 h-10 rounded-lg bg-[#d9541e]/15 text-[#d9541e] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center text-lg">
                    <i class="fa-solid fa-list-check"></i>
                </div>
                <h3 class="text-base font-bold text-[#1f261c] dark:text-white">Mandatory Metrics &amp; Narratives</h3>
                <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                    Fills up both quantitative indicators (Scope 1/2 emissions, energy, water, waste) and qualitative narratives using the exact statutory linguistics from the SEBI BRSR document.
                </p>
            </div>

            <div class="p-6 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] space-y-3 shadow-sm">
                <div class="w-10 h-10 rounded-lg bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center text-lg">
                    <i class="fa-solid fa-scale-balanced"></i>
                </div>
                <h3 class="text-base font-bold text-[#1f261c] dark:text-white">Balance &amp; Variance Checks</h3>
                <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                    Validates that water withdrawal equals consumption plus discharge, and highlights historical legacy waste stock variances.
                </p>
            </div>

            <div class="p-6 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] space-y-3 shadow-sm">
                <div class="w-10 h-10 rounded-lg bg-[#d9541e]/15 text-[#d9541e] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center text-lg">
                    <i class="fa-solid fa-pen-to-square"></i>
                </div>
                <h3 class="text-base font-bold text-[#1f261c] dark:text-white">Manual Fill &amp; Post-AI Updates</h3>
                <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                    Side-by-side review lets you enter missing items manually and refine inferred metrics or narratives, with optional GitHub bug reporting when online.
                </p>
            </div>

            <div class="p-6 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] space-y-3 shadow-sm">
                <div class="w-10 h-10 rounded-lg bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center text-lg">
                    <i class="fa-solid fa-file-export"></i>
                </div>
                <h3 class="text-base font-bold text-[#1f261c] dark:text-white">Export to HTML &amp; PDF</h3>
                <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                    Lock your verified report to generate a standalone styled HTML document or export an executive PDF for review meetings.
                </p>
            </div>
        </div>
    </section>

    <!-- Download Section -->
    <section id="download" class="py-20 bg-[#efece2] dark:bg-[#061217] border-y border-[#9caf88]/45 dark:border-[#1c4452] transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-2xl mx-auto mb-12 space-y-3">
                <h2 class="text-3xl font-extrabold text-[#1f261c] dark:text-white">Download Carbon Engine</h2>
                <p class="text-[#4a5445] dark:text-slate-300 text-sm">Free and open-source desktop application for Windows and Linux.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <!-- Windows Card -->
                <div class="rounded-2xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0d2229] p-8 flex flex-col justify-between hover:border-[#d9541e] dark:hover:border-[#5FAEBE] transition-colors shadow-sm">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <span class="p-3 rounded-xl bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] text-2xl">
                                <i class="fa-brands fa-windows"></i>
                            </span>
                            <span class="text-xs font-mono text-[#37462c] dark:text-[#5FAEBE] bg-[#9caf88]/20 dark:bg-[#5FAEBE]/15 px-2.5 py-1 rounded border border-[#9caf88]/50 dark:border-[#5FAEBE]/30">Open Source</span>
                        </div>
                        <h3 class="text-xl font-bold text-[#1f261c] dark:text-white">Windows 10 / 11 (64-bit)</h3>
                        <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                            Standalone desktop installer containing the interactive client, background engine, and system tray companion.
                        </p>
                        <div class="space-y-1.5 text-xs text-[#646f5e] dark:text-slate-400 font-mono pt-2">
                            <div>• Package: <code>CarbonESG-*-Windows-x64.exe</code></div>
                            <div>• Requirements: 64-bit Windows 10/11, AVX2 support</div>
                        </div>
                    </div>

                    <div class="pt-6 border-t border-[#9caf88]/35 dark:border-[#1c4452] mt-6">
                        <a href="https://github.com/carbonservices/carbon-engine/releases/latest" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#d9541e] hover:bg-[#bf4616] text-white dark:bg-[#f97316] dark:hover:bg-[#fb923c] dark:text-[#09181e] font-bold text-sm transition-all shadow-md shadow-[#d9541e]/20 dark:shadow-[#f97316]/25">
                            <i class="fa-solid fa-download"></i> Download for Windows (.exe)
                        </a>
                    </div>
                </div>

                <!-- Linux Card -->
                <div class="rounded-2xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0d2229] p-8 flex flex-col justify-between hover:border-[#d9541e] dark:hover:border-[#5FAEBE] transition-colors shadow-sm">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <span class="p-3 rounded-xl bg-[#d9541e]/15 text-[#d9541e] dark:bg-amber-500/15 dark:text-amber-500 text-2xl">
                                <i class="fa-brands fa-linux"></i>
                            </span>
                            <span class="text-xs font-mono text-[#37462c] dark:text-[#5FAEBE] bg-[#9caf88]/20 dark:bg-[#5FAEBE]/15 px-2.5 py-1 rounded border border-[#9caf88]/50 dark:border-[#5FAEBE]/30">Open Source</span>
                        </div>
                        <h3 class="text-xl font-bold text-[#1f261c] dark:text-white">Linux Debian / Ubuntu (x86_64)</h3>
                        <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
                            Debian package with background service management for automated local processing.
                        </p>
                        <div class="space-y-1.5 text-xs text-[#646f5e] dark:text-slate-400 font-mono pt-2">
                            <div>• Package: <code>CarbonESG-*-Linux-x64-*.deb</code></div>
                            <div>• Requirements: Debian / Ubuntu x86_64 (libtesseract5, bundled Qt 6)</div>
                        </div>
                    </div>

                    <div class="pt-6 border-t border-[#9caf88]/35 dark:border-[#1c4452] mt-6">
                        <a href="https://github.com/carbonservices/carbon-engine/releases/latest" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#9caf88]/25 hover:bg-[#9caf88]/40 dark:bg-[#0f2932] dark:hover:bg-[#143642] text-[#1f261c] dark:text-white font-bold text-sm border border-[#9caf88]/60 dark:border-[#1c4452] transition-colors">
                            <i class="fa-solid fa-download text-[#d9541e] dark:text-[#5FAEBE]"></i> Download for Linux (.deb)
                        </a>
                    </div>
                </div>
            </div>

            <div class="text-center mt-10 text-xs text-[#646f5e] dark:text-slate-400">
                <span>Looking for source code or previous versions? </span>
                <a href="https://github.com/carbonservices/carbon-engine" target="_blank" rel="noopener noreferrer" class="text-[#d9541e] dark:text-[#5FAEBE] hover:underline font-semibold">
                    View on GitHub <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                </a>
            </div>
        </div>
    </section>

    <!-- System Requirements & Specs Table -->
    <section class="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-bold text-[#1f261c] dark:text-white text-center mb-8">Hardware &amp; System Requirements</h2>
        <div class="overflow-x-auto rounded-xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] shadow-sm">
            <table class="w-full text-left text-xs border-collapse">
                <thead>
                    <tr class="border-b border-[#9caf88]/45 dark:border-[#1c4452] bg-[#efece2] dark:bg-[#0d2229] text-[#1f261c] dark:text-slate-200">
                        <th class="p-4 font-semibold">Component</th>
                        <th class="p-4 font-semibold">Minimum Specification</th>
                        <th class="p-4 font-semibold text-[#d9541e] dark:text-[#5FAEBE]">Recommended Specification</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-[#9caf88]/35 dark:divide-[#1c4452] text-[#4a5445] dark:text-slate-300">
                    <tr>
                        <td class="p-4 font-medium text-[#1f261c] dark:text-white">Processor (CPU)</td>
                        <td class="p-4">x86_64 CPU with AVX2 support (Intel 4th Gen+ / AMD Zen 1+)</td>
                        <td class="p-4 text-[#1f261c] dark:text-white">8+ cores with AVX2/AVX-512 (Intel Core i7/i9 or AMD Ryzen 7/9)</td>
                    </tr>
                    <tr>
                        <td class="p-4 font-medium text-[#1f261c] dark:text-white">System Memory (RAM)</td>
                        <td class="p-4">8 GB RAM for installer builds (16 GB for source builds; runs Gemma 2 2B)</td>
                        <td class="p-4 text-[#1f261c] dark:text-white">16 GB to 32 GB+ RAM (recommended for 300+ page reports)</td>
                    </tr>
                    <tr>
                        <td class="p-4 font-medium text-[#1f261c] dark:text-white">Graphics Acceleration (GPU)</td>
                        <td class="p-4">CPU-only inference (default in pre-built installers)</td>
                        <td class="p-4 text-[#1f261c] dark:text-white">Optional NVIDIA GPU with 8 GB+ VRAM when compiled with CUDA</td>
                    </tr>
                    <tr>
                        <td class="p-4 font-medium text-[#1f261c] dark:text-white">Storage Space</td>
                        <td class="p-4">10 GB free space (~1.65 GB for AI models + engine runtime)</td>
                        <td class="p-4 text-[#1f261c] dark:text-white">SSD with 20 GB+ free space</td>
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
