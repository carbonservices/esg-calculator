function renderCookieBanner({ hasMetaPixel = false } = {}) {
    const toolsText = hasMetaPixel ? 'Google Analytics and Meta Pixel' : 'Google Analytics';
    return `<!-- Compact Non-Blocking Cookie & Analytics Notice (3 Standard Options) -->
    <aside id="cookie-consent-bar" role="region" aria-label="Cookie and analytics preferences" class="hidden fixed bottom-0 inset-x-0 z-50 border-t border-[#9caf88]/70 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0d2229] shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <p class="text-xs text-[#384233] dark:text-slate-200 leading-relaxed max-w-2xl">
                We store your theme and reporting files locally in your browser. With your consent, we use ${toolsText} to understand readership and improve Carbon ESG Research. No personal files are uploaded.
            </p>
            <div class="flex flex-wrap items-center gap-2 flex-shrink-0">
                <button type="button" id="cookie-manage-btn" class="px-3.5 py-1.5 rounded-lg text-xs font-medium text-[#37462c] dark:text-[#7bc0cd] underline underline-offset-4 hover:text-[#c2491a] dark:hover:text-[#f2914b] transition-colors">
                    Manage preferences
                </button>
                <button type="button" id="cookie-decline-btn" class="px-3.5 py-1.5 rounded-lg text-xs font-medium border border-[#9caf88]/70 dark:border-[#2a5b6c] bg-[#f7f5ef] hover:bg-[#efece2] dark:bg-[#09181e] dark:hover:bg-[#143642] text-[#283124] dark:text-slate-200 transition-colors">
                    Reject all
                </button>
                <button type="button" id="cookie-accept-btn" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#c2491a] hover:bg-[#a63d14] text-white dark:bg-[#e8792c] dark:hover:bg-[#f2914b] dark:text-[#09181e] transition-colors">
                    Accept all
                </button>
            </div>
        </div>
    </aside>`;
}

function renderCookiePrefsDialog({ hasMetaPixel = false } = {}) {
    const marketingToggle = hasMetaPixel ? `
                <label for="cookie-pref-marketing" class="flex items-start justify-between gap-4 p-3.5 rounded-lg border border-[#9caf88]/35 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#09181e] cursor-pointer">
                    <div class="space-y-1">
                        <span class="block text-sm font-medium text-[#1e271c] dark:text-white">Marketing &amp; social measurement</span>
                        <span class="block text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">Meta Pixel to evaluate readership referrals from Meta platforms. Loaded only when enabled here.</span>
                    </div>
                    <input type="checkbox" id="cookie-pref-marketing" class="mt-1 h-4 w-4 accent-[#c2491a] dark:accent-[#5FAEBE] flex-shrink-0 cursor-pointer">
                </label>` : '';

    return `<!-- Granular Cookie Preferences Dialog -->
    <dialog id="cookie-prefs-dialog" closedby="any" aria-labelledby="cookie-prefs-title" class="rounded-xl border border-[#9caf88]/70 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0d2229] text-[#283124] dark:text-slate-100 shadow-2xl">
        <div class="p-6 space-y-5">
            <div class="flex items-start justify-between gap-4 border-b border-[#9caf88]/35 dark:border-[#1c4452] pb-3.5">
                <div class="space-y-1">
                    <h2 id="cookie-prefs-title" class="editorial-serif text-lg text-[#1e271c] dark:text-[#f4f3ee]">Cookie preferences</h2>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300">Choose which optional measurement tools may run in your browser.</p>
                </div>
                <button type="button" id="cookie-prefs-close-btn" aria-label="Close cookie preferences" class="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[#9caf88]/50 dark:border-[#1c4452] text-[#4a5445] dark:text-slate-300 hover:bg-[#efece2] dark:hover:bg-[#143642] transition-colors flex-shrink-0">
                    <i class="fa-solid fa-xmark text-sm" aria-hidden="true"></i>
                </button>
            </div>

            <div class="space-y-4">
                <label class="flex items-start justify-between gap-4 p-3.5 rounded-lg border border-[#9caf88]/35 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#09181e]">
                    <div class="space-y-1">
                        <span class="block text-sm font-medium text-[#1e271c] dark:text-white">Essential &amp; local storage</span>
                        <span class="block text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">Saves your light/dark theme, cookie choice, and local BRSR/GRI workspace data on this device. Always active.</span>
                    </div>
                    <input type="checkbox" checked disabled class="mt-1 h-4 w-4 accent-[#556b44] dark:accent-[#5FAEBE] flex-shrink-0" aria-label="Essential storage always enabled">
                </label>

                <label for="cookie-pref-analytics" class="flex items-start justify-between gap-4 p-3.5 rounded-lg border border-[#9caf88]/35 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#09181e] cursor-pointer">
                    <div class="space-y-1">
                        <span class="block text-sm font-medium text-[#1e271c] dark:text-white">Analytics</span>
                        <span class="block text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">Google Analytics (G-RRCLPN2T1D) to measure page visits and understand which articles and tools help readers most.</span>
                    </div>
                    <input type="checkbox" id="cookie-pref-analytics" class="mt-1 h-4 w-4 accent-[#c2491a] dark:accent-[#5FAEBE] flex-shrink-0 cursor-pointer">
                </label>
${marketingToggle}
            </div>

            <div class="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#9caf88]/35 dark:border-[#1c4452]">
                <button type="button" id="cookie-prefs-reject-btn" class="px-3.5 py-2 rounded-lg text-xs font-medium border border-[#9caf88]/70 dark:border-[#2a5b6c] bg-[#f7f5ef] hover:bg-[#efece2] dark:bg-[#09181e] dark:hover:bg-[#143642] text-[#283124] dark:text-slate-200 transition-colors">
                    Reject all
                </button>
                <button type="button" id="cookie-prefs-save-btn" class="px-3.5 py-2 rounded-lg text-xs font-medium border border-[#7f9668]/80 dark:border-[#5FAEBE]/60 bg-[#eaeede] hover:bg-[#d5decb] dark:bg-[#143642] dark:hover:bg-[#1c4452] text-[#1e271c] dark:text-slate-100 transition-colors">
                    Save preferences
                </button>
                <button type="button" id="cookie-prefs-accept-btn" class="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#c2491a] hover:bg-[#a63d14] text-white dark:bg-[#e8792c] dark:hover:bg-[#f2914b] dark:text-[#09181e] transition-colors">
                    Accept all
                </button>
            </div>
        </div>
    </dialog>`;
}

module.exports = {
    renderCookieBanner,
    renderCookiePrefsDialog
};
