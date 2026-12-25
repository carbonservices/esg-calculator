const { SITE_URL } = require('../../src/lib/site-constants');

const OLD_LEFT_NAV = `<div class="flex items-center h-full flex-1 overflow-hidden">
            <!-- Mobile Hamburger Menu -->
            <button aria-label="Open Menu" onclick="toggleSidebar()" class="md:hidden focus:outline-none p-2 ml-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded transition">
                <i class="fa-solid fa-bars text-lg"></i>
            </button>
            
            <!-- Carbon ESG Brand -->
            <div class="flex items-center font-bold text-sm pl-2 md:pl-4 pr-1 whitespace-nowrap h-full flex-shrink-0 cursor-pointer" onclick="window.scrollTo(0,0)">
                <img src="logo.png" alt="Logo" class="h-5 w-5 md:h-6 md:w-6 mr-2 rounded-full border border-slate-300 dark:border-slate-700"> 
                <span class="hidden sm:inline">Carbon ESG</span> <span class="ml-2 md:ml-4 text-slate-400 dark:text-slate-600 font-light">|</span>
            </div>
            
            <!-- Dynamic Project Tabs -->
            <div id="project-tabs-list" class="flex flex-nowrap h-full overflow-x-auto hide-scrollbar flex-1 ml-1 md:ml-0">
                <!-- Tabs injected by JS -->
            </div>

            <!-- New Workspace Button -->
            <button onclick="createNewProjectAndScroll()" class="ml-2 mr-2 px-3 h-8 flex items-center justify-center text-xs sm:text-sm font-bold bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 dark:hover:text-white rounded border border-slate-300 dark:border-slate-700 transition flex-shrink-0 focus:outline-none">
                <i class="fa-solid fa-plus mr-1 sm:mr-2"></i> <span class="hidden sm:inline">New Workspace</span><span class="sm:hidden">New</span>
            </button>
        </div>`;

const NEW_LEFT_NAV = `<div class="flex items-center h-full flex-1 overflow-hidden min-w-0">
            <!-- Mobile Hamburger Menu -->
            <button aria-label="Open Menu" onclick="toggleSidebar()" class="md:hidden focus:outline-none p-2 ml-1 text-[#283124] dark:text-slate-300 hover:bg-[#9caf88]/20 dark:hover:bg-slate-800 rounded transition flex-shrink-0">
                <i class="fa-solid fa-bars text-base"></i>
            </button>
            
            <!-- Carbon ESG Brand / Link to Portal -->
            <a href="/" class="flex items-center font-bold text-sm pl-2 md:pl-3 pr-2 whitespace-nowrap h-full flex-shrink-0 text-[#1f261c] dark:text-white hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors group" title="Return to Portal Home">
                <img src="/logo.png" alt="Carbon ESG" width="40" height="40" class="h-6 w-6 mr-1.5 sm:mr-2 rounded-lg border border-[#9caf88]/60 dark:border-[#5FAEBE]/30 group-hover:border-[#d9541e] dark:group-hover:border-[#5FAEBE] shadow-sm"> 
                <span class="font-bold tracking-tight">Carbon ESG</span>
                <span class="ml-1.5 text-[10px] text-[#37462c] bg-[#9caf88]/25 border border-[#9caf88]/60 dark:text-[#5FAEBE] dark:bg-[#5FAEBE]/15 dark:border-[#5FAEBE]/30 px-1.5 py-0.5 rounded font-mono font-medium hidden sm:inline">Calculator</span>
            </a>
            <span class="text-[#9caf88]/60 dark:text-[#1c4452] font-light hidden sm:inline mr-1 flex-shrink-0">|</span>
            
            <!-- Dynamic Project Tabs -->
            <div id="project-tabs-list" class="flex flex-nowrap h-full overflow-x-auto hide-scrollbar flex-1 min-w-0 ml-0.5">
                <!-- Tabs injected by JS -->
            </div>

            <!-- New Workspace Button -->
            <button onclick="createNewProjectAndScroll()" class="ml-1.5 mr-2 px-2.5 sm:px-3 h-8 flex items-center justify-center text-xs font-semibold bg-[#fcfbf7] hover:bg-[#9caf88]/20 text-[#283124] dark:bg-[#0f2932] dark:hover:bg-[#143642] dark:text-slate-200 rounded-lg border border-[#9caf88]/60 dark:border-[#1c4452] transition flex-shrink-0 focus:outline-none shadow-sm" title="Create New Workspace">
                <i class="fa-solid fa-plus sm:mr-1 text-xs text-[#d9541e] dark:text-[#5FAEBE]"></i> <span class="hidden sm:inline">New Workspace</span><span class="sm:hidden text-[10px]">New</span>
            </button>
        </div>`;

const OLD_RIGHT_NAV = `<div id="nav-actions" class="flex items-center gap-4 sm:gap-5 px-3 sm:px-4 border-l border-transparent transition-colors duration-300 h-full flex-shrink-0 text-slate-500 dark:text-slate-400">
            <button aria-label="Toggle Theme" onclick="toggleTheme()" class="hover:text-slate-900 dark:hover:text-white transition focus:outline-none" title="Toggle Theme"><i id="theme-icon" class="fa-solid fa-sun"></i></button>
            <a href="https://github.com/carbonservices" target="_blank" class="hover:text-slate-900 dark:hover:text-white transition" title="GitHub"><i class="fa-brands fa-github"></i></a>
            <a href="https://www.instagram.com/carbonservices" target="_blank" class="hidden sm:block hover:text-slate-900 dark:hover:text-white transition" title="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="mailto:carbon.esgreports@gmail.com" class="hidden sm:block hover:text-slate-900 dark:hover:text-white transition" title="Report Issue"><i class="fa-solid fa-envelope text-base"></i></a>
        </div>`;

const NEW_RIGHT_NAV = `<div id="nav-actions" class="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 border-l border-[#9caf88]/45 dark:border-[#1c4452] transition-colors duration-300 h-full flex-shrink-0 text-[#4a5445] dark:text-slate-300">
            <a href="/" class="hidden xl:inline-flex items-center gap-1 text-xs font-semibold hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors px-2 py-1 rounded hover:bg-[#9caf88]/20 dark:hover:bg-white/5" title="Return to Portal Home"><i class="fa-solid fa-house text-xs text-[#d9541e] dark:text-[#5FAEBE]"></i> Portal</a>
            <a href="/products/carbon-engine" class="hidden 2xl:inline-flex items-center gap-1 text-xs font-semibold hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors px-2 py-1 rounded hover:bg-[#9caf88]/20 dark:hover:bg-white/5" title="Carbon Engine (On-Device AI)"><i class="fa-solid fa-cube text-xs text-[#4e5f3e] dark:text-[#5FAEBE]"></i> Engine</a>
            <a href="/blog" class="hidden 2xl:inline-flex items-center gap-1 text-xs font-semibold hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition-colors px-2 py-1 rounded hover:bg-[#9caf88]/20 dark:hover:bg-white/5" title="Carbon ESG Research"><i class="fa-solid fa-book text-xs text-[#d9541e] dark:text-emerald-400"></i> Research</a>
            <button aria-label="Toggle Theme" onclick="toggleTheme()" class="hover:text-[#1f261c] dark:hover:text-white transition focus:outline-none p-1.5 rounded hover:bg-[#9caf88]/20 dark:hover:bg-white/5" title="Toggle Theme"><i id="theme-icon" class="fa-solid fa-sun text-sm"></i></button>
            <a href="https://github.com/carbonservices" target="_blank" rel="noopener noreferrer" class="hover:text-[#1f261c] dark:hover:text-white transition p-1.5 rounded hover:bg-[#9caf88]/20 dark:hover:bg-white/5 hidden sm:inline-block" title="GitHub"><i class="fa-brands fa-github text-sm"></i></a>
            <a href="/contact" class="hover:text-[#d9541e] dark:hover:text-[#5FAEBE] transition p-1.5 rounded hover:bg-[#9caf88]/20 dark:hover:bg-white/5" title="Schedule a Meeting"><i class="fa-solid fa-calendar-check text-sm"></i></a>
        </div>`;

const OLD_SCROLL_HANDLER = `window.addEventListener('scroll', () => {
            const nav = document.getElementById('top-navbar');
            const actions = document.getElementById('nav-actions');
            if (window.scrollY > 20) {
                nav.classList.remove('bg-transparent', 'border-transparent', 'text-slate-900', 'dark:text-white');
                nav.classList.add('bg-white', 'dark:bg-slate-950', 'border-slate-200', 'dark:border-slate-800', 'shadow-md', 'text-slate-900', 'dark:text-white');
                
                actions.classList.remove('border-transparent');
                actions.classList.add('border-slate-200', 'dark:border-slate-800');
            } else {
                nav.classList.add('bg-transparent', 'border-transparent', 'text-slate-900', 'dark:text-white');
                nav.classList.remove('bg-white', 'dark:bg-slate-950', 'border-slate-200', 'dark:border-slate-800', 'shadow-md');
                
                actions.classList.add('border-transparent');
                actions.classList.remove('border-slate-200', 'dark:border-slate-800');
            }
        });`;

const NEW_SCROLL_HANDLER = `window.addEventListener('scroll', () => {
            const nav = document.getElementById('top-navbar');
            if (window.scrollY > 20) {
                nav.classList.add('shadow-md');
            } else {
                nav.classList.remove('shadow-md');
            }
        });`;

function transformCalculatorHtml(rawHtml) {
    return rawHtml
        .replace(/\r\n/g, '\n')
        .replaceAll('https://carbonservices.github.io/esg-calculator/logo-lg.png', `${SITE_URL}/logo-lg.png`)
        .replaceAll('https://carbonservices.github.io/esg-calculator/', `${SITE_URL}/calculator/`)
        .replace('<meta name="author" content="Carbon ESG">', '<meta name="author" content="Carbon Services">')
        .replace(
            '<div id="top-navbar" class="fixed top-0 left-0 w-full flex items-center h-12 z-[60] justify-between transition-all duration-300 bg-transparent border-b border-transparent text-slate-900 dark:text-white">',
            '<div id="top-navbar" class="fixed top-0 left-0 w-full flex items-center h-12 z-[60] justify-between transition-all duration-300 bg-[#f7f5ef]/95 dark:bg-[#09181e]/95 backdrop-blur-md border-b border-[#9caf88]/50 dark:border-[#1c4452] shadow-sm text-[#1f261c] dark:text-white">'
        )
        .replace(OLD_LEFT_NAV, NEW_LEFT_NAV)
        .replace(OLD_RIGHT_NAV, NEW_RIGHT_NAV)
        .replace(OLD_SCROLL_HANDLER, NEW_SCROLL_HANDLER);
}

module.exports = { transformCalculatorHtml };
