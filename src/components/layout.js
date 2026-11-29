const DEFAULT_META = {
    title: 'Carbon ESG | On-Device BRSR Core & GRI Reporting Tools',
    description: 'Open-source SEBI BRSR Core and GRI sustainability reporting tools. Draft BRSR filings locally with Carbon Engine desktop extraction or verify metrics in your browser.',
    canonical: 'https://carbonesg.online/',
    ogImage: 'https://carbonesg.online/assets/brand-banner.png',
    ogImageAlt: 'Carbon ESG - Statutory SEBI BRSR Core and GRI Reporting Platform',
    ogImageWidth: '1280',
    ogImageHeight: '720',
    ogType: 'website',
    robots: 'index, follow',
    keywords: 'BRSR Core, ESG calculator, carbon engine, on-device AI, SEBI BRSR reporting, Scope 1 2 3 emissions, GRI standards'
};

function renderLayout({
    title = DEFAULT_META.title,
    description = DEFAULT_META.description,
    canonical = DEFAULT_META.canonical,
    ogImage = DEFAULT_META.ogImage,
    ogImageAlt = DEFAULT_META.ogImageAlt,
    ogImageWidth = DEFAULT_META.ogImageWidth,
    ogImageHeight = DEFAULT_META.ogImageHeight,
    ogType = DEFAULT_META.ogType,
    robots = DEFAULT_META.robots,
    keywords = DEFAULT_META.keywords,
    articleMeta = null,
    schema = null,
    activeNav = '',
    content = '',
    breadcrumbs = []
}) {
    const baseSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "@id": "https://carbonesg.online/#organization",
                "name": "Carbon Services",
                "url": "https://carbonesg.online/",
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://carbonesg.online/logo-lg.png",
                    "width": 800,
                    "height": 800
                },
                "email": "carbon.esgreports@gmail.com",
                "sameAs": [
                    "https://www.linkedin.com/company/carbonesg",
                    "https://github.com/carbonservices",
                    "https://www.youtube.com/@carbonesg"
                ],
                "description": "Free, open-source statutory ESG, SEBI BRSR Core, and GRI reporting tools powered by local on-device AI."
            },
            {
                "@type": "WebSite",
                "@id": "https://carbonesg.online/#website",
                "url": "https://carbonesg.online/",
                "name": "Carbon ESG",
                "publisher": { "@id": "https://carbonesg.online/#organization" }
            }
        ]
    };

    if (breadcrumbs && breadcrumbs.length > 0) {
        baseSchema["@graph"].push({
            "@type": "BreadcrumbList",
            "itemListElement": breadcrumbs.map((b, idx) => ({
                "@type": "ListItem",
                "position": idx + 1,
                "name": b.name,
                "item": b.url
            }))
        });
    }

    if (schema) {
        if (Array.isArray(schema)) {
            baseSchema["@graph"].push(...schema);
        } else {
            baseSchema["@graph"].push(schema);
        }
    }

    const navLinkClass = (navKey) =>
        navKey === activeNav
            ? 'text-[#d9541e] dark:text-[#5FAEBE] font-semibold px-2 py-1.5 rounded-lg bg-[#9caf88]/25 dark:bg-[#5FAEBE]/15 border border-[#9caf88]/60 dark:border-[#5FAEBE]/30 whitespace-nowrap'
            : 'text-[#434b3f] dark:text-slate-300 hover:text-[#1f261c] dark:hover:text-white px-2 py-1.5 rounded-lg transition-colors hover:bg-[#9caf88]/20 dark:hover:bg-white/5 whitespace-nowrap';

    return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(title)}</title>

    <!-- Theme State Initializer (Zero Flash) -->
    <script>
        (function() {
            try {
                var storedTheme = localStorage.getItem('theme');
                if (storedTheme === 'light') {
                    document.documentElement.classList.remove('dark');
                } else if (storedTheme === 'dark' || (!storedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.add('dark');
                }
            } catch (e) {
                document.documentElement.classList.add('dark');
            }
        })();
    </script>
    
    <!-- Canonical & SEO Meta -->
    <link rel="canonical" href="${escapeHtml(canonical)}">
    <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml">
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="keywords" content="${escapeHtml(keywords)}">
    <meta name="author" content="Carbon Services">
    <meta name="robots" content="${escapeHtml(robots)}">
    <meta name="theme-color" content="#09181e">

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="${escapeHtml(ogType)}">
    <meta property="og:url" content="${escapeHtml(canonical)}">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:image" content="${escapeHtml(ogImage)}">
    <meta property="og:image:width" content="${escapeHtml(ogImageWidth)}">
    <meta property="og:image:height" content="${escapeHtml(ogImageHeight)}">
    <meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}">
    <meta property="og:site_name" content="Carbon ESG">
    <meta property="og:locale" content="en_IN">
    ${ogType === 'article' && articleMeta ? `
    ${articleMeta.publishDate ? `<meta property="article:published_time" content="${escapeHtml(articleMeta.publishDate)}">` : ''}
    ${articleMeta.publishDate ? `<meta property="article:modified_time" content="${escapeHtml(articleMeta.publishDate)}">` : ''}
    ${articleMeta.author ? `<meta property="article:author" content="${escapeHtml(articleMeta.author)}">` : ''}
    ${articleMeta.section ? `<meta property="article:section" content="${escapeHtml(articleMeta.section)}">` : ''}` : ''}

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:url" content="${escapeHtml(canonical)}">
    <meta name="twitter:title" content="${escapeHtml(title)}">
    <meta name="twitter:description" content="${escapeHtml(description)}">
    <meta name="twitter:image" content="${escapeHtml(ogImage)}">
    <meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}">

    <!-- Favicons -->
    <link rel="icon" type="image/png" href="/logo.png" sizes="48x48">
    <link rel="icon" type="image/png" href="/logo-lg.png" sizes="144x144">
    <link rel="apple-touch-icon" href="/logo.png">

    <!-- Tailwind CSS with Official Brand Colors from Slides -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    colors: {
                        cream: '#f7f5ef',
                        sage: {
                            50: '#f5f7f2',
                            100: '#eaeede',
                            200: '#d5decb',
                            300: '#b8c7a7',
                            400: '#9caf88',
                            500: '#7f9668',
                            600: '#64794f',
                            700: '#4e5f3e',
                            800: '#3c492f',
                            900: '#2d3724'
                        },
                        burnt: {
                            DEFAULT: '#d9541e',
                            hover: '#bf4616',
                            soft: '#fdf0ea'
                        },
                        brand: {
                            50: '#f0f9fb',
                            100: '#d7eff4',
                            200: '#b4e0e8',
                            300: '#84cbd7',
                            400: '#5faebe', // Official Brand Color from PPTX!
                            500: '#4293a3',
                            600: '#357786',
                            700: '#2d606d',
                            800: '#284f5a',
                            900: '#24434c',
                            950: '#0d2229'
                        },
                        surface: {
                            base: '#09181e',
                            header: 'rgba(9, 24, 30, 0.92)',
                            card: '#0f2932',
                            cardHover: '#143642',
                            border: '#1c4452',
                            borderLight: '#2a5b6c'
                        }
                    }
                }
            }
        };
    </script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" crossorigin="anonymous">
    <!-- KaTeX Math Rendering CSS -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" crossorigin="anonymous">
    <style>
        .katex { font-size: 1.08em; color: #1f261c; }
        html.dark .katex { color: #f1f5f9; }
        .katex-display { margin: 0.5em 0; overflow-x: auto; overflow-y: hidden; }
        .katex-display > .katex { text-align: center; white-space: nowrap; color: #1f261c; }
        html.dark .katex-display > .katex { color: #f8fafc; }
    </style>

    <!-- Structured Data (JSON-LD) -->
    <script type="application/ld+json">
${JSON.stringify(baseSchema, null, 2)}
    </script>

    <!-- Google Analytics (GA4) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-RRCLPN2T1D"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-RRCLPN2T1D');
    </script>
</head>
<body class="bg-[#f7f5ef] text-[#283124] dark:bg-[#09181e] dark:text-slate-100 min-h-screen flex flex-col font-sans antialiased transition-colors duration-200 selection:bg-[#d9541e] selection:text-white dark:selection:bg-[#5FAEBE] dark:selection:text-[#09181e]">

    <!-- Fixed Header with Robust, Non-Breaking Responsive Layout -->
    <header class="sticky top-0 z-50 backdrop-blur-md bg-[#f7f5ef]/95 dark:bg-[#09181e]/95 text-[#1f261c] dark:text-white border-b border-[#9caf88]/50 dark:border-[#1c4452] transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16 gap-4">
                
                <!-- Logo & Brand Name -->
                <a href="/" class="flex items-center gap-2.5 group flex-shrink-0">
                    <img src="/logo.png" alt="Carbon ESG Logo" width="40" height="40" class="h-8 w-8 rounded-lg shadow-sm border border-[#9caf88]/60 dark:border-[#5FAEBE]/30 group-hover:border-[#d9541e] dark:group-hover:border-[#5FAEBE] transition-colors">
                    <span class="font-bold text-lg tracking-tight text-[#1f261c] dark:text-white flex items-center gap-2">
                        Carbon ESG
                        <span class="text-[10px] bg-[#9caf88]/25 text-[#37462c] border border-[#9caf88]/60 dark:bg-[#5FAEBE]/20 dark:text-[#5FAEBE] dark:border-[#5FAEBE]/40 px-1.5 py-0.5 rounded font-mono font-medium">On-Device AI</span>
                    </span>
                </a>

                <!-- Desktop Navigation Links (Compact, Single-Line, Never Wrapping) -->
                <nav class="hidden lg:flex items-center gap-1.5 text-xs font-medium">
                    <a href="/" class="${navLinkClass('home')}">Home</a>
                    <a href="/products/carbon-engine" class="${navLinkClass('carbon-engine')}">Carbon Engine</a>
                    <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="${navLinkClass('calculator')}">Calculator <i class="fa-solid fa-arrow-up-right-from-square text-[9px] opacity-70 ml-0.5"></i></a>
                    <a href="/demos" class="${navLinkClass('demos')}">Demos</a>
                    <a href="/blog" class="${navLinkClass('blog')}">Blog &amp; Case Studies</a>
                    <a href="/contact" class="${navLinkClass('contact')}">Schedule</a>
                </nav>

                <!-- Action Buttons & Global Theme Toggle on Desktop -->
                <div class="hidden lg:flex items-center gap-2 flex-shrink-0">
                    <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="hidden xl:inline-flex items-center gap-1.5 px-3 h-8 text-xs font-semibold rounded-lg bg-[#fcfbf7] hover:bg-[#9caf88]/20 dark:bg-white/5 dark:hover:bg-white/10 text-[#2f3b26] dark:text-[#5FAEBE] border border-[#9caf88]/60 dark:border-[#5FAEBE]/30 transition-all whitespace-nowrap">
                        <i class="fa-solid fa-calculator text-[#d9541e] dark:text-[#5FAEBE]"></i> Calculator <i class="fa-solid fa-arrow-up-right-from-square text-[9px] opacity-70 ml-0.5"></i>
                    </a>
                    <a href="/products/carbon-engine#download" class="inline-flex items-center gap-1.5 px-3 h-8 text-xs font-bold rounded-lg bg-[#d9541e] hover:bg-[#bf4616] text-white dark:bg-[#f97316] dark:hover:bg-[#fb923c] dark:text-[#09181e] transition-all shadow-sm shadow-[#d9541e]/20 dark:shadow-[#f97316]/25 whitespace-nowrap">
                        <i class="fa-solid fa-download"></i> Download Desktop App
                    </a>
                    <!-- Global Light / Dark Theme Toggle (Matching Calculator Workspace) -->
                    <button id="theme-toggle-btn" type="button" aria-label="Toggle Theme" onclick="toggleTheme()" class="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[#37462c] dark:text-slate-300 hover:text-[#1f261c] dark:hover:text-white bg-[#9caf88]/20 hover:bg-[#9caf88]/35 dark:bg-white/5 dark:hover:bg-white/10 border border-[#9caf88]/50 dark:border-[#1c4452] transition-colors focus:outline-none focus:ring-2 focus:ring-[#d9541e] dark:focus:ring-[#5FAEBE]" title="Toggle theme">
                        <i id="theme-icon" class="fa-solid fa-sun text-sm text-amber-500"></i>
                    </button>
                </div>

                <!-- Mobile Action & Hamburger Buttons -->
                <div class="lg:hidden flex items-center gap-2">
                    <button id="mobile-theme-btn" type="button" aria-label="Toggle Theme" onclick="toggleTheme()" class="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[#37462c] dark:text-slate-300 hover:text-[#1f261c] dark:hover:text-white bg-[#9caf88]/20 dark:bg-white/5 border border-[#9caf88]/50 dark:border-[#1c4452] transition-colors focus:outline-none" title="Toggle theme">
                        <i id="mobile-theme-icon" class="fa-solid fa-sun text-sm text-amber-500"></i>
                    </button>
                    <button id="mobile-menu-btn" type="button" class="h-8 w-8 inline-flex items-center justify-center text-[#2f3b26] dark:text-slate-300 hover:text-[#1f261c] dark:hover:text-white rounded-lg border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#9caf88]/20 dark:bg-white/5 focus:outline-none focus:ring-2 focus:ring-[#d9541e] dark:focus:ring-[#5FAEBE]" aria-label="Toggle navigation">
                        <i class="fa-solid fa-bars text-base"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile / Tablet Menu Drawer -->
        <div id="mobile-menu" class="hidden lg:hidden px-4 pt-3 pb-5 space-y-2 border-t border-[#9caf88]/45 dark:border-[#1c4452] bg-[#f7f5ef]/98 dark:bg-[#0d2229]/98 shadow-2xl">
            <a href="/" class="block px-3 py-2 rounded-md text-sm ${navLinkClass('home')}">Home</a>
            <a href="/products/carbon-engine" class="block px-3 py-2 rounded-md text-sm ${navLinkClass('carbon-engine')}">Carbon Engine (Desktop)</a>
            <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="block px-3 py-2 rounded-md text-sm ${navLinkClass('calculator')}">Online Calculator Workspace <i class="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-70 ml-1"></i></a>
            <a href="/demos" class="block px-3 py-2 rounded-md text-sm ${navLinkClass('demos')}">Demos &amp; Media Hub</a>
            <a href="/blog" class="block px-3 py-2 rounded-md text-sm ${navLinkClass('blog')}">Blog &amp; Case Studies</a>
            <a href="/contact" class="block px-3 py-2 rounded-md text-sm ${navLinkClass('contact')}">Schedule a Meeting</a>
            
            <div class="pt-3 border-t border-[#9caf88]/45 dark:border-[#1c4452] flex items-center justify-between px-3 text-xs text-[#4a5445] dark:text-slate-400">
                <span>Theme Appearance</span>
                <button type="button" onclick="toggleTheme()" class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#9caf88]/20 dark:bg-white/5 border border-[#9caf88]/50 dark:border-[#1c4452] text-xs font-semibold text-[#1f261c] dark:text-slate-200">
                    <i id="drawer-theme-icon" class="fa-solid fa-sun text-amber-500"></i>
                    <span id="drawer-theme-text">Dark Mode</span>
                </button>
            </div>

            <div class="pt-3 border-t border-[#9caf88]/45 dark:border-[#1c4452] flex flex-col sm:hidden gap-2">
                <a href="/products/carbon-engine#download" class="w-full text-center py-2 text-xs font-bold rounded-lg bg-[#d9541e] text-white dark:bg-[#f97316] dark:text-[#09181e]">
                    <i class="fa-solid fa-download mr-1"></i> Download Desktop App
                </a>
                <a href="/calculator/" target="_blank" rel="noopener noreferrer" class="w-full text-center py-2 text-xs font-semibold rounded-lg bg-[#fcfbf7] dark:bg-white/5 text-[#2f3b26] dark:text-[#5FAEBE] border border-[#9caf88]/60 dark:border-[#5FAEBE]/30">
                    Open Online Calculator <i class="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-70 ml-1"></i>
                </a>
            </div>
        </div>
    </header>

    <!-- Main Content Slot -->
    <main class="flex-1">
        ${content}
    </main>

    <!-- Brand Identity Footer -->
    <footer class="bg-[#efece2] dark:bg-[#061217] border-t border-[#9caf88]/50 dark:border-[#1c4452] pt-16 pb-12 mt-20 transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
                <!-- Company info -->
                <div class="lg:col-span-2 space-y-4">
                    <div class="flex items-center gap-2.5">
                        <img src="/logo.png" alt="Carbon ESG" width="40" height="40" loading="lazy" class="h-8 w-8 rounded-lg border border-[#9caf88]/60 dark:border-[#5FAEBE]/30">
                        <span class="font-bold text-lg text-[#1f261c] dark:text-white">Carbon ESG</span>
                        <span class="text-[10px] bg-[#9caf88]/25 text-[#37462c] border border-[#9caf88]/60 dark:bg-[#5FAEBE]/20 dark:text-[#5FAEBE] dark:border-[#5FAEBE]/40 px-1.5 py-0.5 rounded font-mono font-medium">On-Device AI</span>
                    </div>
                    <p class="text-[#4a5445] dark:text-slate-300 text-sm leading-relaxed max-w-sm">
                        Open-source tools for SEBI BRSR Core and GRI sustainability reporting. Designed so your financial records, supporting evidence, and report drafts stay on your own device.
                    </p>
                    <div class="flex items-center gap-4 pt-2">
                        <a href="https://www.youtube.com/@carbonesg" target="_blank" rel="noopener noreferrer" class="text-[#4a5445] hover:text-[#d9541e] dark:text-slate-400 dark:hover:text-rose-400 transition-colors" aria-label="YouTube Channel @carbonesg" title="YouTube (@carbonesg)">
                            <i class="fa-brands fa-youtube text-xl"></i>
                        </a>
                        <a href="https://github.com/carbonservices" target="_blank" rel="noopener noreferrer" class="text-[#4a5445] hover:text-[#d9541e] dark:text-slate-400 dark:hover:text-[#5FAEBE] transition-colors" aria-label="GitHub" title="GitHub">
                            <i class="fa-brands fa-github text-xl"></i>
                        </a>
                        <a href="https://www.linkedin.com/company/carbonesg" target="_blank" rel="noopener noreferrer" class="text-[#4a5445] hover:text-[#d9541e] dark:text-slate-400 dark:hover:text-[#5FAEBE] transition-colors" aria-label="LinkedIn" title="LinkedIn">
                            <i class="fa-brands fa-linkedin text-xl"></i>
                        </a>
                        <a href="mailto:carbon.esgreports@gmail.com" class="text-[#4a5445] hover:text-[#d9541e] dark:text-slate-400 dark:hover:text-[#5FAEBE] transition-colors" aria-label="Email" title="Email">
                            <i class="fa-solid fa-envelope text-xl"></i>
                        </a>
                    </div>
                    <div class="pt-2 text-xs text-[#646f5e] dark:text-slate-400 font-mono">
                        Support: carbon.esgreports@gmail.com
                    </div>
                </div>

                <!-- Products -->
                <div>
                    <h3 class="text-xs font-semibold text-[#1f261c] dark:text-slate-200 uppercase tracking-wider mb-4">Products</h3>
                    <ul class="space-y-2.5 text-sm text-[#4a5445] dark:text-slate-300">
                        <li><a href="/products/carbon-engine" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">Carbon Engine (Desktop)</a></li>
                        <li><a href="/calculator/" target="_blank" rel="noopener noreferrer" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">BRSR Core Calculator <i class="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-70 ml-1"></i></a></li>
                        <li><a href="/calculator/#gri" target="_blank" rel="noopener noreferrer" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">GRI 1 Readiness Tool <i class="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-70 ml-1"></i></a></li>
                        <li><a href="/demos" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">Product Walkthrough Video</a></li>
                        <li><a href="https://www.youtube.com/@carbonesg" target="_blank" rel="noopener noreferrer" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">YouTube (@carbonesg) <i class="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-70 ml-1"></i></a></li>
                        <li><a href="https://github.com/carbonservices/carbon-engine/releases" target="_blank" rel="noopener noreferrer" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">Releases &amp; Downloads</a></li>
                    </ul>
                </div>

                <!-- Resources & Knowledge Base -->
                <div>
                    <h3 class="text-xs font-semibold text-[#1f261c] dark:text-slate-200 uppercase tracking-wider mb-4">Case Studies &amp; Guides</h3>
                    <ul class="space-y-2.5 text-sm text-[#4a5445] dark:text-slate-300">
                        <li><a href="/blog/tata-steel-brsr-core-reporting-case-study" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">Tata Steel BRSR Case Study</a></li>
                        <li><a href="/blog/hindalco-gri-standards-readiness-case-study" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">Hindalco GRI Case Study</a></li>
                        <li><a href="/blog/sebi-brsr-core-mandate-top-1000-companies" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">SEBI BRSR Core Mandate</a></li>
                        <li><a href="/blog/calculating-scope-1-2-3-ghg-emissions-guide" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">Scope 1, 2, 3 GHG Guide</a></li>
                        <li><a href="/blog/ehv-transmission-losses-india-grid-esg-decarbonization" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">EHV Grid &amp; T&amp;D Losses Guide</a></li>
                        <li><a href="/blog/on-device-ai-vs-cloud-for-confidential-esg-data" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">Private AI vs Cloud Leaks</a></li>
                    </ul>
                </div>

                <!-- Compliance & Company -->
                <div>
                    <h3 class="text-xs font-semibold text-[#1f261c] dark:text-slate-200 uppercase tracking-wider mb-4">Company &amp; Assurance</h3>
                    <ul class="space-y-2.5 text-sm text-[#4a5445] dark:text-slate-300">
                        <li><a href="/contact" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">Schedule a Meeting</a></li>
                        <li><a href="/sitemap" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">HTML Sitemap</a></li>
                        <li><a href="/sitemap.xml" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">XML Sitemap</a></li>
                        <li><a href="https://github.com/carbonservices/carbon-engine/issues" target="_blank" rel="noopener noreferrer" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors">Issue Tracker 🐞</a></li>
                    </ul>
                </div>
            </div>

            <!-- Bottom Disclaimer & Copyright -->
            <div class="mt-12 pt-8 border-t border-[#9caf88]/45 dark:border-[#1c4452] space-y-2 text-xs text-[#646f5e] dark:text-slate-400">
                <div class="flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>&copy; ${new Date().getFullYear()} Carbon Services. Free, open-source sustainability reporting tools.</p>
                    <div class="flex flex-wrap items-center gap-6 flex-shrink-0">
                        <span class="inline-flex items-center gap-1.5 whitespace-nowrap"><i class="fa-solid fa-shield-halved text-[#556b44] dark:text-[#5FAEBE]"></i> Local Data Storage</span>
                        <span class="inline-flex items-center gap-1.5 whitespace-nowrap"><i class="fa-solid fa-laptop-code text-[#556b44] dark:text-[#5FAEBE]"></i> On-Device Desktop Processing</span>
                        <span class="inline-flex items-center gap-1.5 whitespace-nowrap"><i class="fa-solid fa-scale-balanced text-[#d9541e] dark:text-[#f97316]"></i> SEBI BRSR Aligned</span>
                    </div>
                </div>
                <p class="text-[11px] text-[#646f5e] dark:text-slate-500">Independent auditor verification is required for official statutory filings.</p>
            </div>
        </div>
    </footer>

    <!-- Global Theme Toggle & Mobile Menu Script -->
    <script>
        function updateThemeIcons() {
            const isDark = document.documentElement.classList.contains('dark');
            const icon = document.getElementById('theme-icon');
            const mobileIcon = document.getElementById('mobile-theme-icon');
            const drawerIcon = document.getElementById('drawer-theme-icon');
            const drawerText = document.getElementById('drawer-theme-text');
            
            if (icon) {
                icon.className = isDark ? 'fa-solid fa-sun text-sm text-amber-400' : 'fa-solid fa-moon text-sm text-slate-700';
            }
            if (mobileIcon) {
                mobileIcon.className = isDark ? 'fa-solid fa-sun text-sm text-amber-400' : 'fa-solid fa-moon text-sm text-slate-700';
            }
            if (drawerIcon) {
                drawerIcon.className = isDark ? 'fa-solid fa-sun text-xs text-amber-400' : 'fa-solid fa-moon text-xs text-slate-700';
            }
            if (drawerText) {
                drawerText.textContent = isDark ? 'Dark Mode' : 'Light Mode';
            }
        }

        function toggleTheme() {
            const isDark = document.documentElement.classList.contains('dark');
            if (isDark) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
            }
            updateThemeIcons();
            if (typeof renderMermaidDiagrams === 'function') {
                renderMermaidDiagrams();
            }
        }

        // Initialize icons on load
        document.addEventListener('DOMContentLoaded', updateThemeIcons);

        // Mobile drawer toggle
        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');
        if (btn && menu) {
            btn.addEventListener('click', () => {
                menu.classList.toggle('hidden');
            });
        }
    </script>

    <!-- Mermaid Diagram Support -->
    <script src="https://cdn.jsdelivr.net/npm/mermaid@10.9.3/dist/mermaid.min.js"></script>
    <script>
        async function renderMermaidDiagrams() {
            const mermaidElements = document.querySelectorAll('.mermaid');
            if (mermaidElements.length === 0 || typeof mermaid === 'undefined') return;
            try {
                const isDark = document.documentElement.classList.contains('dark');
                mermaid.initialize({
                    startOnLoad: false,
                    theme: isDark ? 'dark' : 'default',
                    themeVariables: {
                        darkMode: isDark,
                        background: isDark ? '#0d2229' : '#f8fafc',
                        primaryColor: '#5faebe',
                        primaryTextColor: isDark ? '#f8fafc' : '#0f172a',
                        lineColor: isDark ? '#5faebe' : '#2d606d',
                        fontFamily: 'ui-sans-serif, system-ui, sans-serif'
                    }
                });
                mermaidElements.forEach(el => {
                    if (el.dataset.mermaidCode) {
                        el.removeAttribute('data-processed');
                        el.textContent = el.dataset.mermaidCode;
                    }
                });
                await mermaid.run({ nodes: mermaidElements });
            } catch (err) {
                console.warn('Mermaid rendering skipped:', err);
            }
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', renderMermaidDiagrams);
        } else {
            renderMermaidDiagrams();
        }
    </script>
</body>
</html>`;
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

module.exports = {
    renderLayout,
    escapeHtml
};
