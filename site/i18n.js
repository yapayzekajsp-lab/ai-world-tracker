(function () {
  "use strict";

  var STORAGE_KEY = "awt_lang";
  var DEFAULT_LANG = "en";
  var I18N = {
    en: {
      "meta.titleIndex": "AI News and Jobs Dashboard | AI World Tracker",
      "meta.titleJob": "AI and Your Job: 14 Occupation Profiles | AI World Tracker",
      "meta.titleBrief": "Daily AI News Brief | AI World Tracker",
      "meta.titleExplorer": "AI Impact by Occupation, Sector and Country | AI World Tracker",
      "meta.titleMethodology": "Methodology and Sources | AI World Tracker",

      "common.skip": "Skip to main content",
      "common.sort": "Sort by",
      "common.dashboard": "Dashboard",
      "nav.trends": "What's next?",
      "nav.charts": "Charts",
      "common.jobs": "Job Profiles",
      "common.dailyBrief": "Daily Brief",
      "common.impactExplorer": "Impact Explorer",
      "common.methodology": "Methodology",
      "common.subscribe": "Subscribe free",
      "common.readSource": "Read original source",
      "common.copySummary": "Copy summary",
      "common.copied": "Copied!",
      "common.copyFailed": "Could not copy",
      "common.shareX": "Share on X",
      "common.shareLinkedIn": "Share on LinkedIn",
      "common.downloadCsv": "Download CSV",
      "common.downloadJson": "Download JSON",
      "common.downloadView": "Download current view",
      "common.clearFilters": "Clear filters",
      "common.showMore": "Show {{n}} more",
      "common.loading": "Loading…",
      "common.noData": "No data yet.",
      "common.weeklyDigest": "Free weekly digest",
      "common.newsletterText": "Get a crisp 5-minute weekly summary of verified AI signals across 14 occupations, sectors, and countries — delivered free on Substack.",
      "common.updatedDaily": "Updated daily at 08:15 TRT (05:15 UTC)",
      "common.evidenceLed": "Evidence-led · Source-linked",
      "common.copyright": "© 2026 AI World Tracker",
      "common.footer": "© 2026 AI World Tracker · Kanıt temelli · Kaynak bağlantılı · Her gün 08:15 TRT (05:15 UTC) güncellenir",
      "common.footer": "© 2026 AI World Tracker · Evidence-led · Source-linked · Updated daily at 08:15 TRT (05:15 UTC)",
      "common.language": "Language / Dil",
      "common.typeProduct": "Announcement / Product",
      "common.typeSignal": "Field / Signal",
      "common.typeResearch": "Research",
      "common.whyItMatters": "Why it matters",
      "common.whyNoSummary": "Summary not provided by publisher feed — open the original source to read.",
      "common.matches": "Matches: {{jobs}} · {{sectors}}",
      "common.noSignal": "No strong signal match yet",
      "common.noSignalDetail": "No approved impact record currently matches this occupation. This is not evidence that no AI activity exists.",
      "common.latestEmpty": "No curated developments published yet.",
      "common.openProfile": "Open full profile",
      "common.copy": "Copy",
      "common.close": "Close",
      "common.filterCountry": "Country",
      "common.filterTag": "Tag",
      "common.filterOccupation": "Occupation",
      "common.filterSignal": "Signal",
      "common.filterSearch": "Search",
      "common.filterSource": "Source",
      "common.all": "All",
      "common.period": "Period",
      "common.latestStories": "Latest stories",

      "index.eyebrow": "Evidence-first · 19 tracked sources · 14 occupations",
      "index.h1": "AI's impact,<br><em>day by day.</em>",
      "index.lead": "Tracking official AI releases, research papers, and high-confidence topic signals across occupations, sectors, and countries. No fabricated global automation percentages.",
      "index.notice": "Counters track curated news and high-confidence topic mentions, not actual automation rates or job losses. A country or job mention alone does not prove workplace adoption.",
      "index.loadingSnapshot": "Loading latest snapshot…",
      "index.updated": "Latest snapshot (UTC): {{date}} · Updated daily at 08:15 TRT (05:15 UTC)",
      "index.updatedReady": "Ready for the first daily snapshot.",
      "index.counterLabel": "Tracked occupation coverage",
      "index.covCalculating": "Calculating live coverage…",
      "index.covCaption": "Not an automation rate — shows how many of the 14 tracked occupations have at least 1 high-confidence curated match.",
      "index.covPct": "{{pct}}% of tracked roles have high-confidence signals",
      "index.weekNews": "{{n}} news",
      "index.weekSignals": "{{n}} signals",
      "index.noWeekNews": "No news in the last 7 days.",
      "index.heatmapAxis": "Occupation × Sector",
      "index.chartPartial": "Showing {{n}} snapshots · data starts {{date}}",
      "index.storiesToday": "Stories, last full day",
      "index.publishedToday": "Published {{date}} (UTC)",
      "index.curatedStories": "Curated stories",
      "index.inDailyBrief": "In Daily Brief",
      "index.impactRecords": "Impact records",
      "index.linkedEvidence": "Linked evidence cards",
      "index.jobTopics": "Job topics",
      "index.ofTracked": "Of 14 tracked",
      "index.sectorsCountries": "Sectors / countries",
      "index.distinctMentions": "Distinct mentions",
      "index.liveBreakdown": "Live signal breakdown",
      "index.liveBreakdownDesc": "Calculated directly from current curated JSON data.",
      "index.exploreAll": "Explore all signals →",
      "index.topOccupations": "Top mentioned occupations",
      "index.selectBar": "Select any bar to open its profile.",
      "index.impactTypes": "Impact signal types",
      "index.ruleBased": "Rule-based classifications.",
      "index.sourceBalance": "Source balance (Daily Brief)",
      "index.storiesPerFeed": "Stories per RSS feed.",
      "index.highlightsTitle": "Today's 3 Highlights",
      "index.highlightsDesc": "Curated picks across industry/product, workplace impact, and research.",
      "index.viewAll": "View all stories →",
      "index.occupationExplorer": "Occupation explorer",
      "index.occupationExplorerDesc": "Search all 14 tracked occupations to inspect tasks, skills, and linked evidence.",
      "index.searchJobPlaceholder": "Search a job… (e.g. HR specialist, Accountant)",
      "index.howToRead": "How to read the tracker",
      "index.exposure": "Exposure",
      "index.exposureDesc": "Tasks overlap with AI capabilities, signaling potential relevance — not actual workplace use.",
      "index.adoption": "Adoption",
      "index.adoptionDesc": "A defined organization or population reports actively using AI.",
      "index.automation": "Automation",
      "index.automationDesc": "AI reliably completes a defined task inside a measured workflow.",
      "index.transformation": "Transformation",
      "index.transformationDesc": "Evidence indicates changed workflows, skills, or job responsibilities.",
      "index.dailyHistory": "Daily history",
      "index.dailyHistoryDesc": "UTC snapshots are retained by date without duplicating re-runs.",
      "index.swipeHint": "Swipe horizontally to view all columns →",
      "index.tableDate": "Date",
      "index.tableStories": "Stories",
      "index.dayRunning": "so far",
      "index.tableImpacts": "Impact records",
      "index.tableJobs": "Job topics",
      "index.tableSectors": "Sector topics",
      "index.tableCountries": "Country mentions",
      "index.noSnapshots": "No snapshots yet.",

      "index.heroPlaceholder": "Search occupation…",
      "index.pickerLabel": "Select your occupation",
      "index.heroNoResults": "No matching occupation.",
      "index.summaryTitle": "Occupation snapshot",
      "index.summarySignals": "This week / total signals",
      "index.summaryTopSkill": "Top skill",
      "index.summaryLatest": "Latest 2 developments",
      "index.summaryNoSignalDetail": "No approved impact record currently matches this occupation. This is not evidence that no AI activity exists.",
      "index.whatChanged": "What changed this week?",
      "index.whatChangedDesc": "Calculated from the last 7 days of curated news and impact records.",
      "index.newStoriesSignals": "New stories / signals this week",
      "index.mostActiveSource": "Most active source",
      "index.newCountrySector": "New country / sector matches",
      "index.noNewCountrySector": "No new country or sector match in the last 7 days.",
      "index.weekCount": "{{n}} new items",
      "index.weekSource": "{{source}} · {{n}} stories",
      "index.weekCountries": "{{list}}",
      "index.highlightTypeProduct": "Announcement / Product",
      "index.highlightTypeSignal": "Field / Signal",
      "index.highlightTypeResearch": "Research",
      "index.whyMatched": "Matches: {{jobs}} · {{sectors}}",
      "index.heatmapTitle": "Occupation × Sector heatmap",
      "index.heatmapDesc": "Cell colour shows the number of approved impact records linking that occupation and sector. Click a cell to open its evidence in Impact Explorer.",
      "index.heatmapNoData": "No occupation-sector pairs with approved impact records yet.",
      "index.heatmapLegend": "Fewer → more records",
      "index.mapTitle": "Where the signals are",
      "index.mapDesc": "Click a country marker to filter its signals in Impact Explorer.",
      "index.mapNoData": "No country-tagged impact records yet.",
      "index.mapLegend": "Bubble size = number of approved impact records",
      "index.chartTitle": "Daily signal history",
      "index.chartDesc": "Approved news per day and cumulative impact records. Use 7D / 30D / 90D to change the window.",
      "index.tab7d": "7D",
      "index.tab30d": "30D",
      "index.tab90d": "90D",
      "index.chartNoData": "Not enough snapshot data to draw a chart yet.",
      "index.chartEmpty": "No snapshots in this window.",
      "index.tooltipDate": "Date",
      "index.tooltipNews": "Approved news",
      "index.tooltipImpacts": "Cumulative impacts",
      "index.quickSearchHint": "Press / to search",

      "job.eyebrow": "Occupation intelligence",
      "job.chooseLabel": "Choose an occupation (14 tracked)",
      "job.evidenceSnapshot": "Evidence snapshot",
      "job.reviewedSources": "Reviewed sources",
      "job.loadingEvidence": "Loading approved evidence…",
      "job.notice": "A topic match is not proof of workplace adoption, measured automation, causality, job loss or a change in employment.",
      "job.tasks": "Tasks to monitor",
      "job.tasksDesc": "Investigation areas, not claims of proven workplace change.",
      "job.skills": "Skills to monitor",
      "job.skillsDesc": "Potentially relevant capabilities, not a measured ranking.",
      "job.evidenceTitle": "Approved evidence linked to this occupation",
      "job.evidenceDesc": "Only high-confidence curated impact records are shown. Open the original source to verify context and methodology.",
      "job.loadingEvidenceList": "Loading evidence records…",
      "job.noEvidence": "No approved evidence found for this occupation yet. The current reviewed dataset has no matching record.",
      "job.noEvidenceData": "Could not load site/data/approved_impacts.json. Run the impact export command and check the file path.",
      "job.dataLoadError": "The profile loaded, but approved evidence data could not be read.",
      "job.noRecords": "No approved evidence records are currently linked to this occupation. This does not mean there is no AI activity.",
      "job.counts": ["Approved records", "Sources", "Evidence labels"],
      "job.matchTerms": "Matched terms",
      "job.snapshotText": "{{n}} approved record(s) are linked to this occupation in the current reviewed dataset.",
      "job.genericImpact": "AI development",
      "job.genericEvidence": "Evidence label not supplied",
      "job.noSource": "Source not specified",
      "job.noDate": "Publication date unavailable",
      "job.untitled": "Untitled source",
      "job.substackTitle": "Get weekly {{occupation}} digest via email",
      "job.substackText": "A short weekly email for {{occupation}}, curated from the same source-linked evidence shown here.",
      "job.substackCta": "Subscribe to the weekly digest",

      "brief.eyebrow": "Balanced feed · 12 trusted publishers",
      "brief.h1": "Daily AI <em>Brief</em>",
      "brief.loading": "Loading curated stories…",
      "brief.showing": "Showing",
      "brief.sources": "Sources",
      "brief.latestDate": "Latest date",
      "brief.searchPlaceholder": "Search headline, topic, or source…",
      "brief.sortNewest": "Newest first",
      "brief.sortOldest": "Oldest first",
      "brief.sortSource": "Source (A–Z)",
      "brief.noMatching": "No matching stories found. Try clearing your filters or search query.",
      "brief.noData": "data/approved_news.json could not be read.",
      "brief.summaryLine": "Showing {{shown}} of {{total}} curated stories",
      "brief.activeFilters": "Active filters — {{parts}} ({{n}} match{{es}})",
      "brief.typeProduct": "Announcement / Product",
      "brief.typeSignal": "Field / Signal",
      "brief.typeResearch": "Research",
      "brief.whyNoSummary": "Summary not provided by publisher feed — open the original source to read.",
      "brief.loadError": "Could not load approved news feed.",
      "brief.downloadView": "Download current view",
      "brief.count": "{{n}} curated stories from official and research feeds.",

      "explorer.eyebrow": "Occupations · Sectors · Countries",
      "explorer.h1": "Impact <em>Explorer</em>",
      "explorer.intro": "Curated high-confidence topic matches linking AI developments to jobs, industries, and countries. Click any sector or country chip to filter instantly.",
      "explorer.notice": "Topic matching is not proof of workplace adoption, causality, automation, or job displacement. Always verify the original source.",
      "explorer.matchingRecords": "Matching records",
      "explorer.occupations": "Occupations",
      "explorer.sectors": "Sectors",
      "explorer.countries": "Countries",
      "explorer.searchPlaceholder": "Search story, occupation, sector, or country…",
      "explorer.sortNewest": "Newest first",
      "explorer.sortSource": "Source (A–Z)",
      "explorer.noMatching": "No matching approved impact records found. Try clearing your filters.",
      "explorer.noData": "No approved impact data yet.",
      "explorer.activeFilters": "Active filters — {{parts}} ({{n}} match{{es}})",
      "explorer.showing": "Showing {{n}} high-confidence records · Click a sector or country chip to filter",
      "explorer.matchTerms": "Matched terms",
      "explorer.more": "+{{n}} more",
      "explorer.showFewer": "Show fewer",
      "explorer.downloadView": "Download current view",

      "method.eyebrow": "Open · Source-linked · Evidence-first",
      "method.h1": "How this tracker <em>works.</em>",
      "method.intro": "AI World Tracker is an open, zero-budget monitoring site built to track verifiable public signals about AI across occupations, sectors, and countries — without inventing global automation percentages.",
      "method.notice": "Core rule: A news mention is not proof of workplace adoption, measured automation, causality, or job displacement. Every card links back to its original publisher so readers can inspect methodology and context.",
      "method.conceptsTitle": "Four concepts we keep strictly separate",
      "method.conceptsDesc": "Public headlines frequently blur these ideas together. Our taxonomy distinguishes them explicitly:",
      "method.pipelineTitle": "Daily automated pipeline (08:15 TRT / 05:15 UTC)",
      "method.step1Title": "RSS / Atom collection & cleanup",
      "method.step1Desc": "Every day at 05:15 UTC (08:15 TRT), GitHub Actions fetches 19 official and research feeds using Python standard libraries only. HTML tags, arXiv RSS boilerplate prefixes, and inline LaTeX markers are cleaned automatically without altering currency values.",
      "method.step2Title": "Balanced curation",
      "method.step2Desc": "Up to 8 most recent entries per source are selected for Daily Brief so high-volume academic feeds (arXiv) do not drown out publisher announcements. Stories from general technology feeds (Ars Technica, MIT Technology Review) are kept only when they explicitly mention AI. Finance feeds (Bloomberg, The Wall Street Journal, MarketWatch and the Federal Reserve) are held to a stricter rule: the headline itself must mention AI.",
      "method.step3Title": "High-confidence impact mapping",
      "method.step3Desc": "Titles and summaries are matched with plural-aware, case-sensitive acronym checks (e.g., US vs. pronoun us) and context exclusion masks (e.g., excluding machine learning from Education and AI factory from Manufacturing). Only strong multi-word phrase matches or corroborated multi-term hits are published to Impact Explorer, with matched terms displayed transparently.",
      "method.step4Title": "UTC daily snapshot & publish",
      "method.step4Desc": "Snapshot counters are keyed by UTC date, so re-runs never duplicate a day. A day's story count is recalculated after the day ends, and GitHub Pages redeploys automatically.",
      "method.sourcesTitle": "19 tracked RSS sources",
      "method.whatTitle": "What we do not claim",
      "method.occupationsTitle": "14 tracked occupations",
      "method.what1": "No fabricated \"global share of work automated by AI\" percentage.",
      "method.exposure": "Exposure",
      "method.adoption": "Adoption",
      "method.automation": "Automation",
      "method.transformation": "Transformation",
      "method.exposureDesc": "Tasks overlap with AI capabilities, signaling potential relevance — not actual workplace use.",
      "method.adoptionDesc": "A defined organization, workforce, or study population reports actively using AI.",
      "method.automationDesc": "AI reliably completes a defined task inside a measured operational workflow.",
      "method.transformationDesc": "Evidence shows shifts in job tasks, workflows, required skills, or role responsibilities.",
      "method.what2": "A country mention in an article does not establish national AI adoption.",
      "method.what3": "An occupation mention does not prove wage changes or layoffs.",
      "method.what4": "Rule-based topic matches are discovery signals, not causal or economic estimates.",
      "method.what5": "<strong>Open code:</strong> Anyone can inspect the full pipeline, taxonomy, and update history in the public GitHub repository.",
      "method.occupationsDesc": "Select any role to inspect monitored tasks, skills, and linked evidence:",
      "meta.titleMonthly": "Monthly AI Brief for Managers (PDF) | AI World Tracker",
      "meta.titleSelfCheck": "30-Second AI Role Self-Check | AI World Tracker",
      "nav.managerBrief": "Manager Brief (PDF)",
      "nav.selfCheck": "Self-Check",
      "pro.eyebrow": "Pro / weekly deep brief",
      "pro.cardTitle": "Pro / Weekly Deep Brief",
      "pro.cardDesc": "Free today: daily summary, 14 profiles, self-check, one-page snapshot. Pro/deep-dive and the data archive are planned for the weekly newsletter.",
      "pro.freeLabel": "Free today",
      "pro.free1": "Daily summary and curated signals",
      "pro.free2": "All 14 occupation profiles",
      "pro.free3": "30-second role self-check",
      "pro.free4": "One-page manager snapshot",
      "pro.proLabel": "Planned in the Pro / weekly edition",
      "pro.pro1": "Weekly deep analysis for 1–3 selected roles",
      "pro.pro2": "Historical CSV/JSON data archive",
      "pro.pro3": "Monthly manager-ready PDF",
      "pro.cta": "Start free on Substack / join early access",
      "pro.note": "No credit card needed — free weekly updates.",
      "index.selfcheckCardEyebrow": "30-second self-check",
      "index.selfcheckCardTitle": "How much signal is in my role?",
      "index.selfcheckCardDesc": "Pick your role, tick your daily tasks, and see curated evidence — without invented automation percentages.",
      "index.selfcheckCardCta": "Try the 30-second check →",
      "selfcheck.title": "How much signal is in my role?",
      "selfcheck.lead": "A 30-second, honest look at curated evidence for your role. This is not a risk score, automation rate or job-loss forecast.",
      "selfcheck.roleLabel": "1. Choose your role",
      "selfcheck.rolePlaceholder": "Select a role…",
      "selfcheck.tasksLabel": "2. Tick the tasks you do daily",
      "selfcheck.tasksHelp": "Choose all that apply. Signal records are occupation-level, not task-level automation.",
      "selfcheck.prompt": "Tick at least one task to see your snapshot.",
      "selfcheck.resultTitle": "Your signal snapshot",
      "selfcheck.resultSummary": "You marked {{n}} task(s). {{x}} have an approved role-level AI signal record; {{y}} have no strong current role-level signal.",
      "selfcheck.resultDetail": "This is a role-level view from approved_impacts.json; it does not claim task-level automation, adoption, causality or job loss.",
      "selfcheck.evidenceTitle": "Latest real evidence links",
      "selfcheck.evidenceRole": "Role-matched approved impact records",
      "selfcheck.evidenceGeneral": "No role-specific impact record. Latest verified news (not role-specific):",
      "selfcheck.evidenceEmpty": "No approved evidence record is available for this role yet.",
      "selfcheck.skillsTitle": "Skill suggestions from your profile",
      "selfcheck.copy": "Copy result",
      "selfcheck.copied": "Copied!",
      "selfcheck.copyFailed": "Could not copy",
      "selfcheck.shareX": "Share on X",
      "selfcheck.shareLinkedIn": "Share on LinkedIn",
      "selfcheck.substackCta": "Get this role's weekly change by email",
      "selfcheck.reset": "Reset",
      "selfcheck.loading": "Loading role and evidence data…",
      "selfcheck.dataError": "Could not load the data files. Please try again later.",
      "selfcheck.noRoleRecords": "No approved impact record matches this occupation yet.",
      "selfcheck.generalNews": "Latest verified news (not role-specific)",
      "selfcheck.taskLevelNote": "Signal records are occupation-level; the tool does not claim task-level automation.",
      "selfcheck.resultsCount": "{{n}} marked task(s)",
      "job.taskImpactTitle": "Task-level AI impact breakdown",
      "job.taskImpactDesc": "Each core task is labelled qualitatively as AI-accelerated/supported or human judgement/accountability critical. These are not measured automation percentages.",
      "job.accelerated": "Accelerable / AI-supported",
      "job.human": "Human judgement & accountability critical",
      "job.planTitle": "30-day action plan",
      "job.planDesc": "A simple four-week plan. Weeks 1–2 focus on a quick habit, verification and privacy practice; weeks 3–4 point to the Pro/deep-dive and weekly newsletter.",
      "job.planWeek1Title": "Week 1 — Map & quick habit",
      "job.planWeek1Text": "Pick one task you do daily (for example {{task}}) and one skill to strengthen (for example {{skill}}). Write a short before/after note; no sensitive data.",
      "job.planWeek2Title": "Week 2 — Verify & privacy",
      "job.planWeek2Text": "Check the AI output against the original source, use an approved or anonymised example, and document where a human must review the result.",
      "job.planWeeks34Title": "Weeks 3–4 — Deepen / Pro",
      "job.planWeeks34Text": "Build a small reusable workflow or template, review it with a colleague, and decide what to deepen. This is the Pro/deep-dive and weekly-newsletter layer.",
      "job.planProTag": "Pro version / weekly newsletter",
      "job.planProText": "The weekly deep brief and the Pro data/archive layer are planned for the Substack edition.",
      "job.planSubstackCta": "See the weekly edition / early access ↗",
      "job.planSelfCheck": "Try the 30-second self-check for this role →",
      "common.archiveNote": "Pro / researcher data archive and weekly deep brief →",
      "monthly.title": "AI Workplace Snapshot — {{monthYear}}",
      "monthly.generated": "Generated (UTC): {{generated}}",
      "monthly.print": "Save as PDF / Print",
      "monthly.printHint": "The print button is hidden in print; use your browser's Save as PDF.",
      "monthly.metricsNews": "News articles",
      "monthly.metricsStrong": "Strong impact records",
      "monthly.metricsOccupations": "Occupations",
      "monthly.metricsSectors": "Sectors",
      "monthly.metricsCountries": "Countries",
      "monthly.topOccupations": "Top 5 occupations by impact records",
      "monthly.topSources": "Top 5 sources by news articles",
      "monthly.signalProduct": "Product",
      "monthly.signalField": "Field",
      "monthly.signalResearch": "Research",
      "monthly.signalNoData": "No curated signal in this category yet.",
      "monthly.methodology": "Methodology note",
      "monthly.methodologyText": "A mention is not adoption, measured automation, causality or job loss. Strong impact records are curated records with a specific impact type (task automation, AI adoption or AI assistance); general AI-development signals are shown separately. All records are approved/high-confidence but evidence levels vary.",
      "monthly.sources": "Sources",
      "monthly.sourceLinks": "Open the original source",
      "monthly.noData": "No data yet.",
      "monthly.intro": "A one-page, data-driven snapshot of the selected month's curated news and high-confidence impact records. It is for orientation, not a measurement of adoption, automation or job loss.",
      "selfcheck.eyebrow": "30-second role self-check",
    },
    tr: {
      "meta.titleIndex": "Yapay Zekâ Haberleri ve Meslekler Paneli | AI World Tracker",
      "meta.titleJob": "Yapay Zekâ ve Meslekler: 14 Meslek Profili | AI World Tracker",
      "meta.titleBrief": "Günlük Yapay Zekâ Haberleri | AI World Tracker",
      "meta.titleExplorer": "Mesleğe, Sektöre ve Ülkeye Göre Yapay Zekâ Haberleri | AI World Tracker",
      "meta.titleMethodology": "Yöntem ve Kaynaklar | AI World Tracker",

      "common.skip": "İçeriğa atla",
      "common.sort": "Sıralama",
      "common.dashboard": "Gösterge Paneli",
      "nav.trends": "Sırada ne var?",
      "nav.charts": "Grafikler",
      "common.jobs": "Meslek Profilleri",
      "common.dailyBrief": "Günlük Brifing",
      "common.impactExplorer": "Etki Keşifçisi",
      "common.methodology": "Yöntem",
      "common.subscribe": "Ücretsiz abone ol",
      "common.readSource": "Orijinal kaynağı gör",
      "common.copySummary": "Özeti kopyala",
      "common.copied": "Kopyalandı!",
      "common.copyFailed": "Kopyalanamadı",
      "common.shareX": "X'te paylaş",
      "common.shareLinkedIn": "LinkedIn'de paylaş",
      "common.downloadCsv": "CSV indir",
      "common.downloadJson": "JSON indir",
      "common.downloadView": "Görünümü indir",
      "common.clearFilters": "Filtreleri temizle",
      "common.showMore": "{{n}} daha göster",
      "common.loading": "Yükleniyor…",
      "common.noData": "Henüz veri yok.",
      "common.weeklyDigest": "Ücretsiz haftalık özet",
      "common.newsletterText": "14 meslek ile sektör ve ülkelerdeki doğrulanmış AI sinyallerinin 5 dakikalık haftalık özeti, Substack'te ücretsiz.",
      "common.updatedDaily": "Her gün 08:15 TRT (05:15 UTC) güncellenir",
      "common.evidenceLed": "Kanıt temelli · Kaynak bağlantılı",
      "common.copyright": "© 2026 AI World Tracker",
      "common.footer": "© 2026 AI World Tracker · Kanıt temelli · Kaynak bağlantılı · Her gün 08:15 TRT'de (05:15 UTC) güncellenir",
      "common.language": "Language / Dil",
      "common.typeProduct": "Duyuru",
      "common.typeSignal": "Saha sinyali",
      "common.typeResearch": "Araştırma",
      "common.whyItMatters": "Neden önemli?",
      "common.whyNoSummary": "Kaynak akışında özet yok; ayrıntılar için orijinal habere bakın.",
      "common.matches": "Eşleşmeler: {{jobs}} · {{sectors}}",
      "common.noSignal": "Henüz güçlü sinyal eşleşmesi yok",
      "common.noSignalDetail": "Bu mesleğe bağlı onaylanmış etki kaydı henüz yok. Bu, AI'nin etkisi olmadığı anlamına gelmez.",
      "common.latestEmpty": "Henüz seçilmiş bir gelişme yayınlanmadı.",
      "common.openProfile": "Tam profili aç",
      "common.copy": "Kopyala",
      "common.close": "Kapat",
      "common.filterCountry": "Ülke",
      "common.filterTag": "Etiket",
      "common.filterOccupation": "Meslek",
      "common.filterSignal": "Sinyal",
      "common.filterSearch": "Arama",
      "common.filterSource": "Kaynak",
      "common.all": "Tümü",
      "common.period": "Dönem",
      "common.latestStories": "Son haberler",

      "index.eyebrow": "Önce kanıt · 19 izlenen kaynak · 14 meslek",
      "index.h1": "Yapay zekânın etkisi,<br><em>gün gün.</em>",
      "index.lead": "Resmî AI duyurularını, araştırma makalelerini ve meslek, sektör ve ülkelere dair yüksek güvenilirlikli konu sinyallerini takip ediyoruz. Uydurma küresel otomasyon yüzdeleri yok.",
      "index.notice": "Sayaçlar seçilmiş haberleri ve yüksek güvenilirlikli konu eşleşmelerini gösterir; otomasyon oranı veya iş kaybı ölçmez. Bir ülkenin veya mesleğin haberde geçmesi, iş yerinde AI kullanıldığını tek başına kanıtlamaz.",
      "index.loadingSnapshot": "En son anlık görüntü yükleniyor…",
      "index.updated": "En son anlık görüntü (UTC): {{date}} · Her gün 08:15 TRT (05:15 UTC) güncellenir",
      "index.updatedReady": "İlk günlük anlık görüntü için hazır.",
      "index.counterLabel": "İzlenen meslek kapsamı",
      "index.covCalculating": "Canlı kapsam hesaplanıyor…",
      "index.covCaption": "Otomasyon oranı değildir. İzlenen 14 meslekten kaçının en az 1 yüksek güvenilirlikli eşleşmesi olduğunu gösterir.",
      "index.covPct": "Kapsam: %{{pct}} · yüksek güvenilirlikli sinyali olan meslekler",
      "index.weekNews": "{{n}} haber",
      "index.weekSignals": "{{n}} sinyal",
      "index.noWeekNews": "Son 7 günde haber yok.",
      "index.heatmapAxis": "Meslek × Sektör",
      "index.chartPartial": "{{n}} anlık görüntü gösteriliyor · veriler {{date}} tarihinde başlıyor",
      "index.storiesToday": "Son tam günün haberleri",
      "index.publishedToday": "{{date}} tarihinde yayınlandı (UTC)",
      "index.curatedStories": "Seçilmiş haberler",
      "index.inDailyBrief": "Günlük Brifing'de",
      "index.impactRecords": "Etki kayıtları",
      "index.linkedEvidence": "Bağlantılı kanıt kartları",
      "index.jobTopics": "Meslek konuları",
      "index.ofTracked": "İzlenen 14 meslek içinde",
      "index.sectorsCountries": "Sektör / ülke",
      "index.distinctMentions": "Farklı eşleşmeler",
      "index.liveBreakdown": "Canlı sinyal dağılımı",
      "index.liveBreakdownDesc": "Doğrudan güncel haber ve etki verisinden hesaplanır.",
      "index.exploreAll": "Tüm sinyalleri keşfet →",
      "index.topOccupations": "En çok geçen meslekler",
      "index.selectBar": "Profilini açmak için bir mesleğe tıklayın.",
      "index.impactTypes": "Etki sinyali türleri",
      "index.ruleBased": "Kural temelli sınıflandırmalar.",
      "index.sourceBalance": "Kaynak dağılımı (Günlük Brifing)",
      "index.storiesPerFeed": "RSS kaynağı başına haber.",
      "index.highlightsTitle": "Günün 3 öne çıkanı",
      "index.highlightsDesc": "Sektör/ürün, iş yeri etkisi ve araştırma alanlarından seçmeler.",
      "index.viewAll": "Tüm haberleri gör →",
      "index.occupationExplorer": "Meslek gezgini",
      "index.occupationExplorerDesc": "Görevleri, becerileri ve bağlı kanıtları incelemek için izlenen 14 meslek içinde arayın.",
      "index.searchJobPlaceholder": "Meslek ara… (ör. İK uzmanı, Muhasebeci)",
      "index.howToRead": "Bu veriler nasıl okunmalı?",
      "index.exposure": "Maruziyet",
      "index.exposureDesc": "Görevler AI yetenekleriyle örtüşüyor; olası ilgiyi gösterir, iş yerinde fiilen kullanıldığını değil.",
      "index.adoption": "Benimseme",
      "index.adoptionDesc": "Tanımlı bir kurum veya grup, AI'yi aktif olarak kullandığını bildiriyor.",
      "index.automation": "Otomasyon",
      "index.automationDesc": "AI, ölçülen bir iş akışında tanımlı bir görevi güvenilir biçimde tamamlıyor.",
      "index.transformation": "Dönüşüm",
      "index.transformationDesc": "Kanıtlar iş akışlarının, becerilerin veya sorumlulukların değiştiğini gösteriyor.",
      "index.dailyHistory": "Günlük geçmiş",
      "index.dailyHistoryDesc": "Her UTC günü için tek kayıt tutulur; yeniden çalıştırmalar günü çoğaltmaz.",
      "index.swipeHint": "Tüm sütunları görmek için yana kaydırın →",
      "index.tableDate": "Tarih",
      "index.tableStories": "Haberler",
      "index.dayRunning": "gün sürüyor",
      "index.tableImpacts": "Etki kayıtları",
      "index.tableJobs": "Meslek konuları",
      "index.tableSectors": "Sektör konuları",
      "index.tableCountries": "Ülkeler",
      "index.noSnapshots": "Henüz anlık görüntü yok.",

      "index.heroPlaceholder": "Meslek ara…",
      "index.pickerLabel": "Mesleğini seç",
      "index.heroNoResults": "Eşleşen meslek yok.",
      "index.summaryTitle": "Meslek özeti",
      "index.summarySignals": "Bu hafta / toplam sinyal",
      "index.summaryTopSkill": "Öne çıkan beceri",
      "index.summaryLatest": "En güncel 2 gelişme",
      "index.summaryNoSignalDetail": "Bu mesleğe bağlı onaylanmış etki kaydı henüz yok. Bu, AI'nin etkisi olmadığı anlamına gelmez.",
      "index.whatChanged": "Bu hafta ne değişti?",
      "index.whatChangedDesc": "Son 7 günün seçilmiş haberleri ve etki kayıtlarından hesaplanır.",
      "index.newStoriesSignals": "Bu hafta yeni haber / sinyal",
      "index.mostActiveSource": "En aktif kaynak",
      "index.newCountrySector": "Yeni ülke / sektör eşleşmeleri",
      "index.noNewCountrySector": "Son 7 günde yeni ülke veya sektör eşleşmesi yok.",
      "index.weekCount": "{{n}} yeni kalem",
      "index.weekSource": "{{source}} · {{n}} haber",
      "index.weekCountries": "{{list}}",
      "index.highlightTypeProduct": "Duyuru",
      "index.highlightTypeSignal": "Saha sinyali",
      "index.highlightTypeResearch": "Araştırma",
      "index.whyMatched": "Eşleşmeler: {{jobs}} · {{sectors}}",
      "index.heatmapTitle": "Meslek × Sektör ısı haritası",
      "index.heatmapDesc": "Hücre rengi, o meslek ile sektörü birlikte içeren etki kaydı sayısını gösterir. Kanıtları Etki Keşifçisi'nde açmak için hücreye tıklayın.",
      "index.heatmapNoData": "Henüz onaylanmış etki kaydı olan meslek-sektör çifti yok.",
      "index.heatmapLegend": "Az kayıt → çok kayıt",
      "index.mapTitle": "Sinyaller nerede?",
      "index.mapDesc": "Sinyalleri Etki Keşifçisi'nde filtrelemek için bir ülkeye tıklayın.",
      "index.mapNoData": "Henüz ülke etiketli etki kaydı yok.",
      "index.mapLegend": "Baloncuk büyüklüğü = onaylanmış etki kaydı sayısı",
      "index.chartTitle": "Günlük sinyal geçmişi",
      "index.chartDesc": "Günlük haber sayısı ve birikimli etki kayıtları. Aralığı 7G / 30G / 90G ile değiştirin.",
      "index.tab7d": "7G",
      "index.tab30d": "30G",
      "index.tab90d": "90G",
      "index.chartNoData": "Henüz grafik çizmek için yeterli anlık görüntü verisi yok.",
      "index.chartEmpty": "Bu pencerede anlık görüntü yok.",
      "index.tooltipDate": "Tarih",
      "index.tooltipNews": "Haber",
      "index.tooltipImpacts": "Birikimli etki kaydı",
      "index.quickSearchHint": "Aramak için / tuşuna basın",

      "job.eyebrow": "Meslek profili",
      "job.chooseLabel": "Bir meslek seçin (izlenen 14 meslek)",
      "job.evidenceSnapshot": "Kanıt anlık görüntüsü",
      "job.reviewedSources": "İncelenmiş kaynaklar",
      "job.loadingEvidence": "Onaylanmış kanıt yükleniyor…",
      "job.notice": "Bir konu eşleşmesi; iş yerinde kullanımın, ölçülmüş otomasyonun, nedenselliğin, iş kaybının veya istihdam değişikliğinin kanıtı değildir.",
      "job.tasks": "İzlenecek görevler",
      "job.tasksDesc": "Araştırılacak alanlar; kanıtlanmış iş yeri değişikliği iddiası değildir.",
      "job.skills": "İzlenecek beceriler",
      "job.skillsDesc": "İlgili olabilecek yetenekler; ölçülmüş bir sıralama değildir.",
      "job.evidenceTitle": "Bu mesleğe bağlı onaylanmış kanıt",
      "job.evidenceDesc": "Yalnızca yüksek güvenilirlikli etki kayıtları gösterilir. Bağlamı ve yöntemi doğrulamak için orijinal kaynağı açın.",
      "job.loadingEvidenceList": "Kanıt kayıtları yükleniyor…",
      "job.noEvidence": "Bu meslek için henüz onaylanmış kanıt yok.",
      "job.noEvidenceData": "site/data/approved_impacts.json yüklenemedi. Etki dışa aktarma komutunu çalıştırıp dosya yolunu kontrol edin.",
      "job.dataLoadError": "Profil yüklendi, ancak onaylanmış kanıt verisi okunamadı.",
      "job.noRecords": "Bu mesleğe bağlı onaylanmış kanıt kaydı şu anda yok. Bu, AI'nin etkisi olmadığı anlamına gelmez.",
      "job.counts": ["Onaylanmış kayıtlar", "Kaynaklar", "Kanıt etiketleri"],
      "job.matchTerms": "Eşleşen terimler",
      "job.snapshotText": "Mevcut veri setinde bu mesleğe bağlı {{n}} onaylanmış kayıt var.",
      "job.genericImpact": "AI gelişmesi",
      "job.genericEvidence": "Kanıt etiketi yok",
      "job.noSource": "Kaynak belirtilmedi",
      "job.noDate": "Yayın tarihi yok",
      "job.untitled": "Başlıksız kaynak",
      "job.substackTitle": "{{occupation}} için haftalık özeti e-posta ile al",
      "job.substackText": "{{occupation}} için kısa haftalık e-posta; burada gösterilen kaynak bağlantılı kanıtlardan derlenir.",
      "job.substackCta": "Haftalık özete abone ol",

      "brief.eyebrow": "Dengeli akış · 12 güvenilir yayıncı",
      "brief.h1": "Günlük AI <em>Brifingi</em>",
      "brief.loading": "Seçilmiş haberler yükleniyor…",
      "brief.showing": "Gösterilen",
      "brief.sources": "Kaynaklar",
      "brief.latestDate": "En güncel tarih",
      "brief.searchPlaceholder": "Başlık, konu veya kaynak ara…",
      "brief.sortNewest": "Önce en yeni",
      "brief.sortOldest": "Önce en eski",
      "brief.sortSource": "Kaynak (A–Z)",
      "brief.noMatching": "Eşleşen haber bulunamadı. Filtreleri veya arama sorgusunu temizlemeyi deneyin.",
      "brief.noData": "data/approved_news.json okunamadı.",
      "brief.summaryLine": "{{total}} haberden {{shown}} tanesi gösteriliyor",
      "brief.activeFilters": "Aktif filtreler: {{parts}} ({{n}} eşleşme)",
      "brief.typeProduct": "Duyuru",
      "brief.typeSignal": "Saha sinyali",
      "brief.typeResearch": "Araştırma",
      "brief.whyNoSummary": "Kaynak akışında özet yok; ayrıntılar için orijinal habere bakın.",
      "brief.loadError": "Onaylanmış haber akışı yüklenemedi.",
      "brief.downloadView": "Görünümü indir",
      "brief.count": "Resmî kaynaklardan, basından ve araştırma akışlarından {{n}} seçilmiş haber.",

      "explorer.eyebrow": "Meslekler · Sektörler · Ülkeler",
      "explorer.h1": "Etki <em>Keşifçisi</em>",
      "explorer.intro": "AI gelişmelerini mesleklere, sektörlere ve ülkelere bağlayan yüksek güvenilirlikli konu eşleşmeleri. Filtrelemek için bir sektör veya ülke etiketine tıklayın.",
      "explorer.notice": "Konu eşleşmesi; iş yerinde kullanımın, nedenselliğin, otomasyonun veya iş kaybının kanıtı değildir. Her zaman orijinal kaynağı kontrol edin.",
      "explorer.matchingRecords": "Eşleşen kayıtlar",
      "explorer.occupations": "Meslekler",
      "explorer.sectors": "Sektörler",
      "explorer.countries": "Ülkeler",
      "explorer.searchPlaceholder": "Haber, meslek, sektör veya ülke ara…",
      "explorer.sortNewest": "Önce en yeni",
      "explorer.sortSource": "Kaynak (A–Z)",
      "explorer.noMatching": "Eşleşen onaylanmış etki kaydı bulunamadı. Filtreleri temizlemeyi deneyin.",
      "explorer.noData": "Henüz onaylanmış etki verisi yok.",
      "explorer.activeFilters": "Aktif filtreler: {{parts}} ({{n}} eşleşme)",
      "explorer.showing": "{{n}} yüksek güvenilirlikli kayıt gösteriliyor · Filtrelemek için bir sektör veya ülke etiketine tıklayın",
      "explorer.matchTerms": "Eşleşen terimler",
      "explorer.more": "+{{n}} daha",
      "explorer.showFewer": "Daha az göster",
      "explorer.downloadView": "Görünümü indir",

      "method.eyebrow": "Açık · Kaynak bağlantılı · Önce kanıt",
      "method.h1": "Bu site <em>nasıl çalışıyor?</em>",
      "method.intro": "AI World Tracker, AI hakkında herkesin doğrulayabileceği sinyalleri meslek, sektör ve ülke bazında izleyen açık ve sıfır bütçeli bir sitedir. Küresel otomasyon yüzdeleri uydurmaz.",
      "method.notice": "<strong>Temel kural:</strong> Bir konunun haberde geçmesi; iş yerinde kullanımın, ölçülmüş otomasyonun, nedenselliğin veya iş kaybının kanıtı değildir. Her kart, yöntemi ve bağlamı inceleyebilmeniz için yayıncısına bağlantı verir.",
      "method.conceptsTitle": "Birbirinden kesin olarak ayırdığımız dört kavram",
      "method.conceptsDesc": "Haber başlıkları bu kavramları sık sık karıştırır. Biz açıkça ayırıyoruz:",
      "method.pipelineTitle": "Günlük otomatik işlem hattı (08:15 TRT / 05:15 UTC)",
      "method.step1Title": "RSS / Atom toplama ve temizleme",
      "method.step1Desc": "GitHub Actions her gün 05:15 UTC'de (08:15 TRT) yalnızca Python standart kütüphanesiyle 19 resmî, basın ve araştırma akışını çeker. HTML etiketleri, arXiv şablon önekleri ve satır içi LaTeX işaretleri otomatik temizlenir; para tutarları değişmez.",
      "method.step2Title": "Dengeli seçim",
      "method.step2Desc": "Günlük Brifing için kaynak başına en yeni 8 içerik seçilir; böylece yoğun akademik akışlar (arXiv) yayıncı duyurularını gölgelemez. Genel teknoloji akışlarındaki (Ars Technica, MIT Technology Review) haberler yalnızca AI'den açıkça söz ediyorsa alınır. Finans akışlarında (Bloomberg, Wall Street Journal, MarketWatch ve ABD Merkez Bankası) kural daha sıkıdır: başlığın kendisinde AI geçmelidir.",
      "method.step3Title": "Yüksek güvenilirlikli etki eşleştirme",
      "method.step3Desc": "Başlık ve özetler; çoğul ekleri, büyük/küçük harfe duyarlı kısaltmalar (ör. ülke olan US ile zamir olan us) ve yanıltıcı ifadeler (ör. Eğitim için machine learning, İmalat için AI factory) dikkate alınarak eşleştirilir. Yalnızca çok kelimeli güçlü ifadeler veya birden fazla terimle desteklenen eşleşmeler yayımlanır; eşleşen terimler açıkça gösterilir.",
      "method.step4Title": "Günlük UTC kaydı ve yayın",
      "method.step4Desc": "Sayaçlar UTC tarihine göre tutulur; yeniden çalıştırmalar günü çoğaltmaz. Bir günün haber sayısı gün bittikten sonra yeniden hesaplanır ve GitHub Pages otomatik olarak yeniden yayınlanır.",
      "method.sourcesTitle": "19 izlenen RSS kaynağı",
      "method.whatTitle": "Neleri iddia etmiyoruz?",
      "method.occupationsTitle": "14 izlenen meslek",
      "method.what1": "Uydurma bir \"AI'nin dünyada otomatikleştirdiği iş oranı\" yüzdesi yok.",
      "method.exposure": "Maruziyet",
      "method.adoption": "Benimseme",
      "method.automation": "Otomasyon",
      "method.transformation": "Dönüşüm",
      "method.exposureDesc": "Görevler AI yetenekleriyle örtüşüyor; olası ilgiyi gösterir, iş yerinde fiilen kullanıldığını değil.",
      "method.adoptionDesc": "Tanımlı bir kurum, iş gücü veya araştırma grubu, AI'yi aktif olarak kullandığını bildiriyor.",
      "method.automationDesc": "AI, ölçülen bir iş akışında tanımlı bir görevi güvenilir biçimde tamamlıyor.",
      "method.transformationDesc": "Kanıtlar görevlerin, iş akışlarının, gereken becerilerin veya sorumlulukların değiştiğini gösteriyor.",
      "method.what2": "Bir ülkenin makalede geçmesi, o ülkede AI'nin benimsendiğini göstermez.",
      "method.what3": "Bir mesleğin haberde geçmesi, ücret değişikliğini veya işten çıkarmayı kanıtlamaz.",
      "method.what4": "Kural tabanlı konu eşleşmeleri keşif sinyalidir; nedensel veya ekonomik tahmin değildir.",
      "method.what5": "<strong>Açık kod:</strong> İşlem hattının tamamını, taksonomiyi ve güncelleme geçmişini herkese açık GitHub deposunda inceleyebilirsiniz.",
      "method.occupationsDesc": "İzlenen görevleri, becerileri ve bağlı kanıtları görmek için bir meslek seçin:",
      "meta.titleMonthly": "Yöneticiler için Aylık Yapay Zekâ Özeti (PDF) | AI World Tracker",
      "meta.titleSelfCheck": "30 Saniyede Mesleğin ve Yapay Zekâ | AI World Tracker",
      "nav.managerBrief": "Yönetici Özeti (PDF)",
      "nav.selfCheck": "Öz Değerlendirme",
      "pro.eyebrow": "Pro / haftalık derin analiz",
      "pro.cardTitle": "Pro / Haftalık Derin Analiz",
      "pro.cardDesc": "Bugün ücretsiz: günlük özet, 14 profil, öz değerlendirme ve tek sayfalık yönetici özeti. Derin analiz ve veri arşivi haftalık bülten için planlanıyor.",
      "pro.freeLabel": "Bugün ücretsiz",
      "pro.free1": "Günlük özet ve seçilmiş sinyaller",
      "pro.free2": "Tüm 14 meslek profili",
      "pro.free3": "30 saniyelik rol öz değerlendirmesi",
      "pro.free4": "Tek sayfalık yönetici özeti",
      "pro.proLabel": "Pro / haftalık bültende planlanan",
      "pro.pro1": "Seçili 1–3 rol için haftalık derin analiz",
      "pro.pro2": "Geçmiş CSV/JSON veri arşivi",
      "pro.pro3": "Yöneticiye hazır aylık PDF",
      "pro.cta": "Substack'te ücretsiz başla / erken erişime katıl",
      "pro.note": "Kredi kartı gerekmez — ücretsiz haftalık güncellemeler.",
      "index.selfcheckCardEyebrow": "30 saniyelik öz değerlendirme",
      "index.selfcheckCardTitle": "Benim rolümde ne kadar sinyal var?",
      "index.selfcheckCardDesc": "Rolünü seç, günlük görevlerini işaretle ve seçilmiş kanıtları gör. Uydurma otomasyon yüzdeleri yok.",
      "index.selfcheckCardCta": "30 saniyelik testi dene →",
      "selfcheck.title": "Benim rolümde ne kadar sinyal var?",
      "selfcheck.lead": "Rolün için seçilmiş kanıtlara 30 saniyede dürüst bir bakış. Bu bir risk puanı, otomasyon oranı veya iş kaybı tahmini değildir.",
      "selfcheck.roleLabel": "1. Rolünü seç",
      "selfcheck.rolePlaceholder": "Rol seç…",
      "selfcheck.tasksLabel": "2. Günlük yaptığın görevleri işaretle",
      "selfcheck.tasksHelp": "Uygun olanları seç. Kayıtlar meslek düzeyindedir; tek tek görevlerin otomatikleştiği anlamına gelmez.",
      "selfcheck.prompt": "Özetini görmek için en az bir görev işaretle.",
      "selfcheck.resultTitle": "Senin sinyal özetin",
      "selfcheck.resultSummary": "{{n}} görev işaretledin. {{x}} tanesinde onaylanmış rol düzeyinde AI sinyal kaydı var; {{y}} tanesinde güncel güçlü rol düzeyinde sinyal yok.",
      "selfcheck.resultDetail": "Bu, onaylanmış etki kayıtlarına dayalı, meslek düzeyinde bir bakıştır; görev düzeyinde otomasyon, benimseme, nedensellik veya iş kaybı iddiası taşımaz.",
      "selfcheck.evidenceTitle": "Güncel kanıt bağlantıları",
      "selfcheck.evidenceRole": "Bu rolle eşleşen etki kayıtları",
      "selfcheck.evidenceGeneral": "Bu role özel etki kaydı yok. Güncel genel haberler:",
      "selfcheck.evidenceEmpty": "Bu rol için henüz onaylanmış kanıt kaydı yok.",
      "selfcheck.skillsTitle": "Profilden beceri önerileri",
      "selfcheck.copy": "Sonucu kopyala",
      "selfcheck.copied": "Kopyalandı!",
      "selfcheck.copyFailed": "Kopyalanamadı",
      "selfcheck.shareX": "X'te paylaş",
      "selfcheck.shareLinkedIn": "LinkedIn'de paylaş",
      "selfcheck.substackCta": "Bu rolün haftalık değişimini e-posta ile al",
      "selfcheck.reset": "Sıfırla",
      "selfcheck.loading": "Rol ve kanıt verileri yükleniyor…",
      "selfcheck.dataError": "Veri dosyaları yüklenemedi. Lütfen daha sonra tekrar dene.",
      "selfcheck.noRoleRecords": "Bu meslekle eşleşen onaylanmış etki kaydı henüz yok.",
      "selfcheck.generalNews": "Güncel haberler (role özel değil)",
      "selfcheck.taskLevelNote": "Kayıtlar meslek düzeyindedir; araç, görev düzeyinde otomasyon iddiası taşımaz.",
      "selfcheck.resultsCount": "{{n}} görev işaretlendi",
      "job.taskImpactTitle": "Görev bazında AI etkisi",
      "job.taskImpactDesc": "Her temel görev, 'AI ile hızlanabilir' veya 'insan yargısı ve sorumluluğu kritik' olarak niteliksel biçimde etiketlenir. Bunlar ölçülmüş otomasyon yüzdeleri değildir.",
      "job.accelerated": "AI ile hızlanabilir / desteklenir",
      "job.human": "İnsan yargısı ve sorumluluğu kritik",
      "job.planTitle": "30 günlük aksiyon planı",
      "job.planDesc": "Dört haftalık basit bir plan. 1.–2. hafta: hızlı alışkanlık, doğrulama ve gizlilik pratiği. 3.–4. hafta: derinleşme ve haftalık bülten.",
      "job.planWeek1Title": "1. hafta: Haritala ve alışkanlık kur",
      "job.planWeek1Text": "Günlük yaptığın bir görevi (ör. {{task}}) ve güçlendirmek istediğin bir beceriyi (ör. {{skill}}) seç. Kısa bir önce/sonra notu yaz; hassas veri kullanma.",
      "job.planWeek2Title": "2. hafta: Doğrula ve gizliliği koru",
      "job.planWeek2Text": "AI çıktısını orijinal kaynakla karşılaştır, onaylı veya anonim bir örnek kullan ve sonucu mutlaka bir insanın incelemesi gereken yerleri not et.",
      "job.planWeeks34Title": "3.–4. hafta: Derinleştir / Pro",
      "job.planWeeks34Text": "Tekrar kullanılabilir küçük bir iş akışı veya şablon oluştur, bir iş arkadaşınla gözden geçir ve neyi derinleştireceğine karar ver.",
      "job.planProTag": "Pro sürümde / haftalık bültende",
      "job.planProText": "Haftalık derin analiz ve Pro veri arşivi, Substack bülteni için planlanıyor.",
      "job.planSubstackCta": "Haftalık bültene göz at ↗",
      "job.planSelfCheck": "Bu rol için 30 saniyelik öz değerlendirmeyi dene →",
      "common.archiveNote": "Pro / araştırmacı veri arşivi ve haftalık derin analiz →",
      "monthly.title": "AI ve İş Dünyası Özeti — {{monthYear}}",
      "monthly.generated": "Oluşturma tarihi (UTC): {{generated}}",
      "monthly.print": "PDF olarak kaydet / Yazdır",
      "monthly.printHint": "Yazdırma düğmesi çıktıda görünmez; tarayıcının 'PDF olarak kaydet' seçeneğini kullanın.",
      "monthly.metricsNews": "Haber",
      "monthly.metricsStrong": "Güçlü etki kaydı",
      "monthly.metricsOccupations": "Meslek",
      "monthly.metricsSectors": "Sektör",
      "monthly.metricsCountries": "Ülke",
      "monthly.topOccupations": "Etki kayıtlarına göre en çok sinyal alan 5 meslek",
      "monthly.topSources": "Haber sayısına göre en aktif 5 kaynak",
      "monthly.signalProduct": "Ürün",
      "monthly.signalField": "Saha",
      "monthly.signalResearch": "Araştırma",
      "monthly.signalNoData": "Bu kategoride henüz seçilmiş sinyal yok.",
      "monthly.methodology": "Metodoloji notu",
      "monthly.methodologyText": "Bir konunun haberde geçmesi; benimseme, ölçülmüş otomasyon, nedensellik veya iş kaybı anlamına gelmez. Güçlü etki kayıtları, belirli bir etki türü (görev otomasyonu, AI benimsemesi veya AI desteği) taşıyan kayıtlardır; genel AI gelişmeleri bunlara dahil değildir. Tüm kayıtlar yüksek güvenilirlik kuralından geçer, ancak kanıt düzeyleri farklıdır.",
      "monthly.sources": "Kaynaklar",
      "monthly.sourceLinks": "Orijinal kaynağı gör",
      "monthly.noData": "Henüz veri yok.",
      "monthly.intro": "Seçilen aya ait haberlerin ve yüksek güvenilirlikli etki kayıtlarının tek sayfalık, veriye dayalı özeti. Yön göstermek içindir; benimseme, otomasyon veya iş kaybı ölçümü değildir.",
      "selfcheck.eyebrow": "30 saniyelik öz değerlendirme",
    }
  };

  function supported(lang) {
    return I18N[lang] ? lang : DEFAULT_LANG;
  }

  function browserLang() {
    return /^tr\b/i.test(navigator.language || "") ? "tr" : DEFAULT_LANG;
  }

  // Pages generated for one language say so in <html data-lang>; their
  // counterpart in the other language is in data-alt.
  function pageLang() {
    return document.documentElement.getAttribute("data-lang");
  }

  function getLang() {
    if (pageLang()) return supported(pageLang());
    try {
      return supported(localStorage.getItem(STORAGE_KEY) || browserLang());
    } catch (e) {
      return DEFAULT_LANG;
    }
  }

  function setLang(lang) {
    var next = supported(lang);
    try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* ignore */ }
    if (pageLang() && pageLang() !== next) {
      location.href = document.documentElement.getAttribute("data-alt") + location.search;
      return;
    }
    applyI18n();
  }

  // Names that arrive as English data. The data keeps the English name as its key.
  var LABELS_TR = {
    "Research scientist": "Araştırmacı",
    "Software developer": "Yazılım geliştirici",
    "Customer support agent": "Müşteri destek uzmanı",
    "Graphic designer": "Grafik tasarımcı",
    "Accountant": "Muhasebeci",
    "Marketing specialist": "Pazarlama uzmanı",
    "Teacher": "Öğretmen",
    "Lawyer": "Avukat",
    "Nurse": "Hemşire",
    "Data analyst": "Veri analisti",
    "Sales representative": "Satış temsilcisi",
    "Translator": "Çevirmen",
    "Industrial production worker": "Üretim işçisi",
    "HR specialist": "İK uzmanı",
    "Technology": "Teknoloji",
    "Finance": "Finans",
    "Healthcare": "Sağlık",
    "Education": "Eğitim",
    "Manufacturing": "İmalat",
    "Retail & commerce": "Perakende ve ticaret",
    "Transport & logistics": "Ulaşım ve lojistik",
    "Media & marketing": "Medya ve pazarlama",
    "Legal services": "Hukuk hizmetleri",
    "Public sector": "Kamu sektörü",
    "Energy": "Enerji",
    "Agriculture": "Tarım",
    "United States": "ABD",
    "United Kingdom": "Birleşik Krallık",
    "Canada": "Kanada",
    "Germany": "Almanya",
    "France": "Fransa",
    "Japan": "Japonya",
    "South Korea": "Güney Kore",
    "China": "Çin",
    "India": "Hindistan",
    "Türkiye": "Türkiye",
    "Brazil": "Brezilya",
    "Australia": "Avustralya",
    "Singapore": "Singapur",
    "United Arab Emirates": "Birleşik Arap Emirlikleri",
    "European Union": "Avrupa Birliği",
    "General AI development": "Genel AI gelişmesi",
    "Task automation signal": "Görev otomasyonu sinyali",
    "AI assistance signal": "AI desteği sinyali",
    "Workforce transformation signal": "İş gücü dönüşümü sinyali",
    "AI adoption signal": "AI benimseme sinyali",
    "General news signal — evidence not established": "Genel haber, kanıt ortaya konmamış",
    "Research/report mentioned — inspect method and population": "Araştırma veya rapor geçiyor, yöntemi ve örneklemi inceleyin",
    "Pilot/experiment mentioned — scale and outcome unverified": "Pilot veya deney geçiyor, ölçeği ve sonucu doğrulanmamış",
    "Measured study mentioned — inspect methodology and population": "Ölçüm içeren çalışma geçiyor, yöntemi ve örneklemi inceleyin",
    "Announcement — not proof of workplace adoption": "Duyuru, iş yerinde kullanıldığının kanıtı değil",
    "official feed": "resmî akış",
    "official RSS": "resmî RSS",
    "official RSS, full text may need a subscription": "resmî RSS, haberin tamamı abonelik isteyebilir",
    "verified RSS feed": "doğrulanmış RSS akışı",
    "community RSS mirror (no official Anthropic RSS)": "topluluk RSS yansısı (Anthropic'in resmî RSS'i yok)",
    "Business services": "Kurumsal hizmetler",
    "Commerce": "Ticaret",
    "Creative": "Yaratıcı işler",
    "Legal": "Hukuk",
    "Marketing": "Pazarlama",
    "Media": "Medya",
    "Research": "Araştırma",
    "Services": "Hizmetler"
  };

  function label(name) {
    return (getLang() === "tr" && LABELS_TR[name]) || name || "";
  }

  // An occupation profile in the current language; tasks carry their AI/human label.
  function profileView(p) {
    var tr = getLang() === "tr" && p.tr;
    var skills = tr ? tr.skills : p.skills || [];
    var top = (p.skills || []).findIndex(function (s) { return s[0] === p.topSkill; });
    return {
      name: label(p.name),
      summary: tr ? tr.summary : p.summary,
      tasks: (p.tasks || []).map(function (task, i) {
        var shown = tr ? tr.tasks[i] : task;
        return { name: shown[0], text: shown[1], impact: (p.taskImpact && p.taskImpact[task[0]]) || "human" };
      }),
      skills: skills,
      topSkill: skills[top] ? skills[top][0] : p.topSkill || ""
    };
  }

  // For searching: ignores case, accents and the Turkish dotted/dotless i.
  function fold(text) {
    return String(text || "").toLowerCase().replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function t(key, vars) {
    var dict = I18N[getLang()] || I18N.en;
    var value = dict[key];
    if (value == null) value = I18N.en[key];
    if (value == null) value = key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        value = value.split("{{" + k + "}}").join(String(vars[k]));
      });
    }
    return value;
  }

  function applyI18n() {
    var lang = getLang();
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = (I18N[lang] || I18N.en)[key];
      if (value != null) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      var value = (I18N[lang] || I18N.en)[key];
      if (value != null) el.innerHTML = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      var value = (I18N[lang] || I18N.en)[key];
      if (value != null) el.setAttribute("placeholder", value);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      var value = (I18N[lang] || I18N.en)[key];
      if (value != null) el.setAttribute("aria-label", value);
    });

    document.querySelectorAll("[data-label]").forEach(function (el) {
      el.textContent = label(el.getAttribute("data-label"));
    });

    document.querySelectorAll("[data-href-tr]").forEach(function (el) {
      if (!el.hasAttribute("data-href-en")) el.setAttribute("data-href-en", el.getAttribute("href"));
      el.setAttribute("href", el.getAttribute(lang === "tr" ? "data-href-tr" : "data-href-en"));
    });

    document.querySelectorAll("title[data-i18n-title]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-title");
      var value = (I18N[lang] || I18N.en)[key];
      if (value != null) el.textContent = value;
    });

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (window.AWT_RENDER) {
      try { window.AWT_RENDER(); } catch (e) { console.warn("AWT_RENDER failed", e); }
    }
  }

  function buildLangSwitch() {
    document.querySelectorAll("[data-lang-switch]").forEach(function (box) {
      if (box.getAttribute("data-initialized") === "1") return;
      box.setAttribute("data-initialized", "1");
      var current = getLang();
      box.innerHTML =
        '<button type="button" data-lang-btn="en" class="lang-btn' + (current === "en" ? " active" : "") + '" aria-pressed="' + (current === "en") + '">EN</button>' +
        '<button type="button" data-lang-btn="tr" class="lang-btn' + (current === "tr" ? " active" : "") + '" aria-pressed="' + (current === "tr") + '">TR</button>';
      box.querySelectorAll("button").forEach(function (btn) {
        btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang-btn")); });
      });
    });
  }

  // On phones the menu scrolls sideways; start with the current page in view.
  function showCurrentPage() {
    var nav = document.querySelector("nav"), current = nav && nav.querySelector("[aria-current]");
    if (current) nav.scrollLeft = current.offsetLeft - nav.offsetLeft - 16;
  }

  function init() {
    try {
      if (pageLang() && !localStorage.getItem(STORAGE_KEY)) localStorage.setItem(STORAGE_KEY, pageLang());
    } catch (e) { /* ignore */ }
    buildLangSwitch();
    applyI18n();
    showCurrentPage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.AWT = {
    t: t,
    getLang: getLang,
    label: label,
    profileView: profileView,
    fold: fold,
    setLang: setLang,
    applyI18n: applyI18n,
    I18N: I18N
  };
})();