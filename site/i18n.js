(function () {
  "use strict";

  var STORAGE_KEY = "awt_lang";
  var DEFAULT_LANG = "en";
  var I18N = {
    en: {
      "meta.titleIndex": "AI World Tracker — Dashboard",
      "meta.titleJob": "AI World Tracker — Occupation Profile",
      "meta.titleBrief": "AI World Tracker — Daily Brief",
      "meta.titleExplorer": "AI World Tracker — Impact Explorer",
      "meta.titleMethodology": "AI World Tracker — Methodology",

      "common.skip": "Skip to main content",
      "common.dashboard": "Dashboard",
      "common.jobs": "Job Profiles",
      "common.dailyBrief": "Daily Brief",
      "common.impactExplorer": "Impact Explorer",
      "common.methodology": "Methodology",
      "common.github": "View GitHub repository",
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
      "common.weeklyDigest": "FREE WEEKLY DIGEST",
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

      "index.eyebrow": "Evidence-first · 12 tracked sources · 14 occupations",
      "index.h1": "AI's impact,<br><em>day by day.</em>",
      "index.lead": "Tracking official AI releases, research papers, and high-confidence topic signals across occupations, sectors, and countries. No fabricated global automation percentages.",
      "index.notice": "Counters track curated news and high-confidence topic mentions, not actual automation rates or job losses. A country or job mention alone does not prove workplace adoption.",
      "index.loadingSnapshot": "Loading latest snapshot…",
      "index.updated": "Latest snapshot (UTC): {{date}} · Updated daily at 08:15 TRT (05:15 UTC)",
      "index.updatedReady": "Ready for the first daily snapshot.",
      "index.counterLabel": "TRACKED OCCUPATION COVERAGE",
      "index.covCalculating": "Calculating live coverage…",
      "index.covCaption": "Not an automation rate — shows how many of the 14 tracked occupations have at least 1 high-confidence curated match.",
      "index.covPct": "{{pct}}% of tracked roles have high-confidence signals",
      "index.weekNews": "{{n}} news",
      "index.weekSignals": "{{n}} signals",
      "index.noWeekNews": "No news in the last 7 days.",
      "index.heatmapAxis": "Occupation × Sector",
      "index.chartPartial": "Showing {{n}} snapshots · data starts {{date}}",
      "index.storiesToday": "STORIES TODAY",
      "index.publishedToday": "Published today (UTC)",
      "index.curatedStories": "CURATED STORIES",
      "index.inDailyBrief": "In Daily Brief",
      "index.impactRecords": "IMPACT RECORDS",
      "index.linkedEvidence": "Linked evidence cards",
      "index.jobTopics": "JOB TOPICS",
      "index.ofTracked": "Of 14 tracked",
      "index.sectorsCountries": "SECTORS / COUNTRIES",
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
      "index.tableDate": "DATE",
      "index.tableStories": "STORIES TODAY",
      "index.tableImpacts": "IMPACT RECORDS",
      "index.tableJobs": "JOB TOPICS",
      "index.tableSectors": "SECTOR TOPICS",
      "index.tableCountries": "COUNTRY MENTIONS",
      "index.noSnapshots": "No snapshots yet.",

      "index.heroPlaceholder": "Search occupation…",
      "index.heroNoResults": "No matching occupation.",
      "index.summaryTitle": "Occupation snapshot",
      "index.summarySignals": "Matching / this week signals",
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
      "index.heatmapLegend": "More records → darker",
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
      "brief.loading": "Loading curated stories…",
      "brief.showing": "SHOWING",
      "brief.sources": "SOURCES",
      "brief.latestDate": "LATEST DATE",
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
      "explorer.intro": "Curated high-confidence topic matches linking AI developments to jobs, industries, and countries. Click any sector or country chip to filter instantly.",
      "explorer.notice": "Topic matching is not proof of workplace adoption, causality, automation, or job displacement. Always verify the original source.",
      "explorer.matchingRecords": "MATCHING RECORDS",
      "explorer.occupations": "OCCUPATIONS",
      "explorer.sectors": "SECTORS",
      "explorer.countries": "COUNTRIES",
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
      "method.step1Desc": "Every day at 05:15 UTC (08:15 TRT), GitHub Actions fetches 12 official and research feeds using Python standard libraries only. HTML tags, arXiv RSS boilerplate prefixes, and inline LaTeX markers are cleaned automatically without altering currency values.",
      "method.step2Title": "Balanced curation",
      "method.step2Desc": "Up to 8 most recent entries per source are selected for Daily Brief so high-volume academic feeds (arXiv) do not drown out publisher announcements.",
      "method.step3Title": "High-confidence impact mapping",
      "method.step3Desc": "Titles and summaries are matched with plural-aware, case-sensitive acronym checks (e.g., US vs. pronoun us) and context exclusion masks (e.g., excluding machine learning from Education and AI factory from Manufacturing). Only strong multi-word phrase matches or corroborated multi-term hits are published to Impact Explorer, with matched terms displayed transparently.",
      "method.step4Title": "UTC daily snapshot & publish",
      "method.step4Desc": "Snapshot counters update by UTC date without duplicating re-runs, and GitHub Pages redeploys automatically within seconds.",
      "method.sourcesTitle": "12 tracked RSS sources",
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
      "method.what5": "**Open code:** Anyone can inspect the full pipeline, taxonomy, and update history in the public GitHub repository.",
      "method.occupationsDesc": "Select any role to inspect monitored tasks, skills, and linked evidence:"
    },
    tr: {
      "meta.titleIndex": "AI World Tracker — İş Paneli",
      "meta.titleJob": "AI World Tracker — Meslek Profili",
      "meta.titleBrief": "AI World Tracker — Günlük Brifing",
      "meta.titleExplorer": "AI World Tracker — Etki Keşifçisi",
      "meta.titleMethodology": "AI World Tracker — Yöntem",

      "common.skip": "İçeriğa atla",
      "common.dashboard": "İş Paneli",
      "common.jobs": "Meslek Profilleri",
      "common.dailyBrief": "Günlük Brifing",
      "common.impactExplorer": "Etki Keşifçisi",
      "common.methodology": "Yöntem",
      "common.github": "GitHub deposunu gör",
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
      "common.weeklyDigest": "ÜCRETSİZ HAFTALIK ÖZET",
      "common.newsletterText": "14 meslek, sektör ve ülke üzerinden doğrulanmış AI sinyallerinin 5 dakikalık haftalık özeti — Substack'te ücretsiz.",
      "common.updatedDaily": "Her gün 08:15 TRT (05:15 UTC) güncellenir",
      "common.evidenceLed": "Kanıt temelli · Kaynak bağlantılı",
      "common.copyright": "© 2026 AI World Tracker",
      "common.language": "Language / Dil",
      "common.typeProduct": "Duyuru / Product",
      "common.typeSignal": "Saha / Signal",
      "common.typeResearch": "Araştırma / Research",
      "common.whyItMatters": "Neden önemli?",
      "common.whyNoSummary": "Yayıncı akışı özet sağlamadı — okumak için orijinal kaynağa geçin.",
      "common.matches": "Eşleşmeler: {{jobs}} · {{sectors}}",
      "common.noSignal": "Henüz güçlü sinyal eşleşmesi yok",
      "common.noSignalDetail": "Bu mesleğe henüz bağlı onaylanmış etki kaydı yok. Bu, AI faaliyeti yokluğunun kanıtı değildir.",
      "common.latestEmpty": "Henüz curasyonlu gelişme yayınlanmadı.",
      "common.openProfile": "Tam profili aç",
      "common.copy": "Kopyala",
      "common.close": "Kapat",

      "index.eyebrow": "Kanıt önce · 12 izlenen kaynak · 14 meslek",
      "index.h1": "Yapay zehrin etkisi,<br><em>gün gün.</em>",
      "index.lead": "Resmî AI yayınlarını, araştırma makalelerini ve meslekler, sektörler ve ülkeler üzerinden yüksek güvenilirlikli konu sinyallerini takip ediyoruz. Uydurma küresel otomasyon yüzdeleri yok.",
      "index.notice": "Sayaçlar curasyonlu haberleri ve yüksek güvenilirlikli konu anlarını takip eder; gerçek otomasyon yüzdeleri veya iş kaybı değildir. Bir ülke veya meslek anı tek başına iş yeri benimsemesini kanıtlamaz.",
      "index.loadingSnapshot": "En son anlık görüntü yükleniyor…",
      "index.updated": "En son anlık görüntü (UTC): {{date}} · Her gün 08:15 TRT (05:15 UTC) güncellenir",
      "index.updatedReady": "İlk günlük anlık görüntü için hazır.",
      "index.counterLabel": "İZLENEN MESKİ KAPSAMI",
      "index.covCalculating": "Canlı kapsam hesaplanıyor…",
      "index.covCaption": "Otomasyon oranı değildir — 14 izlenen meslekten en az 1 yüksek güvenilirlikli curasyonlu eşleşmesi olan kaça uğradığını gösterir.",
      "index.covPct": "{{pct}}% izlenen rollerde yüksek güvenilirlikli sinyal var",
      "index.weekNews": "{{n}} haber",
      "index.weekSignals": "{{n}} sinyal",
      "index.noWeekNews": "Son 7 günde haber yok.",
      "index.heatmapAxis": "Meslek × Sektör",
      "index.chartPartial": "{{n}} anlık görüntü gösteriliyor · veri {{date}} tarihinden başlıyor",
      "index.storiesToday": "BUGÜNÜN HABERLERİ",
      "index.publishedToday": "Bugün yayınlandı (UTC)",
      "index.curatedStories": "CURASYONLU HABERLER",
      "index.inDailyBrief": "Günlük Brifing'de",
      "index.impactRecords": "ETKİ KAYITLARI",
      "index.linkedEvidence": "Bağlantılı kanıt kartları",
      "index.jobTopics": "MESLEK KONULARI",
      "index.ofTracked": "14 izlenen arasından",
      "index.sectorsCountries": "SEKTÖR / ÜLKE",
      "index.distinctMentions": "Farklı anmalar",
      "index.liveBreakdown": "Canlı sinyal dağılımı",
      "index.liveBreakdownDesc": "Mevcut curasyonlu JSON verisinden doğrudan hesaplanır.",
      "index.exploreAll": "Tüm sinyalleri keşfet →",
      "index.topOccupations": "En çok anılan meslekler",
      "index.selectBar": "Herhangi bir çubuğa tıklayarak profilini aç.",
      "index.impactTypes": "Etki sinyal türleri",
      "index.ruleBased": "Kural temelli sınıflandırmalar.",
      "index.sourceBalance": "Kaynak dengeleme (Günlük Brifing)",
      "index.storiesPerFeed": "RSS kaynağı başına haber.",
      "index.highlightsTitle": "Bugünün 3 Öne Çıkanı",
      "index.highlightsDesc": "Sektör/ürün, iş yeri etkisi ve araştırma üzerinden curasyonlu seçimler.",
      "index.viewAll": "Tüm haberleri gör →",
      "index.occupationExplorer": "Meslek keşifçisi",
      "index.occupationExplorerDesc": "Görevler, beceriler ve bağlı kanıtları incelemek için tüm 14 izlenen mesleği arayın.",
      "index.searchJobPlaceholder": "Meslek ara… (ör. İK uzmanı, Muhasebeci)",
      "index.howToRead": "Takipçiyi nasıl okumalıyım",
      "index.exposure": "Maruziyet",
      "index.exposureDesc": "Görevler AI yetenekleriyle örtüşür; potansiyel ilgiye işaret eder — gerçek iş yeri kullanımı değildir.",
      "index.adoption": "Benimseme",
      "index.adoptionDesc": "Tanımlı bir kurum veya popülasyon AI aktif olarak kullandığını raporlar.",
      "index.automation": "Otomasyon",
      "index.automationDesc": "AI, ölçülmüş bir iş akışı içinde tanımlı bir görevi güvenilir şekilde tamamlar.",
      "index.transformation": "Dönüşüm",
      "index.transformationDesc": "Kanıt, değişmiş iş akışları, beceriler veya iş sorumlulukları gösterir.",
      "index.dailyHistory": "Günlük geçmiş",
      "index.dailyHistoryDesc": "UTC anlık görüntüler, yeniden çalıştırımları çiftlendirmeden tarih saklanır.",
      "index.swipeHint": "Tüm sütunları görmek için yatay olarak kaydır →",
      "index.tableDate": "TARİH",
      "index.tableStories": "BUGÜNÜN HABERLERİ",
      "index.tableImpacts": "ETKİ KAYITLARI",
      "index.tableJobs": "MESLEK KONULARI",
      "index.tableSectors": "SEKTÖR KONULARI",
      "index.tableCountries": "ÜLKE ANMALARI",
      "index.noSnapshots": "Henüz anlık görüntü yok.",

      "index.heroPlaceholder": "Meslek ara…",
      "index.heroNoResults": "Eşleşen meslek yok.",
      "index.summaryTitle": "Meslek özeti",
      "index.summarySignals": "Eşleşen / bu hafta sinyaller",
      "index.summaryTopSkill": "Öne çıkan beceri",
      "index.summaryLatest": "En güncel 2 gelişme",
      "index.summaryNoSignalDetail": "Bu mesleğe henüz bağlı onaylanmış etki kaydı yok. Bu, AI faaliyeti yokluğunun kanıtı değildir.",
      "index.whatChanged": "Bu hafta ne değişti?",
      "index.whatChangedDesc": "Son 7 günün curasyonlu haberleri ve etki kayıtlarından hesaplanır.",
      "index.newStoriesSignals": "Bu hafta yeni haber / sinyal",
      "index.mostActiveSource": "En aktif kaynak",
      "index.newCountrySector": "Yeni ülke / sektör eşleşmeleri",
      "index.noNewCountrySector": "Son 7 günde yeni ülke veya sektör eşleşmesi yok.",
      "index.weekCount": "{{n}} yeni kalem",
      "index.weekSource": "{{source}} · {{n}} haber",
      "index.weekCountries": "{{list}}",
      "index.highlightTypeProduct": "Duyuru / Product",
      "index.highlightTypeSignal": "Saha / Signal",
      "index.highlightTypeResearch": "Araştırma / Research",
      "index.whyMatched": "Eşleşmeler: {{jobs}} · {{sectors}}",
      "index.heatmapTitle": "Meslek × Sektör ısı haritası",
      "index.heatmapDesc": "Hücre rengi, o meslek ile sektörü bağlayan onaylanmış etki kaydı sayısını gösterir. Hücreye tıklayarak kanıtları Etki Keşifçisi'nde açın.",
      "index.heatmapNoData": "Henüz onaylanmış etki kaydı olan meslek-sektör çifti yok.",
      "index.heatmapLegend": "Daha fazla kayıt → daha koyu",
      "index.mapTitle": "Sinyaller nerede?",
      "index.mapDesc": "Bir ülke işaretine tıklayarak sinyallerini Etki Keşifçisi'nde filtreleyin.",
      "index.mapNoData": "Henüz ülke etiketli etki kaydı yok.",
      "index.mapLegend": "Baloncuk büyüklüğü = onaylanmış etki kaydı sayısı",
      "index.chartTitle": "Günlük sinyal geçmişi",
      "index.chartDesc": "Günlük onaylanmış haber ve birikmiş etki kayıtları. Pencereyi değiştirmek için 7G / 30G / 90G kullanın.",
      "index.tab7d": "7G",
      "index.tab30d": "30G",
      "index.tab90d": "90G",
      "index.chartNoData": "Henüz grafik çizmek için yeterli anlık görüntü verisi yok.",
      "index.chartEmpty": "Bu pencerede anlık görüntü yok.",
      "index.tooltipDate": "Tarih",
      "index.tooltipNews": "Onaylanmış haber",
      "index.tooltipImpacts": "Birikmiş etki",
      "index.quickSearchHint": "Arama için / bas",

      "job.eyebrow": "Meslek zekâsı",
      "job.chooseLabel": "Bir meslek seçin (14 izlenen)",
      "job.evidenceSnapshot": "Kanıt anlık görüntüsü",
      "job.reviewedSources": "İncelenmiş kaynaklar",
      "job.loadingEvidence": "Onaylanmış kanıt yükleniyor…",
      "job.notice": "Bir konu eşleşmesi, iş yeri benimsemesinin, ölçülmüş otomasyonun, nedenselliğin, iş kaybının ya da istihdamdaki değişikliğin kanıtı değildir.",
      "job.tasks": "İzlenecek görevler",
      "job.tasksDesc": "Kanıtlanmış iş yeri değişikliğine iddiaları değil, araştırma alanları.",
      "job.skills": "İzlenecek beceriler",
      "job.skillsDesc": "Potansiyel olarak ilgili yetenekler, ölçülmüş bir sıralama değil.",
      "job.evidenceTitle": "Bu mesleğe bağlı onaylanmış kanıt",
      "job.evidenceDesc": "Yalnızca yüksek güvenilirlikli curasyonlu etki kayıtları gösterilir. Bağlam ve yöntemi doğrulamak için orijinal kaynağı açın.",
      "job.loadingEvidenceList": "Kanıt kayıtları yükleniyor…",
      "job.noEvidence": "Bu meslek için henüz onaylanmış kanıt bulunamadı. Mevcut incelenen verisetinde eşleşen kayıt yok.",
      "job.noEvidenceData": "site/data/approved_impacts.json yüklenemedi. Etki dışa aktarma komutunu çalıştırıp dosya yolunu kontrol edin.",
      "job.dataLoadError": "Profil yüklendi, ancak onaylanmış kanıt verisi okunamadı.",
      "job.noRecords": "Bu mesleğe şu anda bağlı onaylanmış kanıt kaydı yok. Bu, AI faaliyeti yokluğunun kanıtı değildir.",
      "job.counts": ["Onaylanmış kayıtlar", "Kaynaklar", "Kanıt etiketleri"],
      "job.matchTerms": "Eşleşen terimler",
      "job.snapshotText": "{{n}} onaylanmış kayıt bu mevcut incelenen verisetinde bu mesleğe bağlıdır.",
      "job.genericImpact": "AI geliştirme",
      "job.genericEvidence": "Kanıt etiketi sağlanmadı",
      "job.noSource": "Kaynak belirtilmedi",
      "job.noDate": "Yayın tarihi kullanılabilir değil",
      "job.untitled": "Başlıksız kaynak",
      "job.substackTitle": "{{occupation}} için haftalık özeti e-posta ile al",
      "job.substackText": "{{occupation}} için haftalık kısa e-posta; burada gösterilen aynı kaynak bağlantılı kanıttan curasyonlanır.",
      "job.substackCta": "Haftalık özete abone ol",

      "brief.eyebrow": "Dengeli akış · 12 güvenilir yayıncı",
      "brief.loading": "Curasyonlu haberler yükleniyor…",
      "brief.showing": "GÖSTERİLEN",
      "brief.sources": "KAYNAKLAR",
      "brief.latestDate": "EN GÜNCEL TARİH",
      "brief.searchPlaceholder": "Başlık, konu veya kaynak ara…",
      "brief.sortNewest": "En yeniden önce",
      "brief.sortOldest": "En eskiden önce",
      "brief.sortSource": "Kaynak (A–Z)",
      "brief.noMatching": "Eşleşen haber bulunamadı. Filtreleri veya arama sorgusunu temizlemeyi deneyin.",
      "brief.noData": "data/approved_news.json okunamadı.",
      "brief.summaryLine": "{{total}} curasyonlu haberden {{shown}} tanesi gösteriliyor",
      "brief.activeFilters": "Aktif filtreler — {{parts}} ({{n}} eşleşme{{es}})",
      "brief.typeProduct": "Duyuru / Product",
      "brief.typeSignal": "Saha / Signal",
      "brief.typeResearch": "Araştırma / Research",
      "brief.whyNoSummary": "Yayıncı akışı özet sağlamadı — okumak için orijinal kaynağa geçin.",
      "brief.loadError": "Onaylanmış haber akışı yüklenemedi.",
      "brief.downloadView": "Görünümü indir",
      "brief.count": "resmî ve araştırma akışlarından {{n}} curasyonlu haber.",

      "explorer.eyebrow": "Meslekler · Sektörler · Ülkeler",
      "explorer.intro": "AI geliştirmelerini işlere, sektörlere ve ülkelere bağlayan curasyonlu yüksek güvenilirlikli konu eşleşmeleri. Herhangi bir sektör veya ülke robertine anında tıkayın ve filtreleyin.",
      "explorer.notice": "Konu eşleştirmesi, iş yeri benimsemesinin, nedenselliğin, otomasyonun veya iş kaybının kanıtı değildir. Her zaman orijinal kaynağı doğrulayın.",
      "explorer.matchingRecords": "EŞLEŞME KAYITLARI",
      "explorer.occupations": "MESLEKLER",
      "explorer.sectors": "SEKTÖRLER",
      "explorer.countries": "ÜLKELER",
      "explorer.searchPlaceholder": "Haber, meslek, sektör veya ülke ara…",
      "explorer.sortNewest": "En yeniden önce",
      "explorer.sortSource": "Kaynak (A–Z)",
      "explorer.noMatching": "Eşleşen onaylanmış etki kaydı bulunamadı. Filtreleri temizlemeyi deneyin.",
      "explorer.noData": "Henüz onaylanmış etki verisi yok.",
      "explorer.activeFilters": "Aktif filtreler — {{parts}} ({{n}} eşleşme{{es}})",
      "explorer.showing": "{{n}} yüksek güvenilirlikli kayıt gösteriliyor · Sektör veya ülke robertine tıklayarak filtreleyin",
      "explorer.matchTerms": "Eşleşen terimler",
      "explorer.more": "+{{n}} daha",
      "explorer.showFewer": "Daha az göster",
      "explorer.downloadView": "Görünümü indir",

      "method.eyebrow": "Açık · Kaynak bağlantılı · Kanıt önce",
      "method.h1": "Bu takipçi <em>nasıl çalışıyor.</em>",
      "method.intro": "AI World Tracker, küresel otomasyon yüzdeleri uydurmadan meslekler, sektörler ve ülkeler üzerinden AI hakkında doğrulanabilir kamu sinyallerini izlemek için oluşturulmuş açık, bütçesiz bir izleme sitesidir.",
      "method.notice": "Temel kural: Haber anıtı, iş yeri benimsemesinin, ölçülmüş otomasyonun, nedenselliğin veya iş kaybının kanıtı değildir. Her kart, okuyucunun yöntem ve bağlamı inceleyebilmesi için yayıncısına geri bağlantı verir.",
      "method.conceptsTitle": "Çok iyi ayrı tuttuğumuz dört kavram",
      "method.conceptsDesc": "Kamu başlıkları bu kavramları sık sık karıştırır. Taksonomimiz bunu açıkça ayırır:",
      "method.pipelineTitle": "Günlük otomatik hat (08:15 TRT / 05:15 UTC)",
      "method.step1Title": "RSS / Atom toplama ve temizleme",
      "method.step1Desc": "Her gün 05:15 UTC'de (08:15 TRT), GitHub Actions yalnızca Python standart kütüphaneleri kullanarak 12 resmî ve araştırma akısını çeker. HTML etiketleri, arXiv RSS şablon önekleri ve satır içi LaTeX işaretleri otomatik temizlenir; para birimi değerleri değiştirilmez.",
      "method.step2Title": "Dengeli curasyon",
      "method.step2Desc": "Günlük Brifing için kaynak başına en fazla 8 yeni girdinin seçilmesi, yüksek hacimli akademik akışların (arXiv) yayıncı duyurularını gölgelememesi içindir.",
      "method.step3Title": "Yüksek güvenilirlikli etki eşleştirme",
      "method.step3Desc": "Başlıklar ve özetler, çoğul farkındalıklı ve büyük/küçük harfe duyarlı kısaltma kontrolleri (ör. US ile zamir us) ve bağlam hariç tutma maskeleriyle (ör. Eğitim'de machine learning, Manufacturing'de AI factory hariç) eşleştirilir. Yalnızca güçlü çok kelimeli ifade eşleşmeleri ya da destekli çok terimli anımlar Impact Explorer'a yayımlanır ve eşleşen terimler şeffaf şekilde gösterilir.",
      "method.step4Title": "UTC günlük anlık görüntü ve yayın",
      "method.step4Desc": "Anlık görüntü sayaçları yeniden çalıştırımları çiftlendirmeden UTC tarihe göre güncellenir ve GitHub Pages saniyeler içinde otomatik yeniden dağıtılır.",
      "method.sourcesTitle": "12 izlenen RSS kaynağı",
      "method.whatTitle": "Sadece iddia etmediklerimiz",
      "method.occupationsTitle": "14 izlenen meslek",
      "method.what1": "Uydurma \"AI'nin otomatikleştirdiği iş kütesi\" yüzdesi yok.",
      "method.exposure": "Maruziyet",
      "method.adoption": "Benimseme",
      "method.automation": "Otomasyon",
      "method.transformation": "Dönüşüm",
      "method.exposureDesc": "Görevler AI yetenekleriyle örtüşür; potansiyel ilgiye işaret eder — gerçek iş yeri kullanımı değildir.",
      "method.adoptionDesc": "Tanımlı bir kurum, iş gücü ya da çalışma popülasyonu AI aktif olarak kullandığını raporlar.",
      "method.automationDesc": "AI, ölçülmüş bir operasyonel iş akışı içinde tanımlı bir görevi güvenilir şekilde tamamlar.",
      "method.transformationDesc": "Kanıt, iş görevlerinde, iş akışlarında, gerekli becerilerde veya rol sorumluluklarında değişim gösterir.",
      "method.what2": "Bir makalede ülke anması, ulusal AI benimsemesini kanıtlamaz.",
      "method.what3": "Bir meslek anması ücret değişikliğini veya iş çıkarmasını kanıtlamaz.",
      "method.what4": "Kural temelli konu eşleştirmeleri keşif sinyalleridir, nedensel veya ekonomik tahmin değildir.",
      "method.what5": "**Açık kod:** Herkes public GitHub deposunda tam hat, taksonomi ve güncelleme geçmişini inceleyebilir.",
      "method.occupationsDesc": "İzlenen görevler, beceriler ve bağlı kanıtı incelemek için herhangi bir rolü seçin:"
    }
  };

  function supported(lang) {
    return I18N[lang] ? lang : DEFAULT_LANG;
  }

  function getLang() {
    try {
      return supported(localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG);
    } catch (e) {
      return DEFAULT_LANG;
    }
  }

  function setLang(lang) {
    var next = supported(lang);
    try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* ignore */ }
    applyI18n();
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

  function init() {
    buildLangSwitch();
    applyI18n();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.AWT = {
    t: t,
    getLang: getLang,
    setLang: setLang,
    applyI18n: applyI18n,
    I18N: I18N
  };
})();