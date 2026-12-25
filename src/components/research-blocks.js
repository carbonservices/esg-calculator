const { GOOGLE_FAVORITES_FALLBACK_URL } = require('../lib/site-constants');

function renderGoogleFavoritesWidget(linkText = 'Add Carbon ESG Research as a preferred source on Google') {
    return `<div class="flex flex-wrap items-center gap-3 pt-1">
    <div google-favorites-btn data-label="source" data-lang="en"></div>
    <a href="${GOOGLE_FAVORITES_FALLBACK_URL}" target="_blank" rel="noopener noreferrer" class="text-xs text-[#4e5f3e] dark:text-[#7bc0cd] underline underline-offset-4 hover:text-[#c2491a] dark:hover:text-[#f2914b]">
        ${linkText}
    </a>
</div>`;
}

function renderResearchDisclaimer({ compact = false } = {}) {
    const borderPad = compact ? 'pl-4' : 'pl-5 max-w-4xl';
    return `<div class="border-l-2 border-[#9caf88] dark:border-[#5FAEBE]/60 ${borderPad} space-y-2 text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">
    <h2 class="text-xs font-semibold uppercase tracking-wide text-[#283124] dark:text-slate-200">Research Disclaimer</h2>
    <p>
        Publications under Carbon ESG Research are provided for informational and educational purposes, drawing from publicly available primary documents, government releases, regulatory filings, and cited third-party research as of each article's stated publication date. Subsequent policy revisions, disclosures, or market updates may alter cited figures.
    </p>
    <p>
        Nothing published here constitutes legal, financial, investment, tax, or statutory audit advice. Official sustainability filings (including SEBI BRSR Core disclosures) require independent verification by an accredited assurance provider. References to any company, government body, or institution do not imply endorsement or affiliation. Report factual corrections to <a href="mailto:carbon.esgreports@gmail.com" class="underline underline-offset-2 text-[#37462c] dark:text-[#7bc0cd] hover:text-[#c2491a]">carbon.esgreports@gmail.com</a>.
    </p>
</div>`;
}

module.exports = {
    renderGoogleFavoritesWidget,
    renderResearchDisclaimer
};
