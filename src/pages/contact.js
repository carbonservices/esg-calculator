const { renderLayout } = require('../components/layout');

function renderContactPage() {
    const breadcrumbs = [
        { name: "Home", url: "https://carbonesg.online/" },
        { name: "Schedule a Meeting", url: "https://carbonesg.online/contact" }
    ];

    const schema = [
        {
            "@type": "ContactPage",
            "name": "Schedule a Meeting with Carbon ESG",
            "description": "Choose your area of interest, pick a date and time on the calendar, and schedule a meeting directly with the Carbon Services team.",
            "url": "https://carbonesg.online/contact"
        }
    ];

    const content = `
    <!-- Header -->
    <section class="py-14 border-b border-[#9caf88]/45 dark:border-[#1c4452] bg-gradient-to-b from-[#9caf88]/25 via-[#f7f5ef] to-[#f7f5ef] dark:from-[#0d2229] dark:via-[#09181e] dark:to-[#09181e] transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-3xl space-y-4">
                <span class="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#9caf88]/25 text-[#37462c] border border-[#9caf88]/60 dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] dark:border-[#5FAEBE]/30 inline-flex items-center gap-1.5">
                    <i class="fa-solid fa-calendar-check text-[#d9541e] dark:text-[#5FAEBE]"></i> Click-Through Meeting Scheduler
                </span>
                <h1 class="text-4xl font-extrabold text-[#1f261c] dark:text-white tracking-tight">Schedule a Meeting with Carbon Services</h1>
                <p class="text-[#4a5445] dark:text-slate-300 text-base leading-relaxed">
                    Select a topic of interest below, choose a date and time slot on the calendar, review your details and agenda, and add the session to your calendar in one click. We welcome ESG consulting, software walkthrough, and custom setup conversations.
                </p>
            </div>
        </div>
    </section>

    <!-- Step 1: Directions of Interest -->
    <section class="pt-12 pb-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
                <span class="text-xs font-bold uppercase tracking-widest text-[#d9541e] dark:text-[#f97316]">Step 1</span>
                <h2 class="text-2xl font-bold text-[#1f261c] dark:text-white">What would you like to discuss?</h2>
            </div>
            <span class="text-xs text-[#646f5e] dark:text-slate-400">Selecting an option pre-fills your meeting agenda below</span>
        </div>

        <div id="topic-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <button type="button" data-topic="brsr" class="topic-card text-left p-4 rounded-xl border-2 border-[#d9541e] bg-[#9caf88]/20 dark:border-[#f97316] dark:bg-[#0f2932] shadow-sm transition-all flex flex-col justify-between gap-3">
                <div class="space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="w-9 h-9 rounded-lg bg-[#9caf88]/30 text-[#37462c] dark:bg-[#5FAEBE]/20 dark:text-[#5FAEBE] flex items-center justify-center text-sm">
                            <i class="fa-solid fa-scale-balanced"></i>
                        </span>
                        <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-[#fcfbf7] dark:bg-[#09181e] text-[#4a5445] dark:text-slate-300 border border-[#9caf88]/50 dark:border-[#1c4452]">30 min</span>
                    </div>
                    <h3 class="text-sm font-bold text-[#1f261c] dark:text-white">BRSR Core &amp; GRI Readiness</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">Review statutory formulas, 9-attribute checks, or GRI mapping.</p>
                </div>
            </button>

            <button type="button" data-topic="engine" class="topic-card text-left p-4 rounded-xl border border-[#9caf88]/45 bg-[#fcfbf7] hover:border-[#d9541e] dark:border-[#1c4452] dark:bg-[#0f2932] dark:hover:border-[#5FAEBE] shadow-sm transition-all flex flex-col justify-between gap-3">
                <div class="space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="w-9 h-9 rounded-lg bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center text-sm">
                            <i class="fa-solid fa-desktop"></i>
                        </span>
                        <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-[#f7f5ef] dark:bg-[#09181e] text-[#4a5445] dark:text-slate-300 border border-[#9caf88]/50 dark:border-[#1c4452]">30 min</span>
                    </div>
                    <h3 class="text-sm font-bold text-[#1f261c] dark:text-white">Carbon Engine Desktop Demo</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">Local AI parsing for PDFs, Excel sheets, receipts &amp; offline review.</p>
                </div>
            </button>

            <button type="button" data-topic="factors" class="topic-card text-left p-4 rounded-xl border border-[#9caf88]/45 bg-[#fcfbf7] hover:border-[#d9541e] dark:border-[#1c4452] dark:bg-[#0f2932] dark:hover:border-[#5FAEBE] shadow-sm transition-all flex flex-col justify-between gap-3">
                <div class="space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="w-9 h-9 rounded-lg bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center text-sm">
                            <i class="fa-solid fa-sliders"></i>
                        </span>
                        <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-[#f7f5ef] dark:bg-[#09181e] text-[#4a5445] dark:text-slate-300 border border-[#9caf88]/50 dark:border-[#1c4452]">30 min</span>
                    </div>
                    <h3 class="text-sm font-bold text-[#1f261c] dark:text-white">Custom Factors &amp; Exports</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">Sector emission factors, Excel workflows &amp; JSON schemas.</p>
                </div>
            </button>

            <button type="button" data-topic="advisory" class="topic-card text-left p-4 rounded-xl border border-[#9caf88]/45 bg-[#fcfbf7] hover:border-[#d9541e] dark:border-[#1c4452] dark:bg-[#0f2932] dark:hover:border-[#5FAEBE] shadow-sm transition-all flex flex-col justify-between gap-3">
                <div class="space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="w-9 h-9 rounded-lg bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center text-sm">
                            <i class="fa-solid fa-briefcase"></i>
                        </span>
                        <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-[#f7f5ef] dark:bg-[#09181e] text-[#4a5445] dark:text-slate-300 border border-[#9caf88]/50 dark:border-[#1c4452]">30 min</span>
                    </div>
                    <h3 class="text-sm font-bold text-[#1f261c] dark:text-white">Consultant Team Onboarding</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">Multi-client workspaces, client handoffs &amp; team training.</p>
                </div>
            </button>

            <button type="button" data-topic="security" class="topic-card text-left p-4 rounded-xl border border-[#9caf88]/45 bg-[#fcfbf7] hover:border-[#d9541e] dark:border-[#1c4452] dark:bg-[#0f2932] dark:hover:border-[#5FAEBE] shadow-sm transition-all flex flex-col justify-between gap-3">
                <div class="space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="w-9 h-9 rounded-lg bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center text-sm">
                            <i class="fa-solid fa-shield-halved"></i>
                        </span>
                        <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-[#f7f5ef] dark:bg-[#09181e] text-[#4a5445] dark:text-slate-300 border border-[#9caf88]/50 dark:border-[#1c4452]">20 min</span>
                    </div>
                    <h3 class="text-sm font-bold text-[#1f261c] dark:text-white">Security &amp; Offline Review</h3>
                    <p class="text-xs text-[#4a5445] dark:text-slate-300 leading-relaxed">Local storage boundaries, SEBI PIT safeguards &amp; offline installs.</p>
                </div>
            </button>
        </div>
    </section>

    <!-- Step 2 & 3: Interactive Calendar + Details & Agenda -->
    <section class="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- Step 2: Calendar & Time Slots -->
            <div class="lg:col-span-6 rounded-2xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 sm:p-7 shadow-sm space-y-6">
                <div class="flex items-center justify-between">
                    <div>
                        <span class="text-xs font-bold uppercase tracking-widest text-[#d9541e] dark:text-[#f97316]">Step 2</span>
                        <h2 class="text-xl font-bold text-[#1f261c] dark:text-white">Pick a Date &amp; Time</h2>
                    </div>
                    <div class="flex items-center gap-2">
                        <button type="button" id="cal-prev" aria-label="Previous month" class="w-8 h-8 rounded-lg border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#09181e] text-[#283124] dark:text-slate-200 hover:border-[#d9541e] dark:hover:border-[#5FAEBE] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors">
                            <i class="fa-solid fa-chevron-left text-xs"></i>
                        </button>
                        <span id="cal-month-label" class="text-sm font-bold text-[#1f261c] dark:text-white min-w-[130px] text-center"></span>
                        <button type="button" id="cal-next" aria-label="Next month" class="w-8 h-8 rounded-lg border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#f7f5ef] dark:bg-[#09181e] text-[#283124] dark:text-slate-200 hover:border-[#d9541e] dark:hover:border-[#5FAEBE] flex items-center justify-center transition-colors">
                            <i class="fa-solid fa-chevron-right text-xs"></i>
                        </button>
                    </div>
                </div>

                <!-- Day-of-Week Labels -->
                <div class="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold uppercase tracking-wider text-[#646f5e] dark:text-slate-400">
                    <div>Sun</div>
                    <div>Mon</div>
                    <div>Tue</div>
                    <div>Wed</div>
                    <div>Thu</div>
                    <div>Fri</div>
                    <div>Sat</div>
                </div>

                <!-- Calendar Dates Grid -->
                <div id="cal-days" class="grid grid-cols-7 gap-1.5"></div>

                <!-- Time Slot Selection -->
                <div class="pt-4 border-t border-[#9caf88]/40 dark:border-[#1c4452] space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="text-xs font-semibold text-[#283124] dark:text-slate-200">
                            Available Slots for <span id="slot-date-label" class="text-[#d9541e] dark:text-[#5FAEBE]"></span>
                        </div>
                        <span id="tz-badge" class="text-[11px] font-mono text-[#646f5e] dark:text-slate-400">Times shown in IST (UTC+05:30)</span>
                    </div>

                    <div id="time-slots" class="grid grid-cols-2 sm:grid-cols-3 gap-2.5"></div>
                </div>
            </div>

            <!-- Step 3: Short Details, Agenda & One-Click Scheduling -->
            <div class="lg:col-span-6 rounded-2xl border border-[#9caf88]/50 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] p-6 sm:p-7 shadow-sm space-y-5">
                <div>
                    <span class="text-xs font-bold uppercase tracking-widest text-[#d9541e] dark:text-[#f97316]">Step 3</span>
                    <h2 class="text-xl font-bold text-[#1f261c] dark:text-white">Your Details &amp; Agenda</h2>
                </div>

                <!-- Selected Summary Pill -->
                <div class="p-4 rounded-xl bg-[#f7f5ef] dark:bg-[#09181e] border border-[#9caf88]/55 dark:border-[#1c4452] space-y-1.5">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span id="summary-topic" class="text-xs font-bold text-[#d9541e] dark:text-[#f97316]">BRSR Core &amp; GRI Readiness (30 min)</span>
                        <span class="text-[11px] font-mono text-[#646f5e] dark:text-slate-400">With carbon.esgreports@gmail.com</span>
                    </div>
                    <div id="summary-datetime" class="text-sm font-semibold text-[#1f261c] dark:text-white"></div>
                    <div id="summary-local-time" class="text-[11px] text-[#646f5e] dark:text-slate-400"></div>
                </div>

                <!-- Short Details -->
                <div class="space-y-4">
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label for="sched-name" class="block text-xs font-semibold text-[#283124] dark:text-slate-300 mb-1">Your Name *</label>
                            <input type="text" id="sched-name" required placeholder="e.g. Rahul Sharma" class="w-full px-3.5 py-2.5 rounded-lg bg-[#f7f5ef] dark:bg-[#09181e] border border-[#9caf88]/60 dark:border-[#1c4452] text-[#1f261c] dark:text-white text-sm focus:border-[#d9541e] dark:focus:border-[#5FAEBE] focus:ring-1 focus:ring-[#d9541e] dark:focus:ring-[#5FAEBE] outline-none transition-all">
                        </div>
                        <div>
                            <label for="sched-email" class="block text-xs font-semibold text-[#283124] dark:text-slate-300 mb-1">Work Email *</label>
                            <input type="email" id="sched-email" required placeholder="rahul@company.com" class="w-full px-3.5 py-2.5 rounded-lg bg-[#f7f5ef] dark:bg-[#09181e] border border-[#9caf88]/60 dark:border-[#1c4452] text-[#1f261c] dark:text-white text-sm focus:border-[#d9541e] dark:focus:border-[#5FAEBE] focus:ring-1 focus:ring-[#d9541e] dark:focus:ring-[#5FAEBE] outline-none transition-all">
                        </div>
                    </div>

                    <div>
                        <label for="sched-org" class="block text-xs font-semibold text-[#283124] dark:text-slate-300 mb-1">Company / Role (Optional)</label>
                        <input type="text" id="sched-org" placeholder="e.g. ESG Consultant / Sustainability Lead" class="w-full px-3.5 py-2.5 rounded-lg bg-[#f7f5ef] dark:bg-[#09181e] border border-[#9caf88]/60 dark:border-[#1c4452] text-[#1f261c] dark:text-white text-sm focus:border-[#d9541e] dark:focus:border-[#5FAEBE] focus:ring-1 focus:ring-[#d9541e] dark:focus:ring-[#5FAEBE] outline-none transition-all">
                    </div>

                    <div>
                        <div class="flex items-center justify-between mb-1">
                            <label for="sched-agenda" class="block text-xs font-semibold text-[#283124] dark:text-slate-300">Meeting Agenda</label>
                            <button type="button" id="reset-agenda-btn" class="text-[11px] font-medium text-[#d9541e] dark:text-[#5FAEBE] hover:underline">Reset suggested agenda</button>
                        </div>
                        <textarea id="sched-agenda" rows="4" class="w-full px-3.5 py-2.5 rounded-lg bg-[#f7f5ef] dark:bg-[#09181e] border border-[#9caf88]/60 dark:border-[#1c4452] text-[#1f261c] dark:text-white text-sm leading-relaxed focus:border-[#d9541e] dark:focus:border-[#5FAEBE] focus:ring-1 focus:ring-[#d9541e] dark:focus:ring-[#5FAEBE] outline-none transition-all"></textarea>
                    </div>
                </div>

                <!-- Validation / Status Feedback -->
                <div id="sched-status" class="hidden p-3.5 rounded-xl text-xs font-medium"></div>

                <!-- Primary Click-Through Scheduling Actions -->
                <div class="space-y-3 pt-1">
                    <button type="button" id="schedule-gcal-btn" class="w-full py-3.5 px-6 rounded-xl bg-[#d9541e] hover:bg-[#bf4616] text-white dark:bg-[#f97316] dark:hover:bg-[#fb923c] dark:text-[#09181e] font-bold text-sm transition-all shadow-md shadow-[#d9541e]/20 dark:shadow-[#f97316]/20 flex items-center justify-center gap-2">
                        <i class="fa-regular fa-calendar-plus"></i>
                        <span>Schedule Meeting in Google Calendar</span>
                        <i class="fa-solid fa-arrow-up-right-from-square text-xs opacity-80"></i>
                    </button>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <button type="button" id="schedule-ics-btn" class="py-2.5 px-3 rounded-lg bg-[#f7f5ef] hover:bg-[#9caf88]/20 dark:bg-[#09181e] dark:hover:bg-[#143642] text-[#283124] dark:text-slate-200 text-xs font-semibold border border-[#9caf88]/55 dark:border-[#1c4452] transition-colors flex items-center justify-center gap-1.5">
                            <i class="fa-solid fa-download text-[#4e5f3e] dark:text-[#5FAEBE]"></i> Download .ics
                        </button>
                        <button type="button" id="schedule-outlook-btn" class="py-2.5 px-3 rounded-lg bg-[#f7f5ef] hover:bg-[#9caf88]/20 dark:bg-[#09181e] dark:hover:bg-[#143642] text-[#283124] dark:text-slate-200 text-xs font-semibold border border-[#9caf88]/55 dark:border-[#1c4452] transition-colors flex items-center justify-center gap-1.5">
                            <i class="fa-regular fa-calendar text-[#4e5f3e] dark:text-[#5FAEBE]"></i> Outlook Web
                        </button>
                        <button type="button" id="copy-agenda-btn" class="py-2.5 px-3 rounded-lg bg-[#f7f5ef] hover:bg-[#9caf88]/20 dark:bg-[#09181e] dark:hover:bg-[#143642] text-[#283124] dark:text-slate-200 text-xs font-semibold border border-[#9caf88]/55 dark:border-[#1c4452] transition-colors flex items-center justify-center gap-1.5">
                            <i class="fa-regular fa-copy text-[#4e5f3e] dark:text-[#5FAEBE]"></i> Copy Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Community & Direct Channels -->
    <section class="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#9caf88]/45 dark:border-[#1c4452]">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
            <a href="https://www.youtube.com/@carbonesg" target="_blank" rel="noopener noreferrer" class="p-5 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] hover:border-[#d9541e] dark:hover:border-rose-500/60 flex items-start gap-4 shadow-sm transition-colors group">
                <div class="w-10 h-10 rounded-lg bg-[#d9541e]/15 text-[#d9541e] dark:bg-rose-500/15 dark:text-rose-500 flex items-center justify-center text-lg flex-shrink-0">
                    <i class="fa-brands fa-youtube"></i>
                </div>
                <div>
                    <div class="font-bold text-[#1f261c] dark:text-white group-hover:text-[#d9541e] dark:group-hover:text-rose-400 transition-colors">YouTube (@carbonesg)</div>
                    <p class="text-[#646f5e] dark:text-slate-400 text-xs mt-1">Watch walkthroughs, tutorials &amp; feature demos</p>
                </div>
            </a>

            <a href="https://github.com/carbonservices/carbon-engine/issues" target="_blank" rel="noopener noreferrer" class="p-5 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] hover:border-[#d9541e] dark:hover:border-[#5FAEBE] flex items-start gap-4 shadow-sm transition-colors group">
                <div class="w-10 h-10 rounded-lg bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center text-lg flex-shrink-0">
                    <i class="fa-brands fa-github"></i>
                </div>
                <div>
                    <div class="font-bold text-[#1f261c] dark:text-white group-hover:text-[#d9541e] dark:group-hover:text-[#5FAEBE] transition-colors">GitHub &amp; Issues 🐞</div>
                    <p class="text-[#646f5e] dark:text-slate-400 text-xs mt-1">Inspect source code or report bugs publicly</p>
                </div>
            </a>

            <a href="https://www.linkedin.com/company/carbonesg" target="_blank" rel="noopener noreferrer" class="p-5 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] hover:border-[#d9541e] dark:hover:border-[#5FAEBE] flex items-start gap-4 shadow-sm transition-colors group">
                <div class="w-10 h-10 rounded-lg bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center text-lg flex-shrink-0">
                    <i class="fa-brands fa-linkedin-in"></i>
                </div>
                <div>
                    <div class="font-bold text-[#1f261c] dark:text-white group-hover:text-[#d9541e] dark:group-hover:text-[#5FAEBE] transition-colors">LinkedIn</div>
                    <p class="text-[#646f5e] dark:text-slate-400 text-xs mt-1">Regulatory updates &amp; case studies</p>
                </div>
            </a>

            <a href="mailto:carbon.esgreports@gmail.com" class="p-5 rounded-xl border border-[#9caf88]/45 dark:border-[#1c4452] bg-[#fcfbf7] dark:bg-[#0f2932] hover:border-[#d9541e] dark:hover:border-[#5FAEBE] flex items-start gap-4 shadow-sm transition-colors group">
                <div class="w-10 h-10 rounded-lg bg-[#9caf88]/25 text-[#37462c] dark:bg-[#5FAEBE]/15 dark:text-[#5FAEBE] flex items-center justify-center text-lg flex-shrink-0">
                    <i class="fa-solid fa-envelope"></i>
                </div>
                <div>
                    <div class="font-bold text-[#1f261c] dark:text-white group-hover:text-[#d9541e] dark:group-hover:text-[#5FAEBE] transition-colors">Direct Email</div>
                    <p class="text-[#646f5e] dark:text-slate-400 text-xs mt-1 font-mono break-all">carbon.esgreports@gmail.com</p>
                </div>
            </a>
        </div>
    </section>

    <script>
        (function () {
            const HOST_EMAIL = 'carbon.esgreports@gmail.com';
            const TOPICS = {
                brsr: {
                    title: 'BRSR Core & GRI Readiness',
                    duration: 30,
                    agenda: [
                        '- Review current BRSR Core / GRI reporting scope and filing timeline',
                        '- Walk through 9-attribute formulas and mass-balance validation checks',
                        '- Discuss auditor-ready HTML and PDF exports'
                    ].join('\\n')
                },
                engine: {
                    title: 'Carbon Engine Desktop Demo',
                    duration: 30,
                    agenda: [
                        '- Live walkthrough of local ingestion (PDFs, Excel sheets, receipt images)',
                        '- Automated filling of mandatory metrics and narratives using BRSR linguistics',
                        '- Reviewing, manually editing, and exporting inferred results'
                    ].join('\\n')
                },
                factors: {
                    title: 'Custom Factors & Exports',
                    duration: 30,
                    agenda: [
                        '- Review sector-specific emission factors and unit scaling requirements',
                        '- Discuss spreadsheet imports and JSON workspace portability',
                        '- Plan custom calculation or export workflow adjustments'
                    ].join('\\n')
                },
                advisory: {
                    title: 'Consultant Team Onboarding',
                    duration: 30,
                    agenda: [
                        '- Structure repeatable multi-client workspaces for ESG advisory teams',
                        '- Streamline client evidence collection to final BRSR submission',
                        '- Plan team onboarding and live walkthrough resources'
                    ].join('\\n')
                },
                security: {
                    title: 'Security & Offline Review',
                    duration: 20,
                    agenda: [
                        '- Verify zero-cloud local execution and offline AI processing model',
                        '- Review SEBI PIT confidentiality safeguards for unpublished financial data',
                        '- Discuss open-source builds and internal workstation IT checklist'
                    ].join('\\n')
                }
            };

            const SLOTS_IST = [
                { hour: 10, min: 0, label: '10:00 AM' },
                { hour: 11, min: 30, label: '11:30 AM' },
                { hour: 14, min: 0, label: '02:00 PM' },
                { hour: 15, min: 30, label: '03:30 PM' },
                { hour: 17, min: 0, label: '05:00 PM' },
                { hour: 18, min: 30, label: '06:30 PM' }
            ];

            const MONTH_NAMES = [
                'January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'
            ];

            function getNextBookableDate() {
                const now = new Date();
                const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
                if (d.getDay() === 0) d.setDate(d.getDate() + 1);
                return d;
            }

            const today = new Date();
            const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
            const initialDate = getNextBookableDate();

            const state = {
                topicKey: 'brsr',
                viewYear: initialDate.getFullYear(),
                viewMonth: initialDate.getMonth(),
                selectedDate: initialDate,
                slotIndex: 1,
                agendaCustomized: false
            };

            const topicCards = document.querySelectorAll('.topic-card');
            const calMonthLabel = document.getElementById('cal-month-label');
            const calPrevBtn = document.getElementById('cal-prev');
            const calNextBtn = document.getElementById('cal-next');
            const calDaysEl = document.getElementById('cal-days');
            const timeSlotsEl = document.getElementById('time-slots');
            const slotDateLabel = document.getElementById('slot-date-label');
            const summaryTopicEl = document.getElementById('summary-topic');
            const summaryDateTimeEl = document.getElementById('summary-datetime');
            const summaryLocalTimeEl = document.getElementById('summary-local-time');
            const nameInput = document.getElementById('sched-name');
            const emailInput = document.getElementById('sched-email');
            const orgInput = document.getElementById('sched-org');
            const agendaInput = document.getElementById('sched-agenda');
            const resetAgendaBtn = document.getElementById('reset-agenda-btn');
            const statusEl = document.getElementById('sched-status');

            function pad2(n) {
                return String(n).padStart(2, '0');
            }

            function sameDate(a, b) {
                return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
            }

            function getSlotUtcRange() {
                const d = state.selectedDate;
                const slot = SLOTS_IST[state.slotIndex];
                const duration = TOPICS[state.topicKey].duration;
                // IST is fixed UTC+05:30 (330 minutes ahead of UTC)
                const startMs = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), slot.hour, slot.min) - (330 * 60000);
                const endMs = startMs + (duration * 60000);
                return { start: new Date(startMs), end: new Date(endMs), slot, duration };
            }

            function formatGCalDate(date) {
                return date.toISOString().replace(/[-:]/g, '').replace(/\\.\\d{3}Z$/, 'Z');
            }

            function formatLocalSlot(date) {
                try {
                    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local';
                    const formatted = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    return { tz, formatted };
                } catch (e) {
                    return null;
                }
            }

            function renderTopics() {
                topicCards.forEach(card => {
                    const active = card.dataset.topic === state.topicKey;
                    if (active) {
                        card.className = 'topic-card text-left p-4 rounded-xl border-2 border-[#d9541e] bg-[#9caf88]/20 dark:border-[#f97316] dark:bg-[#0f2932] shadow-sm transition-all flex flex-col justify-between gap-3';
                    } else {
                        card.className = 'topic-card text-left p-4 rounded-xl border border-[#9caf88]/45 bg-[#fcfbf7] hover:border-[#d9541e] dark:border-[#1c4452] dark:bg-[#0f2932] dark:hover:border-[#5FAEBE] shadow-sm transition-all flex flex-col justify-between gap-3';
                    }
                });
            }

            function renderCalendar() {
                calMonthLabel.textContent = MONTH_NAMES[state.viewMonth] + ' ' + state.viewYear;
                const isFirstVisibleMonth = (state.viewYear < today.getFullYear()) ||
                    (state.viewYear === today.getFullYear() && state.viewMonth <= today.getMonth());
                calPrevBtn.disabled = isFirstVisibleMonth;

                const firstDay = new Date(state.viewYear, state.viewMonth, 1).getDay();
                const daysInMonth = new Date(state.viewYear, state.viewMonth + 1, 0).getDate();
                calDaysEl.innerHTML = '';

                for (let i = 0; i < firstDay; i++) {
                    const blank = document.createElement('div');
                    blank.className = 'h-10';
                    calDaysEl.appendChild(blank);
                }

                for (let day = 1; day <= daysInMonth; day++) {
                    const cellDate = new Date(state.viewYear, state.viewMonth, day);
                    const isPast = cellDate < todayMidnight;
                    const isSunday = cellDate.getDay() === 0;
                    const isDisabled = isPast || isSunday;
                    const isSelected = sameDate(cellDate, state.selectedDate);
                    const isToday = sameDate(cellDate, todayMidnight);

                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.textContent = String(day);
                    btn.disabled = isDisabled;
                    btn.setAttribute('aria-label', cellDate.toDateString());

                    if (isSelected) {
                        btn.className = 'h-10 rounded-lg bg-[#d9541e] text-white dark:bg-[#f97316] dark:text-[#09181e] font-bold text-xs shadow-sm transition-all';
                    } else if (isDisabled) {
                        btn.className = 'h-10 rounded-lg text-[#9caf88]/55 dark:text-slate-600 text-xs cursor-not-allowed';
                    } else if (isToday) {
                        btn.className = 'h-10 rounded-lg border border-[#9caf88] text-[#37462c] hover:bg-[#9caf88]/20 dark:border-[#5FAEBE] dark:text-[#5FAEBE] dark:hover:bg-[#5FAEBE]/15 font-bold text-xs transition-colors';
                    } else {
                        btn.className = 'h-10 rounded-lg bg-[#f7f5ef] dark:bg-[#09181e] text-[#1f261c] dark:text-slate-200 hover:border hover:border-[#d9541e] hover:text-[#d9541e] dark:hover:border-[#5FAEBE] dark:hover:text-[#5FAEBE] font-medium text-xs transition-colors';
                    }

                    if (!isDisabled) {
                        btn.addEventListener('click', () => {
                            state.selectedDate = cellDate;
                            renderCalendar();
                            renderSlots();
                            renderSummary();
                        });
                    }
                    calDaysEl.appendChild(btn);
                }
            }

            function renderSlots() {
                slotDateLabel.textContent = state.selectedDate.toLocaleDateString(undefined, {
                    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
                });
                timeSlotsEl.innerHTML = '';

                SLOTS_IST.forEach((slot, idx) => {
                    const active = idx === state.slotIndex;
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.textContent = slot.label + ' IST';
                    btn.className = active
                        ? 'py-2.5 px-3 rounded-lg bg-[#d9541e] text-white dark:bg-[#f97316] dark:text-[#09181e] font-bold text-xs shadow-sm transition-all'
                        : 'py-2.5 px-3 rounded-lg bg-[#f7f5ef] dark:bg-[#09181e] border border-[#9caf88]/50 dark:border-[#1c4452] text-[#283124] dark:text-slate-200 hover:border-[#d9541e] dark:hover:border-[#5FAEBE] font-medium text-xs transition-colors';
                    btn.addEventListener('click', () => {
                        state.slotIndex = idx;
                        renderSlots();
                        renderSummary();
                    });
                    timeSlotsEl.appendChild(btn);
                });
            }

            function renderSummary() {
                const topic = TOPICS[state.topicKey];
                const { start, slot, duration } = getSlotUtcRange();
                const dateStr = state.selectedDate.toLocaleDateString(undefined, {
                    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
                });
                summaryTopicEl.textContent = topic.title + ' (' + duration + ' min)';
                summaryDateTimeEl.textContent = dateStr + ' at ' + slot.label + ' IST';
                const localInfo = formatLocalSlot(start);
                if (localInfo && localInfo.tz !== 'Asia/Kolkata' && localInfo.tz !== 'Asia/Calcutta') {
                    summaryLocalTimeEl.textContent = 'Your local time (' + localInfo.tz + '): ' + localInfo.formatted;
                } else {
                    summaryLocalTimeEl.textContent = 'Timezone: India Standard Time (Asia/Kolkata)';
                }
            }

            function getBookingPayload() {
                const topic = TOPICS[state.topicKey];
                const { start, end, slot, duration } = getSlotUtcRange();
                const name = nameInput.value.trim();
                const email = emailInput.value.trim();
                const org = orgInput.value.trim();
                const agenda = agendaInput.value.trim() || topic.agenda;

                const title = '[Carbon ESG] ' + topic.title + (org ? ' - ' + org : (name ? ' - ' + name : ''));
                const detailsLines = [
                    'Topic: ' + topic.title + ' (' + duration + ' min)',
                    'Scheduled Time: ' + state.selectedDate.toDateString() + ' at ' + slot.label + ' IST',
                    name ? 'Requested by: ' + name + (org ? ' (' + org + ')' : '') : '',
                    email ? 'Contact Email: ' + email : '',
                    '',
                    'Agenda:',
                    agenda
                ].filter(line => line !== '');

                return {
                    topic,
                    start,
                    end,
                    slot,
                    name,
                    email,
                    org,
                    agenda,
                    title,
                    detailsText: detailsLines.join('\\n')
                };
            }

            function validateUserInputs() {
                const name = nameInput.value.trim();
                const email = emailInput.value.trim();
                if (!name || !email || !email.includes('@')) {
                    statusEl.className = 'p-3.5 rounded-xl text-xs font-medium bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30';
                    statusEl.textContent = 'Please enter your name and a valid work email before scheduling so we know who is joining.';
                    if (!name) nameInput.focus();
                    else emailInput.focus();
                    return false;
                }
                return true;
            }

            function showSuccessStatus(message, extraUrl, extraLabel) {
                statusEl.className = 'p-3.5 rounded-xl text-xs font-medium bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 space-y-1.5';
                statusEl.textContent = '';
                const p = document.createElement('div');
                p.textContent = message;
                statusEl.appendChild(p);
                if (extraUrl) {
                    const a = document.createElement('a');
                    a.href = extraUrl;
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';
                    a.className = 'inline-block underline font-semibold';
                    a.textContent = extraLabel;
                    statusEl.appendChild(a);
                }
            }

            function buildGoogleCalendarUrl(info) {
                const params = new URLSearchParams({
                    action: 'TEMPLATE',
                    text: info.title,
                    dates: formatGCalDate(info.start) + '/' + formatGCalDate(info.end),
                    details: info.detailsText,
                    add: HOST_EMAIL
                });
                return 'https://calendar.google.com/calendar/render?' + params.toString();
            }

            function buildOutlookUrl(info) {
                const params = new URLSearchParams({
                    path: '/calendar/action/compose',
                    rru: 'addevent',
                    subject: info.title,
                    startdt: info.start.toISOString(),
                    enddt: info.end.toISOString(),
                    body: info.detailsText,
                    to: HOST_EMAIL
                });
                return 'https://outlook.live.com/calendar/0/deeplink/compose?' + params.toString();
            }

            function downloadIcsFile(info) {
                const esc = (s) => String(s).replace(/\\\\/g, '\\\\\\\\').replace(/\\n/g, '\\\\n').replace(/,/g, '\\\\,').replace(/;/g, '\\\\;');
                const uid = 'carbonesg-' + Date.now() + '@carbonesg.online';
                const nowStamp = formatGCalDate(new Date());
                const icsLines = [
                    'BEGIN:VCALENDAR',
                    'VERSION:2.0',
                    'PRODID:-//Carbon Services//Carbon ESG Scheduler//EN',
                    'METHOD:REQUEST',
                    'BEGIN:VEVENT',
                    'UID:' + uid,
                    'DTSTAMP:' + nowStamp,
                    'DTSTART:' + formatGCalDate(info.start),
                    'DTEND:' + formatGCalDate(info.end),
                    'SUMMARY:' + esc(info.title),
                    'DESCRIPTION:' + esc(info.detailsText),
                    'ATTENDEE;CN="Carbon Services";RSVP=TRUE:mailto:' + HOST_EMAIL,
                    info.email ? 'ORGANIZER;CN="' + esc(info.name) + '":mailto:' + info.email : '',
                    'END:VEVENT',
                    'END:VCALENDAR'
                ].filter(Boolean).join('\\r\\n');

                const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = 'carbon-esg-meeting-' + state.selectedDate.getFullYear() + '-' + pad2(state.selectedDate.getMonth() + 1) + '-' + pad2(state.selectedDate.getDate()) + '.ics';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                setTimeout(() => URL.revokeObjectURL(url), 1000);
            }

            // Wire up topic cards
            topicCards.forEach(card => {
                card.addEventListener('click', () => {
                    const key = card.dataset.topic;
                    if (!TOPICS[key]) return;
                    state.topicKey = key;
                    if (!state.agendaCustomized) {
                        agendaInput.value = TOPICS[key].agenda;
                    }
                    renderTopics();
                    renderSummary();
                });
            });

            agendaInput.addEventListener('input', () => {
                state.agendaCustomized = true;
            });

            resetAgendaBtn.addEventListener('click', () => {
                state.agendaCustomized = false;
                agendaInput.value = TOPICS[state.topicKey].agenda;
            });

            calPrevBtn.addEventListener('click', () => {
                if (state.viewMonth === 0) {
                    state.viewMonth = 11;
                    state.viewYear -= 1;
                } else {
                    state.viewMonth -= 1;
                }
                renderCalendar();
            });

            calNextBtn.addEventListener('click', () => {
                if (state.viewMonth === 11) {
                    state.viewMonth = 0;
                    state.viewYear += 1;
                } else {
                    state.viewMonth += 1;
                }
                renderCalendar();
            });

            document.getElementById('schedule-gcal-btn').addEventListener('click', () => {
                if (!validateUserInputs()) return;
                const info = getBookingPayload();
                const gcalUrl = buildGoogleCalendarUrl(info);
                window.open(gcalUrl, '_blank', 'noopener,noreferrer');
                showSuccessStatus(
                    'Google Calendar opened with carbon.esgreports@gmail.com and your agenda pre-filled. Click Save in Google Calendar to send the invite.',
                    gcalUrl,
                    'Open Google Calendar link again ->'
                );
            });

            document.getElementById('schedule-ics-btn').addEventListener('click', () => {
                if (!validateUserInputs()) return;
                const info = getBookingPayload();
                downloadIcsFile(info);
                showSuccessStatus('Downloaded .ics calendar file. Open it in Outlook, Apple Calendar, or Thunderbird and send to carbon.esgreports@gmail.com.');
            });

            document.getElementById('schedule-outlook-btn').addEventListener('click', () => {
                if (!validateUserInputs()) return;
                const info = getBookingPayload();
                const outlookUrl = buildOutlookUrl(info);
                window.open(outlookUrl, '_blank', 'noopener,noreferrer');
                showSuccessStatus(
                    'Outlook Calendar opened with your selected time slot and agenda.',
                    outlookUrl,
                    'Open Outlook Calendar link again ->'
                );
            });

            document.getElementById('copy-agenda-btn').addEventListener('click', async () => {
                const info = getBookingPayload();
                const text = info.title + '\\nGuest: ' + HOST_EMAIL + '\\n\\n' + info.detailsText;
                try {
                    await navigator.clipboard.writeText(text);
                    showSuccessStatus('Copied meeting slot, agenda, and host email (carbon.esgreports@gmail.com) to your clipboard.');
                } catch (err) {
                    showSuccessStatus('Host email: carbon.esgreports@gmail.com | Slot: ' + summaryDateTimeEl.textContent);
                }
            });

            // Initialize topic from query parameter if provided (e.g. ?topic=engine)
            try {
                const params = new URLSearchParams(window.location.search);
                const qTopic = params.get('topic');
                if (qTopic && TOPICS[qTopic]) {
                    state.topicKey = qTopic;
                }
            } catch (e) {}

            agendaInput.value = TOPICS[state.topicKey].agenda;
            renderTopics();
            renderCalendar();
            renderSlots();
            renderSummary();
        })();
    </script>
    `;

    return renderLayout({
        title: 'Schedule a Meeting | Carbon ESG',
        description: 'Pick an ESG consulting or Carbon Engine topic, choose a calendar date and time slot, and schedule a meeting directly with Carbon Services.',
        keywords: 'schedule ESG consultation, BRSR Core advisory meeting, Carbon Engine demo call, Carbon Services contact',
        canonical: 'https://carbonesg.online/contact',
        activeNav: 'contact',
        breadcrumbs,
        schema,
        content
    });
}

module.exports = { renderContactPage };
