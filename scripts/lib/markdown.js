const katex = require('katex');
const { escapeHtml } = require('../../src/lib/site-constants');

function applyEmphasis(text) {
    return text
        .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-[#283124] dark:text-slate-100">$1</strong>')
        .replace(/__(.+?)__/g, '<strong class="font-semibold text-[#283124] dark:text-slate-100">$1</strong>')
        .replace(/\*([^\*\n]+?)\*/g, '<em class="italic text-[#4a5445] dark:text-slate-200">$1</em>')
        .replace(/_([^_\n]+?)_/g, '<em class="italic text-[#4a5445] dark:text-slate-200">$1</em>');
}

function formatInline(str) {
    // Tokenize links before bold/italic so Tailwind bracket classes and URL underscores never collide
    const linkTokens = [];
    let res = str.replace(/\[([^\]]+)\]\(((?:[^()\s]|\([^()]*\))+)\)/g, (match, text, url) => {
        const token = `@@LINKTOKEN${linkTokens.length}@@`;
        linkTokens.push({ text, url });
        return token;
    });

    res = applyEmphasis(res);

    return res.replace(/@@LINKTOKEN(\d+)@@/g, (match, idx) => {
        const { text, url } = linkTokens[Number(idx)];
        const isExternal = url.startsWith('http://') || url.startsWith('https://');
        const isCalc = url.includes('/calculator');
        const targetAttr = (isExternal || isCalc) ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${url}"${targetAttr} class="text-[#d9541e] dark:text-[#5FAEBE] hover:underline underline-offset-2">${applyEmphasis(text)}</a>`;
    });
}

function parseMarkdown(md) {
    let html = (md || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    const blockTokens = [];

    html = html.replace(/(^#{1,6}\s+[^\n]+)\n([^\n#\s])/gm, '$1\n\n$2');
    html = html.replace(/(^>[^\n]+)\n([^\n>\s])/gm, '$1\n\n$2');

    // Mermaid blocks
    html = html.replace(/```mermaid\s*\n([\s\S]*?)```/g, (match, code) => {
        const id = `<!--MERMAID-TOKEN-${blockTokens.length}-->`;
        const cleanCode = code.trim();
        blockTokens.push({
            id,
            html: `<pre class="mermaid flex justify-center my-6 p-4 rounded-xl bg-[#fcfbf7] border border-[#9caf88]/50 overflow-x-auto text-[#1f261c] dark:bg-[#0d2229] dark:border-[#1c4452] dark:text-slate-100 shadow-inner" data-mermaid-code="${escapeHtml(cleanCode)}">${escapeHtml(cleanCode)}</pre>`
        });
        return id;
    });

    // Code blocks
    html = html.replace(/```([a-z0-9_-]*)\n([\s\S]*?)```/g, (match, lang, code) => {
        const id = `<!--CODE-TOKEN-${blockTokens.length}-->`;
        blockTokens.push({
            id,
            html: `<pre class="overflow-x-auto p-4 rounded-xl bg-[#09181e] border border-[#1c4452] text-xs font-mono text-[#B4E0E8]"><code>${escapeHtml(code.trim())}</code></pre>`
        });
        return id;
    });

    // Display math $$...$$
    html = html.replace(/\$\$([\s\S]*?)\$\$/g, (match, formula) => {
        const id = `<!--MATH-TOKEN-${blockTokens.length}-->`;
        let renderedHtml;
        try {
            const rendered = katex.renderToString(formula.trim(), {
                displayMode: true,
                throwOnError: false,
                strict: false
            });
            renderedHtml = `<div class="my-6 p-4 rounded-xl bg-[#efece2] border border-[#9caf88]/50 text-center overflow-x-auto text-[#1f261c] dark:bg-[#0d2229] dark:border-[#1c4452] dark:text-slate-100 shadow-inner">${rendered}</div>`;
        } catch {
            renderedHtml = `<div class="my-6 p-4 rounded-xl bg-[#efece2] border border-[#9caf88]/50 text-center overflow-x-auto text-[#1f261c] dark:bg-[#0d2229] dark:border-[#1c4452] dark:text-slate-100">$$${escapeHtml(formula.trim())}$$</div>`;
        }
        blockTokens.push({ id, html: renderedHtml });
        return id;
    });

    // Inline math $...$
    html = html.replace(/\$([^\$\n]+)\$/g, (match, formula) => {
        const id = `<!--MATH-INLINE-TOKEN-${blockTokens.length}-->`;
        let renderedHtml;
        try {
            renderedHtml = katex.renderToString(formula.trim(), {
                displayMode: false,
                throwOnError: false,
                strict: false
            });
        } catch {
            renderedHtml = `<span class="inline-math text-[#d9541e] dark:text-[#5FAEBE]">${escapeHtml(formula)}</span>`;
        }
        blockTokens.push({ id, html: renderedHtml });
        return id;
    });

    // Inline images ![alt](url)
    html = html.replace(/!\[([^\]]*)\]\(((?:[^()\s]|\([^()]*\))+)\)/g, (match, alt, url) => {
        const cleanAlt = escapeHtml(alt.trim());
        const caption = cleanAlt ? `<figcaption class="mt-2.5 text-center text-xs text-[#646f5e] dark:text-slate-400 leading-relaxed">${cleanAlt}</figcaption>` : '';
        return `<figure class="my-8 rounded-2xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0d2229] p-3 sm:p-4 shadow-sm overflow-hidden"><img src="${escapeHtml(url)}" alt="${cleanAlt}" loading="lazy" class="w-full h-auto rounded-xl block" />${caption}</figure>`;
    });

    // Inline code `...`
    html = html.replace(/`([^`\n]+)`/g, (match, code) => (
        `<code class="text-[#283124] dark:text-[#B4E0E8] font-mono bg-[#9caf88]/20 dark:bg-[#09181e] px-1.5 py-0.5 rounded text-xs border border-[#9caf88]/45 dark:border-[#1c4452]">${escapeHtml(code)}</code>`
    ));

    // Tables
    html = html.replace(/((?:\|[^\n]+\|\r?\n)+)/g, (match) => {
        const rows = match.trim().split(/\r?\n/);
        if (rows.length < 2) return match;

        let tableHtml = '<div class="overflow-x-auto my-6 rounded-xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932]/70 shadow-sm"><table class="w-full text-left text-xs border-collapse">';
        rows.forEach((row, idx) => {
            if (idx === 1 && /^[\|\s\-:]+$/.test(row)) return;
            const cells = row.split('|').slice(1, -1).map((c) => c.trim());
            if (idx === 0) {
                tableHtml += '<thead><tr class="border-b border-[#9caf88]/45 dark:border-[#1c4452] bg-[#efece2] dark:bg-[#09181e] text-[#1f261c] dark:text-white">';
                cells.forEach((c) => { tableHtml += `<th class="p-3 font-bold">${formatInline(c)}</th>`; });
                tableHtml += '</tr></thead><tbody>';
            } else {
                tableHtml += '<tr class="border-b border-[#9caf88]/30 dark:border-[#1c4452]/60 hover:bg-[#9caf88]/10 dark:hover:bg-[#143642]/30">';
                cells.forEach((c) => { tableHtml += `<td class="p-3 text-[#4a5445] dark:text-slate-300">${formatInline(c)}</td>`; });
                tableHtml += '</tr>';
            }
        });
        return `${tableHtml}</tbody></table></div>`;
    });

    // Block elements
    html = html.replace(/^### (.*$)/gim, (m, c) => `<h3 class="text-xl font-bold text-[#1f261c] dark:text-white mt-8 mb-3">${formatInline(c.trim())}</h3>`);
    html = html.replace(/^## (.*$)/gim, (m, c) => `<h2 class="text-2xl font-bold text-[#1f261c] dark:text-white mt-10 mb-4 pb-2 border-b border-[#9caf88]/45 dark:border-[#1c4452]">${formatInline(c.trim())}</h2>`);
    html = html.replace(/^# (.*$)/gim, (m, c) => `<h1 class="text-3xl font-extrabold text-[#1f261c] dark:text-white mt-6 mb-4">${formatInline(c.trim())}</h1>`);
    html = html.replace(/^> (.*$)/gim, (m, c) => `<blockquote class="border-l-4 border-[#d9541e] dark:border-[#5FAEBE] pl-4 py-2 my-4 text-[#4a5445] dark:text-slate-300 italic bg-[#9caf88]/15 dark:bg-[#0f2932]/60 rounded-r-lg">${formatInline(c.trim())}</blockquote>`);
    html = html.replace(/^---$/gim, '<hr class="my-8 border-[#9caf88]/45 dark:border-[#1c4452]">');
    html = html.replace(/^[\*\-] (.*$)/gim, (m, c) => `<li class="ml-4 list-disc text-[#4a5445] dark:text-slate-300 text-sm my-1">${formatInline(c.trim())}</li>`);
    html = html.replace(/^[0-9]+\. (.*$)/gim, (m, c) => `<li class="ml-4 list-decimal text-[#4a5445] dark:text-slate-300 text-sm my-1">${formatInline(c.trim())}</li>`);
    html = html.replace(/((?:<li class="[^"]*list-disc[^"]*">.*?<\/li>\s*)+)/gs, '<ul class="my-4 space-y-1">$1</ul>\n\n');
    html = html.replace(/((?:<li class="[^"]*list-decimal[^"]*">.*?<\/li>\s*)+)/gs, '<ol class="my-4 space-y-1">$1</ol>\n\n');

    const blockPrefixes = ['<!--MERMAID-TOKEN-', '<!--CODE-TOKEN-', '<!--MATH-TOKEN-', '<h', '<div', '<pre', '<ul', '<ol', '<blockquote', '<figure', '<hr'];
    let result = html.split(/\n{2,}/).map((block) => {
        const trimmed = block.trim();
        if (!trimmed) return '';
        if (blockPrefixes.some((p) => trimmed.startsWith(p))) return trimmed;
        return `<p class="my-4 text-[#4a5445] dark:text-slate-300 text-sm sm:text-base leading-relaxed">${formatInline(trimmed)}</p>`;
    }).join('\n\n');

    blockTokens.forEach((token) => {
        result = result.replace(token.id, token.html);
    });
    return result;
}

function parseFrontmatter(fileContent) {
    const match = fileContent.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!match) return { frontmatter: {}, body: fileContent };

    const frontmatter = {};
    match[1].split(/\r?\n/).forEach((line) => {
        const colonIdx = line.indexOf(':');
        if (colonIdx <= 0) return;
        const key = line.slice(0, colonIdx).trim();
        let val = line.slice(colonIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
        }
        frontmatter[key] = val;
    });

    return { frontmatter, body: match[2] };
}

module.exports = {
    parseFrontmatter,
    parseMarkdown,
    formatInline
};
