(function () {
    'use strict';

    const MAX_CHUNK_LENGTH = 210;
    const BASE_WORDS_PER_MINUTE = 155;

    function init() {
        const player = document.getElementById('blog-tts-player');
        const toolbar = document.getElementById('tts-toolbar');
        const article = document.getElementById('blog-article-content');
        if (!player || !toolbar || !article) return;

        const playBtn = document.getElementById('tts-play-btn');
        const pauseBtn = document.getElementById('tts-pause-btn');
        const stopBtn = document.getElementById('tts-stop-btn');
        const prevBtn = document.getElementById('tts-prev-btn');
        const nextBtn = document.getElementById('tts-next-btn');
        const rateSelect = document.getElementById('tts-rate-select');
        const voiceSelect = document.getElementById('tts-voice-select');
        const progressEl = document.getElementById('tts-progress');
        const statusEl = document.getElementById('tts-status');
        const sectionLabelEl = document.getElementById('tts-section-label');
        const timeLabelEl = document.getElementById('tts-time-label');

        const toolbarButtons = Array.from(toolbar.querySelectorAll('button'));
        setupToolbarKeyboardFallback(toolbar, toolbarButtons);
        setupHintTooltips(toolbar);

        const synth = typeof window !== 'undefined' && 'speechSynthesis' in window
            ? window.speechSynthesis
            : null;
        const UtteranceCtor = typeof window !== 'undefined' && typeof window.SpeechSynthesisUtterance === 'function'
            ? window.SpeechSynthesisUtterance
            : null;

        if (!synth || !UtteranceCtor) {
            player.dataset.ttsState = 'unsupported';
            toolbarButtons.forEach((btn) => btn.setAttribute('aria-disabled', 'true'));
            if (rateSelect) rateSelect.disabled = true;
            if (voiceSelect) voiceSelect.disabled = true;
            setStatus(statusEl, 'Audio reading is not supported in this browser.');
            if (sectionLabelEl) sectionLabelEl.textContent = 'Unavailable';
            if (timeLabelEl) timeLabelEl.textContent = 'Browser lacks speech synthesis';
            return;
        }

        const { chunks, sections, totalWords } = extractReadableContent(article);
        if (chunks.length === 0) {
            toolbarButtons.forEach((btn) => btn.setAttribute('aria-disabled', 'true'));
            setStatus(statusEl, 'No readable article text found.');
            if (sectionLabelEl) sectionLabelEl.textContent = 'No sections';
            if (timeLabelEl) timeLabelEl.textContent = '0:00';
            return;
        }

        const cumulativeWords = [];
        let running = 0;
        for (const chunk of chunks) {
            cumulativeWords.push(running);
            running += chunk.wordCount;
        }

        const state = {
            mode: 'idle', // 'idle' | 'playing' | 'paused' | 'finished'
            chunkIndex: 0,
            playToken: 0,
            rate: parseFloat(rateSelect ? rateSelect.value : '1') || 1,
            voiceURI: '',
            voices: [],
            activeEl: null,
            nextTimer: null,
            lastAnnouncedSection: -1
        };

        const reducedMotionQuery = typeof window.matchMedia === 'function'
            ? window.matchMedia('(prefers-reduced-motion: reduce)')
            : null;

        function populateVoices() {
            let available = [];
            try {
                available = synth.getVoices() || [];
            } catch {
                available = [];
            }
            if (!available.length || !voiceSelect) return;

            const curated = selectUsUkVoices(available);
            state.voices = curated.map((entry) => entry.voice);
            const prevURI = state.voiceURI || voiceSelect.value;

            voiceSelect.textContent = '';
            if (curated.length === 0) {
                const opt = document.createElement('option');
                opt.value = '';
                opt.textContent = 'Default English';
                voiceSelect.appendChild(opt);
                state.voiceURI = '';
                return;
            }

            curated.forEach((entry) => {
                const opt = document.createElement('option');
                opt.value = entry.voice.voiceURI;
                opt.textContent = entry.label;
                voiceSelect.appendChild(opt);
            });

            const match = curated.find((entry) => entry.voice.voiceURI === prevURI);
            const chosen = match || curated[0];
            if (chosen) {
                state.voiceURI = chosen.voice.voiceURI;
                voiceSelect.value = chosen.voice.voiceURI;
            }
        }

        function getSelectedVoice() {
            if (!state.voiceURI || !state.voices.length) return null;
            return state.voices.find((v) => v.voiceURI === state.voiceURI) || null;
        }

        function clearNextTimer() {
            if (state.nextTimer !== null) {
                window.clearTimeout(state.nextTimer);
                state.nextTimer = null;
            }
        }

        function clearHighlight() {
            if (state.activeEl) {
                state.activeEl.classList.remove('tts-active-block');
                state.activeEl = null;
            }
        }

        function highlightElement(el, forceScroll) {
            if (!el || !article.contains(el)) return;
            if (state.activeEl !== el) {
                clearHighlight();
                el.classList.add('tts-active-block');
                state.activeEl = el;
            }
            const rect = el.getBoundingClientRect();
            const outOfView = rect.top < 96 || rect.bottom > window.innerHeight - 64;
            if (forceScroll || outOfView) {
                const behavior = reducedMotionQuery && reducedMotionQuery.matches ? 'auto' : 'smooth';
                try {
                    el.scrollIntoView({ behavior, block: 'nearest' });
                } catch {
                    el.scrollIntoView();
                }
            }
        }

        function updateUI() {
            player.dataset.ttsState = state.mode;
            const currentChunk = chunks[Math.min(state.chunkIndex, chunks.length - 1)];
            const secIdx = currentChunk ? currentChunk.sectionIndex : 0;
            const totalSections = sections.length;

            if (playBtn) {
                playBtn.setAttribute('aria-disabled', state.mode === 'playing' ? 'true' : 'false');
            }
            if (pauseBtn) {
                pauseBtn.setAttribute('aria-disabled', state.mode === 'playing' ? 'false' : 'true');
            }
            if (stopBtn) {
                stopBtn.setAttribute(
                    'aria-disabled',
                    state.mode === 'playing' || state.mode === 'paused' ? 'false' : 'true'
                );
            }
            if (prevBtn) {
                prevBtn.setAttribute(
                    'aria-disabled',
                    state.chunkIndex === 0 && state.mode !== 'finished' ? 'true' : 'false'
                );
            }
            if (nextBtn) {
                nextBtn.setAttribute(
                    'aria-disabled',
                    secIdx >= totalSections - 1 ? 'true' : 'false'
                );
            }

            if (progressEl) {
                if (state.mode === 'finished') {
                    progressEl.value = 100;
                } else {
                    const doneWords = cumulativeWords[state.chunkIndex] || 0;
                    const pct = totalWords > 0 ? Math.min(100, Math.round((doneWords / totalWords) * 100)) : 0;
                    progressEl.value = pct;
                }
            }

            if (sectionLabelEl) {
                if (state.mode === 'finished') {
                    sectionLabelEl.textContent = `Completed (${totalSections} of ${totalSections})`;
                } else if (currentChunk) {
                    const shortTitle = truncateText(currentChunk.sectionTitle, 52);
                    sectionLabelEl.textContent = `Section ${secIdx + 1} of ${totalSections}: ${shortTitle}`;
                }
            }

            if (timeLabelEl) {
                const remainingWords = state.mode === 'finished'
                    ? 0
                    : Math.max(0, totalWords - (cumulativeWords[state.chunkIndex] || 0));
                const totalLabel = formatDuration(totalWords, state.rate);
                const leftLabel = formatDuration(remainingWords, state.rate);
                timeLabelEl.textContent = state.mode === 'idle'
                    ? `About ${totalLabel} at ${state.rate}×`
                    : `${leftLabel} left of ${totalLabel}`;
            }
        }

        function speakFromCurrent(forceScroll) {
            clearNextTimer();
            state.playToken += 1;
            const token = state.playToken;

            if (state.chunkIndex >= chunks.length) {
                finishPlayback();
                return;
            }

            try {
                synth.cancel();
            } catch {
                // Ignore cancel errors on idle queues
            }

            const chunk = chunks[state.chunkIndex];
            state.mode = 'playing';
            highlightElement(chunk.element, Boolean(forceScroll));
            updateUI();

            if (chunk.sectionIndex !== state.lastAnnouncedSection) {
                state.lastAnnouncedSection = chunk.sectionIndex;
                setStatus(
                    statusEl,
                    `Playing section ${chunk.sectionIndex + 1} of ${sections.length}: ${truncateText(chunk.sectionTitle, 44)}`
                );
            }

            const utterance = new UtteranceCtor(chunk.text);
            utterance.rate = state.rate;
            utterance.lang = 'en-US';
            const voice = getSelectedVoice();
            if (voice) {
                utterance.voice = voice;
                utterance.lang = voice.lang || utterance.lang;
            }

            utterance.onend = () => {
                if (token !== state.playToken || state.mode !== 'playing') return;
                state.chunkIndex += 1;
                if (state.chunkIndex >= chunks.length) {
                    finishPlayback();
                    return;
                }
                const nextChunk = chunks[state.chunkIndex];
                const pauseMs = nextChunk.sectionIndex !== chunk.sectionIndex ? 180 : 40;
                state.nextTimer = window.setTimeout(() => {
                    if (token !== state.playToken || state.mode !== 'playing') return;
                    speakFromCurrent(false);
                }, pauseMs);
            };

            utterance.onerror = (event) => {
                if (token !== state.playToken) return;
                const err = event && event.error ? String(event.error) : '';
                if (err === 'canceled' || err === 'interrupted') return;
                clearNextTimer();
                state.mode = 'paused';
                updateUI();
                setStatus(statusEl, 'Playback paused due to a browser audio error. Try another voice or press Play.');
            };

            try {
                synth.speak(utterance);
            } catch {
                state.mode = 'idle';
                updateUI();
                setStatus(statusEl, 'Could not start browser speech synthesis.');
            }
        }

        function finishPlayback() {
            clearNextTimer();
            state.playToken += 1;
            clearHighlight();
            state.mode = 'finished';
            state.chunkIndex = chunks.length - 1;
            updateUI();
            setStatus(statusEl, 'Finished reading article.');
        }

        function handlePlay() {
            if (playBtn && playBtn.getAttribute('aria-disabled') === 'true') return;
            if (state.mode === 'paused') {
                state.mode = 'playing';
                try {
                    if (synth.paused) {
                        synth.resume();
                        updateUI();
                        const chunk = chunks[state.chunkIndex];
                        if (chunk) {
                            highlightElement(chunk.element, false);
                            setStatus(statusEl, `Resumed section ${chunk.sectionIndex + 1} of ${sections.length}.`);
                        }
                        return;
                    }
                } catch {
                    // Fall through to fresh utterance
                }
                speakFromCurrent(false);
                return;
            }
            if (state.mode === 'finished') {
                state.chunkIndex = 0;
                state.lastAnnouncedSection = -1;
            }
            speakFromCurrent(true);
        }

        function handlePause() {
            if (pauseBtn && pauseBtn.getAttribute('aria-disabled') === 'true') return;
            clearNextTimer();
            state.mode = 'paused';
            try {
                synth.pause();
            } catch {
                // Cancel fallback will keep chunkIndex intact for restart on resume
                state.playToken += 1;
                try {
                    synth.cancel();
                } catch {
                    // Ignore
                }
            }
            updateUI();
            const chunk = chunks[state.chunkIndex];
            const secText = chunk ? `section ${chunk.sectionIndex + 1} of ${sections.length}` : 'current position';
            setStatus(statusEl, `Paused at ${secText}.`);
        }

        function handleStop(silent) {
            if (!silent && stopBtn && stopBtn.getAttribute('aria-disabled') === 'true') return;
            clearNextTimer();
            state.playToken += 1;
            try {
                synth.cancel();
            } catch {
                // Ignore
            }
            clearHighlight();
            state.mode = 'idle';
            state.chunkIndex = 0;
            state.lastAnnouncedSection = -1;
            if (!silent) {
                updateUI();
                setStatus(statusEl, 'Stopped. Ready from the beginning.');
            }
        }

        function jumpToSection(targetSectionIndex) {
            const clamped = Math.max(0, Math.min(sections.length - 1, targetSectionIndex));
            state.chunkIndex = sections[clamped].startChunk;
            state.lastAnnouncedSection = -1;
            if (state.mode === 'playing') {
                speakFromCurrent(true);
            } else {
                state.mode = 'paused';
                const targetChunk = chunks[state.chunkIndex];
                if (targetChunk) highlightElement(targetChunk.element, true);
                updateUI();
                setStatus(
                    statusEl,
                    `Ready at section ${clamped + 1} of ${sections.length}: ${truncateText(sections[clamped].title, 44)}`
                );
            }
        }

        function handlePrevSection() {
            if (prevBtn && prevBtn.getAttribute('aria-disabled') === 'true') return;
            if (state.mode === 'finished') {
                jumpToSection(sections.length - 1);
                return;
            }
            const currentChunk = chunks[state.chunkIndex] || chunks[0];
            const secIdx = currentChunk.sectionIndex;
            const secStart = sections[secIdx].startChunk;
            const target = state.chunkIndex > secStart + 1 ? secIdx : secIdx - 1;
            jumpToSection(target);
        }

        function handleNextSection() {
            if (nextBtn && nextBtn.getAttribute('aria-disabled') === 'true') return;
            const currentChunk = chunks[state.chunkIndex] || chunks[0];
            jumpToSection(currentChunk.sectionIndex + 1);
        }

        if (playBtn) playBtn.addEventListener('click', handlePlay);
        if (pauseBtn) pauseBtn.addEventListener('click', handlePause);
        if (stopBtn) stopBtn.addEventListener('click', () => handleStop(false));
        if (prevBtn) prevBtn.addEventListener('click', handlePrevSection);
        if (nextBtn) nextBtn.addEventListener('click', handleNextSection);

        if (rateSelect) {
            rateSelect.addEventListener('change', () => {
                const nextRate = parseFloat(rateSelect.value) || 1;
                state.rate = nextRate;
                if (state.mode === 'playing') {
                    speakFromCurrent(false);
                } else {
                    updateUI();
                }
                setStatus(statusEl, `Reading speed set to ${nextRate}×.`);
            });
        }

        if (voiceSelect) {
            voiceSelect.addEventListener('change', () => {
                state.voiceURI = voiceSelect.value;
                const selectedOpt = voiceSelect.options[voiceSelect.selectedIndex];
                if (state.mode === 'playing') {
                    speakFromCurrent(false);
                }
                setStatus(statusEl, selectedOpt ? `Voice set to ${selectedOpt.textContent}.` : 'Voice updated.');
            });
        }

        populateVoices();
        if (typeof synth.addEventListener === 'function') {
            synth.addEventListener('voiceschanged', populateVoices);
        } else if ('onvoiceschanged' in synth) {
            synth.onvoiceschanged = populateVoices;
        }

        window.addEventListener('pagehide', () => handleStop(true));
        window.addEventListener('beforeunload', () => handleStop(true));

        updateUI();
        setStatus(statusEl, 'Ready to read aloud.');
    }

    function selectUsUkVoices(allVoices) {
        const filtered = allVoices.filter((v) => {
            const lang = String(v.lang || '').replace('_', '-').toLowerCase();
            return lang === 'en-us' || lang === 'en-gb';
        });
        if (!filtered.length) return [];

        const scoreVoice = (v) => {
            const name = String(v.name || '').toLowerCase();
            let s = 0;
            if (/natural|neural|online|enhanced|premium/.test(name)) s += 20;
            if (v.localService) s += 10;
            if (/microsoft|google|apple|samantha|daniel|aria|libby|ryan|guy/.test(name)) s += 5;
            if (v.default) s += 2;
            return s;
        };

        const detectGender = (v) => {
            const name = String(v.name || '').toLowerCase();
            if (/\bfemale\b/.test(name)) return 'female';
            if (/\bmale\b/.test(name)) return 'male';
            if (/\b(aria|ava|emma|jenny|michelle|ana|nancy|sara|jane|libby|sonia|maisie|bella|abbie|samantha|victoria|allison|susan|kathy|zoe|kate|serena|martha|stephanie|zira|hazel|salli|joanna|kendra|kimberly|ivy|amy|nicole|google us english)\b/.test(name)) {
                return 'female';
            }
            if (/\b(david|mark|george|andrew|brian|christopher|eric|guy|steffan|roger|ryan|thomas|oliver|arthur|daniel|alex|fred|aaron|matthew|joey|justin|gordon|alfie|elliot|ethan|jacob|liam|noah|william|google uk english male)\b/.test(name)) {
                return 'male';
            }
            return 'unknown';
        };

        const pickBest = (list) => list.slice().sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] || null;
        const result = [];
        const usedURIs = new Set();

        const regions = [
            { code: 'en-us', label: 'US English' },
            { code: 'en-gb', label: 'UK English' }
        ];

        regions.forEach(({ code, label }) => {
            const inRegion = filtered.filter(
                (v) => String(v.lang || '').replace('_', '-').toLowerCase() === code
            );
            if (!inRegion.length) return;

            const female = pickBest(inRegion.filter((v) => detectGender(v) === 'female'));
            const male = pickBest(inRegion.filter((v) => detectGender(v) === 'male'));

            if (female) {
                usedURIs.add(female.voiceURI);
                result.push({ voice: female, label: `${label} (Female)` });
            }
            if (male) {
                usedURIs.add(male.voiceURI);
                result.push({ voice: male, label: `${label} (Male)` });
            }

            // If gender could not be identified in this region, keep up to 2 distinct voices so the region stays usable
            if (!female && !male) {
                inRegion
                    .slice()
                    .sort((a, b) => scoreVoice(b) - scoreVoice(a))
                    .slice(0, 2)
                    .forEach((v) => {
                        if (usedURIs.has(v.voiceURI)) return;
                        usedURIs.add(v.voiceURI);
                        result.push({ voice: v, label: `${label}: ${cleanVoiceName(v.name)}` });
                    });
            }
        });

        return result;
    }

    function cleanVoiceName(name) {
        return String(name || 'Voice')
            .replace(/^Microsoft\s+/i, '')
            .replace(/\s+Online\s+\(Natural\)\s*-\s*English\s*\([^)]+\)/i, '')
            .replace(/\s*-\s*English\s*\([^)]+\)/i, '')
            .replace(/^Google\s+/i, '')
            .trim() || 'Voice';
    }

    function isIgnoredHeading(headingText) {
        return /^(?:sources(?:\s+and\s+data\s+notes)?|data notes|references|bibliography|further reading|sources\s*&\s*notes)\b/i.test(headingText);
    }

    function isIgnoredMetaText(text) {
        if (!text) return true;
        return (
            /^cop\d+\s+reading\s+series\s*:/i.test(text) ||
            /^(?:reading series|article series|in this series|download workspace assets|table of contents|contents)\s*:/i.test(text) ||
            /^underlying sources?\b/i.test(text) ||
            /^\(?\s*note(?:\s+on\b[^:]{0,50})?\s*:/i.test(text)
        );
    }

    function extractReadableContent(article) {
        const chunks = [];
        const sections = [];
        let currentSection = -1;
        let skipSection = false;

        function startSection(title) {
            const cleanTitle = normalizeText(title) || 'Article';
            sections.push({ title: cleanTitle, startChunk: chunks.length });
            currentSection = sections.length - 1;
        }

        function pushText(rawText, element) {
            const cleaned = normalizeText(rawText);
            if (!cleaned) return;
            if (currentSection === -1) startSection('Introduction');
            const sec = sections[currentSection];
            const parts = splitIntoChunks(cleaned, MAX_CHUNK_LENGTH);
            parts.forEach((part) => {
                chunks.push({
                    text: part,
                    element,
                    sectionIndex: currentSection,
                    sectionTitle: sec.title,
                    wordCount: countWords(part)
                });
            });
        }

        // Prepend page header title & subtitle so audio opens cleanly
        const headerH1 = document.querySelector('header h1');
        const headerDesc = document.querySelector('header p');
        const firstArticleEl = article.firstElementChild || article;
        if (headerH1) {
            const titleText = normalizeText(headerH1.textContent);
            if (titleText) {
                startSection(titleText);
                pushText(titleText, firstArticleEl);
                if (headerDesc) {
                    const descText = normalizeText(headerDesc.textContent);
                    if (descText && descText !== titleText) {
                        pushText(descText, firstArticleEl);
                    }
                }
            }
        }

        function walk(container) {
            const children = Array.from(container.children || []);
            children.forEach((el) => {
                if (el.hasAttribute && el.hasAttribute('data-tts-ignore')) {
                    return;
                }
                const tag = el.tagName.toLowerCase();
                if (
                    tag === 'script' ||
                    tag === 'style' ||
                    tag === 'hr' ||
                    tag === 'svg' ||
                    tag === 'img' ||
                    tag === 'figure' ||
                    tag === 'figcaption' ||
                    tag === 'pre'
                ) {
                    return;
                }
                if (tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'h4') {
                    const headingText = extractNodeText(el);
                    if (tag === 'h1' || tag === 'h2') {
                        skipSection = isIgnoredHeading(headingText);
                    }
                    if (!skipSection && headingText) {
                        startSection(headingText);
                        pushText(headingText, el);
                    }
                    return;
                }
                if (skipSection) {
                    return;
                }
                if (tag === 'ul' || tag === 'ol') {
                    Array.from(el.children).forEach((li) => {
                        if (li.tagName.toLowerCase() === 'li') {
                            const liText = extractNodeText(li);
                            if (liText && !isIgnoredMetaText(liText)) {
                                pushText(liText, li);
                            }
                        }
                    });
                    return;
                }
                if (tag === 'table') {
                    readTable(el);
                    return;
                }
                if (tag === 'div') {
                    if (el.querySelector('.katex-display')) {
                        return;
                    }
                    walk(el);
                    return;
                }
                if (tag === 'p' || tag === 'blockquote') {
                    const text = extractNodeText(el);
                    if (text && !isIgnoredMetaText(text)) {
                        pushText(text, el);
                    }
                }
            });
        }

        function readTable(table) {
            const headers = Array.from(table.querySelectorAll('thead th')).map((th) => extractNodeText(th));
            const rows = Array.from(table.querySelectorAll('tbody tr'));
            if (rows.length === 0) return;

            rows.forEach((row) => {
                const cells = Array.from(row.querySelectorAll('td, th')).map((cell) => extractNodeText(cell));
                const pairs = [];
                cells.forEach((val, idx) => {
                    if (!val) return;
                    const header = headers[idx];
                    if (header && idx > 0) {
                        pairs.push(`${header}: ${val}`);
                    } else {
                        pairs.push(val);
                    }
                });
                if (pairs.length > 0) {
                    pushText(`${pairs.join('; ')}.`, row);
                }
            });
        }

        walk(article);

        const totalWords = chunks.reduce((sum, c) => sum + c.wordCount, 0);
        return { chunks, sections, totalWords };
    }

    function extractNodeText(el) {
        if (!el) return '';
        const clone = el.cloneNode(true);
        clone.querySelectorAll('.katex-html, svg, script, style, img').forEach((n) => n.remove());
        clone.querySelectorAll('.katex-mathml').forEach((n) => {
            const ann = n.querySelector('annotation');
            if (ann) ann.remove();
        });
        return normalizeText(clone.textContent || '');
    }

    function normalizeText(text) {
        return String(text || '')
            .replace(/\s+/g, ' ')
            .replace(/[•·]/g, ', ')
            .replace(/→/g, ' to ')
            .replace(/≥/g, ' at least ')
            .replace(/≤/g, ' at most ')
            .replace(/\s+([,.;:!?])/g, '$1')
            .trim();
    }

    function splitIntoChunks(text, maxLen) {
        if (text.length <= maxLen) return [text];

        const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
        const chunks = [];
        let buffer = '';

        const flush = () => {
            if (buffer.trim()) {
                chunks.push(buffer.trim());
                buffer = '';
            }
        };

        sentences.forEach((sentence) => {
            if (sentence.length <= maxLen) {
                const candidate = buffer ? `${buffer} ${sentence}` : sentence;
                if (candidate.length <= maxLen) {
                    buffer = candidate;
                } else {
                    flush();
                    buffer = sentence;
                }
                return;
            }

            flush();
            const clauses = sentence.split(/(?<=[;:,])\s+/).filter(Boolean);
            clauses.forEach((clause) => {
                if (clause.length <= maxLen) {
                    const candidate = buffer ? `${buffer} ${clause}` : clause;
                    if (candidate.length <= maxLen) {
                        buffer = candidate;
                    } else {
                        flush();
                        buffer = clause;
                    }
                    return;
                }

                flush();
                const words = clause.split(/\s+/);
                words.forEach((word) => {
                    const candidate = buffer ? `${buffer} ${word}` : word;
                    if (candidate.length <= maxLen) {
                        buffer = candidate;
                    } else {
                        flush();
                        buffer = word;
                    }
                });
            });
        });

        flush();
        return chunks;
    }

    function countWords(text) {
        const matches = String(text || '').trim().match(/\S+/g);
        return matches ? matches.length : 0;
    }

    function formatDuration(words, rate) {
        if (words <= 0) return '0:00';
        const totalSeconds = Math.max(1, Math.round((words / (BASE_WORDS_PER_MINUTE * rate)) * 60));
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        if (mins >= 60) {
            const hrs = Math.floor(mins / 60);
            const remMins = mins % 60;
            return `${hrs}h ${remMins}m`;
        }
        return `${mins}:${String(secs).padStart(2, '0')}`;
    }

    function truncateText(text, max) {
        if (!text || text.length <= max) return text || '';
        return `${text.slice(0, max - 1).trimEnd()}…`;
    }

    function setStatus(el, message) {
        if (!el) return;
        el.textContent = message;
    }

    // Roving-tabindex fallback ONLY where native focusgroup is unsupported
    function setupToolbarKeyboardFallback(bar, items) {
        if ('focusGroup' in HTMLElement.prototype || items.length === 0) return;

        items.forEach((btn, idx) => {
            btn.tabIndex = idx === 0 ? 0 : -1;
        });

        bar.addEventListener('focusin', (event) => {
            const target = event.target;
            if (items.includes(target)) {
                items.forEach((btn) => {
                    btn.tabIndex = btn === target ? 0 : -1;
                });
            }
        });

        bar.addEventListener('keydown', (event) => {
            const idx = items.indexOf(document.activeElement);
            if (idx === -1) return;

            const vertical = bar.getAttribute('aria-orientation') === 'vertical';
            const rtl = getComputedStyle(bar).direction === 'rtl';
            const steps = vertical
                ? { ArrowDown: 1, ArrowUp: -1 }
                : { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 };

            let nextIdx = -1;
            if (event.key in steps) {
                nextIdx = (idx + steps[event.key] + items.length) % items.length;
            } else if (event.key === 'Home') {
                nextIdx = 0;
            } else if (event.key === 'End') {
                nextIdx = items.length - 1;
            } else {
                return;
            }

            event.preventDefault();
            items[nextIdx].focus();
        });
    }

    // Upgrade native title tooltips only where interest invokers + anchor positioning both work
    function setupHintTooltips(bar) {
        if (
            typeof HTMLButtonElement === 'undefined' ||
            !('interestForElement' in HTMLButtonElement.prototype) ||
            typeof CSS === 'undefined' ||
            !CSS.supports('position-area', 'block-end')
        ) {
            return;
        }

        bar.querySelectorAll('button[title]').forEach((btn, i) => {
            const tip = document.createElement('div');
            tip.id = `tts-tip-${i}`;
            tip.className = 'tts-hint-popover';
            tip.textContent = btn.title;
            tip.setAttribute('popover', 'hint');
            btn.setAttribute('interestfor', tip.id);
            btn.removeAttribute('title');
            document.body.appendChild(tip);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
