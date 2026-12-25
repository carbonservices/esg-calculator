(function () {
    'use strict';

    function updateGoogleFavoritesTheme() {
        const isDark = document.documentElement.classList.contains('dark');
        document.querySelectorAll('[google-favorites-btn]').forEach((el) => {
            el.setAttribute('data-theme', isDark ? 'dark' : 'light');
        });
    }

    // Zero-network heuristic for UI toggle state (Google Consent Mode v2 region codes enforce IP-level blocking)
    function isLikelyEuUkVisitor() {
        try {
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
            return /^Europe\//.test(tz) ||
                /^Atlantic\/(?:Azores|Canary|Faroe|Madeira|Reykjavik)$/.test(tz);
        } catch {
            return false;
        }
    }

    const requiresAnalyticsOptIn = isLikelyEuUkVisitor();

    function applyAnalyticsControlUI() {
        const analyticsBox = document.getElementById('cookie-pref-analytics');
        const analyticsRow = document.getElementById('cookie-pref-analytics-row');
        const analyticsDesc = document.getElementById('cookie-pref-analytics-desc');
        const bannerCopy = document.getElementById('cookie-banner-copy');
        const current = window.__carbonEsgConsent;

        if (!requiresAnalyticsOptIn) {
            if (analyticsBox) {
                analyticsBox.checked = true;
                analyticsBox.disabled = true;
            }
            return;
        }

        if (bannerCopy) {
            bannerCopy.textContent = 'Essential storage keeps the site working. Optional analytics and marketing cookies load only with your consent.';
        }
        if (analyticsDesc) {
            analyticsDesc.textContent = 'Optional cookies to measure page views and readership.';
        }
        if (analyticsRow) analyticsRow.classList.add('cursor-pointer');
        if (analyticsBox) {
            analyticsBox.disabled = false;
            analyticsBox.checked = Boolean(current && current.analytics === true);
            analyticsBox.classList.add('cursor-pointer');
        }
    }

    function setCookieConsent(prefs) {
        const analyticsEnabled = requiresAnalyticsOptIn
            ? Boolean(prefs && prefs.analytics)
            : true;
        const normalized = {
            v: 2,
            analytics: analyticsEnabled,
            marketing: Boolean(prefs && prefs.marketing)
        };
        try {
            localStorage.setItem('carbon_esg_cookie_consent', JSON.stringify(normalized));
        } catch {
            // Ignore storage errors in restricted browsing modes
        }
        window.__carbonEsgConsent = normalized;
        if (typeof window.gtag === 'function') {
            window.gtag('consent', 'update', {
                analytics_storage: normalized.analytics ? 'granted' : 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied'
            });
        }
        if (normalized.marketing && typeof window.__loadCarbonEsgMetaPixel === 'function') {
            window.__loadCarbonEsgMetaPixel();
        }
        const bar = document.getElementById('cookie-consent-bar');
        if (bar) bar.classList.add('hidden');
        const dialog = document.getElementById('cookie-prefs-dialog');
        if (dialog && dialog.open) dialog.close();
    }

    function openCookieNotice() {
        const dialog = document.getElementById('cookie-prefs-dialog');
        const marketingBox = document.getElementById('cookie-pref-marketing');
        const current = window.__carbonEsgConsent;
        applyAnalyticsControlUI();
        if (marketingBox) marketingBox.checked = Boolean(current && current.marketing);
        if (dialog && typeof dialog.showModal === 'function') {
            if (!dialog.open) dialog.showModal();
            return;
        }
        const bar = document.getElementById('cookie-consent-bar');
        if (bar) bar.classList.remove('hidden');
    }

    function initCookieNotice() {
        const bar = document.getElementById('cookie-consent-bar');
        const dialog = document.getElementById('cookie-prefs-dialog');
        const analyticsBox = document.getElementById('cookie-pref-analytics');
        const marketingBox = document.getElementById('cookie-pref-marketing');

        applyAnalyticsControlUI();

        const acceptAll = () => setCookieConsent({ analytics: true, marketing: true });
        const rejectOptional = () => setCookieConsent({ analytics: false, marketing: false });
        const savePrefs = () => setCookieConsent({
            analytics: requiresAnalyticsOptIn ? Boolean(analyticsBox && analyticsBox.checked) : true,
            marketing: Boolean(marketingBox && marketingBox.checked)
        });

        const bind = (id, fn) => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('click', fn);
        };

        bind('cookie-manage-btn', openCookieNotice);
        bind('cookie-decline-btn', rejectOptional);
        bind('cookie-accept-btn', acceptAll);
        bind('cookie-prefs-close-btn', () => { if (dialog && dialog.open) dialog.close(); });
        bind('cookie-prefs-reject-btn', rejectOptional);
        bind('cookie-prefs-save-btn', savePrefs);
        bind('cookie-prefs-accept-btn', acceptAll);

        // Light-dismiss fallback for browsers without <dialog closedby> support (e.g., Safari)
        if (dialog && typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
            dialog.addEventListener('click', (event) => {
                if (event.target !== dialog) return;
                const rect = dialog.getBoundingClientRect();
                const inside = (
                    rect.top <= event.clientY &&
                    event.clientY <= rect.top + rect.height &&
                    rect.left <= event.clientX &&
                    event.clientX <= rect.left + rect.width
                );
                if (!inside) dialog.close();
            });
        }

        if (bar && !window.__carbonEsgConsent) {
            bar.classList.remove('hidden');
        }
    }

    function updateThemeIcons() {
        const isDark = document.documentElement.classList.contains('dark');
        const icon = document.getElementById('theme-icon');
        const mobileIcon = document.getElementById('mobile-theme-icon');
        const drawerIcon = document.getElementById('drawer-theme-icon');
        const drawerText = document.getElementById('drawer-theme-text');

        const baseIconClass = isDark ? 'fa-solid fa-sun text-amber-400' : 'fa-solid fa-moon text-slate-700';
        if (icon) icon.className = `${baseIconClass} text-sm`;
        if (mobileIcon) mobileIcon.className = `${baseIconClass} text-sm`;
        if (drawerIcon) drawerIcon.className = `${baseIconClass} text-xs`;
        if (drawerText) drawerText.textContent = isDark ? 'Dark Mode' : 'Light Mode';
    }

    async function renderMermaidDiagrams() {
        const mermaidElements = document.querySelectorAll('.mermaid');
        if (mermaidElements.length === 0 || typeof window.mermaid === 'undefined') return;
        try {
            const isDark = document.documentElement.classList.contains('dark');
            window.mermaid.initialize({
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
            mermaidElements.forEach((el) => {
                if (el.dataset.mermaidCode) {
                    el.removeAttribute('data-processed');
                    el.textContent = el.dataset.mermaidCode;
                }
            });
            await window.mermaid.run({ nodes: mermaidElements });
        } catch (err) {
            console.warn('Mermaid rendering skipped:', err);
        }
    }

    function toggleTheme() {
        const isDark = document.documentElement.classList.contains('dark');
        document.documentElement.classList.toggle('dark', !isDark);
        try {
            localStorage.setItem('theme', isDark ? 'light' : 'dark');
        } catch {
            // Ignore storage errors
        }
        updateThemeIcons();
        updateGoogleFavoritesTheme();
        renderMermaidDiagrams();
    }

    function initMobileDrawer() {
        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');
        if (btn && menu) {
            btn.addEventListener('click', () => {
                menu.classList.toggle('hidden');
            });
        }
    }

    function boot() {
        updateGoogleFavoritesTheme();
        updateThemeIcons();
        initCookieNotice();
        initMobileDrawer();
        renderMermaidDiagrams();
    }

    window.toggleTheme = toggleTheme;
    window.openCookieNotice = openCookieNotice;
    window.setCookieConsent = setCookieConsent;
    window.renderMermaidDiagrams = renderMermaidDiagrams;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
