"""Write the pages search engines need as plain HTML.

One page per occupation in English and Turkish, the "What's next?" page in both
languages, a Turkish home page and the sitemap. Runs before every deploy; the output is not committed.

Usage: python scripts/build_pages.py [site directory]
"""
import json
import re
import sys
from datetime import date, timedelta
from html import escape
from pathlib import Path

SITE = Path(__file__).resolve().parents[1] / "site"
ORIGIN = "https://yapayzekajsp-lab.github.io/ai-world-tracker/"
STATIC = ["dashboard", "job-profile", "daily-brief", "impact-explorer", "methodology", "monthly-brief", "self-check"]
MAX_STORIES = 8
TREND_PAGES = {"en": "trends.html", "tr": "tr/trendler.html"}
CHART_PAGES = {"en": "charts.html", "tr": "tr/grafikler.html"}
CHART_COMPANIES = (("NVIDIA", "NASDAQ:NVDA"), ("Microsoft", "NASDAQ:MSFT"), ("Google", "NASDAQ:GOOGL"),
                   ("Meta", "NASDAQ:META"), ("AMD", "NASDAQ:AMD"), ("TSMC", "NYSE:TSM"))
TREND_DAYS = 30
TREND_STORIES = 4
# Share of the last 30 days' headlines and number of publishers a level needs.
TREND_LEVELS = (("strong", 0.08, 5), ("growing", 0.02, 3))
MONTHS_TR = "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split()

TEXT = {
    "en": {
        "question": "Will AI affect {object}?",
        "description": "{name}: which tasks can AI speed up, and which depend on human judgement? {tasks}. Editorial labels with links to sourced AI news.",
        "mixed": "Partly. Of the {total} tasks we follow, we label {a} as work AI can speed up or support, and {m} as work that depends on human judgement.",
        "all_ai": "Yes, most likely in how the work is done. We label all {total} tasks we follow as work AI can speed up or support. Checking the result still falls to a person.",
        "all_human": "Less directly than desk jobs. We label all {total} tasks we follow as work that depends on human judgement, even where AI tools assist.",
        "honest": "These are our editorial labels. They do not measure automation or predict job losses.",
        "play": "Split this job yourself", "ai": "AI can speed up or support", "human": "Depends on human judgement",
        "skills": "Skills worth strengthening", "news": "AI news linked to this job",
        "news_note": "A story about a job is not proof that AI has changed it. Open the source to check.",
        "no_news": "No story has passed our matching rules for this job yet. That does not mean AI has no effect on it.",
        "others": "Other occupations", "skip": "Skip to main content", "method": "How we label tasks",
    },
    "tr": {
        "question": "Yapay zekâ {object} etkiler mi?",
        "description": "{name}: Yapay zekâ hangi görevleri hızlandırabilir, hangileri insan muhakemesine dayanır? {tasks}. Editoryal etiketler ve kaynaklı haberler.",
        "mixed": "Kısmen. İzlediğimiz {total} görevin {a} tanesini yapay zekânın hızlandırabileceği veya destekleyebileceği, {m} tanesini insan muhakemesine dayanan iş olarak etiketliyoruz.",
        "all_ai": "Evet, büyük olasılıkla işin yapılış biçimini. İzlediğimiz {total} görevin tamamını yapay zekânın hızlandırabileceği veya destekleyebileceği iş olarak etiketliyoruz. Sonucu kontrol etmek yine insana kalıyor.",
        "all_human": "Masa başı işlere göre daha dolaylı. AI araçları yardımcı olsa da izlediğimiz {total} görevin tamamını insan muhakemesine dayanan iş olarak etiketliyoruz.",
        "honest": "Bunlar editoryal etiketlerimizdir. Otomasyonu ölçmez, iş kaybı tahmini yapmaz.",
        "play": "Bu işi kendin paylaştır", "ai": "AI hızlandırabilir veya destekleyebilir", "human": "İnsan muhakemesine dayanır",
        "skills": "Güçlendirmeye değer beceriler", "news": "Bu meslekle ilgili AI haberleri",
        "news_note": "Bir mesleğin haberde geçmesi, AI'nin o işi değiştirdiğini kanıtlamaz. Kaynağı açıp kontrol edebilirsin. Başlıklar özgün dilinde.",
        "no_news": "Bu meslek için eşleşme kurallarımızdan geçen haber henüz yok. Bu, AI'nin etkisi olmadığı anlamına gelmez.",
        "others": "Diğer meslekler", "skip": "Ana içeriğe geç", "method": "Görevleri nasıl etiketliyoruz",
    },
}


TREND_TEXT = {
    "en": {
        "title": "What's next for AI? Trends to watch by the end of 2027", "h1": "What's next?",
        "description": "Possible AI trends until the end of 2027, with the headlines behind them, the occupations they may touch and what would prove us wrong.",
        "lead": "Things that could happen with AI by the end of 2027. Read the stories behind each one, then make your own guess.",
        "honest": "These are our reading of the news, not facts and not measurements. Each one says what would prove us wrong.",
        "strong": "Strong signal", "growing": "Growing signal", "early": "Early signal",
        "count": "In {n} of the last 30 days' {total} headlines, from {s} publishers", "ask": "Will it happen by the end of 2027?",
        "yes": "It will", "no": "It won't", "why": "Why we think so", "wrong": "What would prove us wrong", "jobs": "Occupations it may touch",
        "stories": "Headlines behind it", "none": "No headline matches this trend yet.", "charts": "Look at the charts of AI stocks",
        "device": "Your guesses are stored only on this device. We do not collect them.",
        "howTitle": "How we set the signal",
        "how": "Every morning we count the headlines that mention each topic among the stories we selected in the last 30 days. A signal is strong at 8% or more from at least 5 publishers, growing at 2% or more from at least 3, and early below that. The count shows how much is written about a topic, not how likely the trend is. We write the predictions ourselves.",
    },
    "tr": {
        "title": "Yapay zekâda sırada ne var? 2027 sonuna kadar izlenecek trendler", "h1": "Sırada ne var?",
        "description": "2027'nin sonuna kadar yapay zekâda görebileceğimiz trendler: arkasındaki haberler, etkileyebileceği meslekler ve neyin bizi yanıltacağı.",
        "lead": "2027'nin sonuna kadar yapay zekâda olabilecekler. Arkasındaki haberlere bak, sonra kendi tahminini yap.",
        "honest": "Bunlar haberlerden çıkardığımız yorumlar; kesin bilgi veya ölçüm değil. Her birinde neyin bizi haksız çıkaracağını da yazdık.",
        "strong": "Güçlü sinyal", "growing": "Gelişen sinyal", "early": "Erken sinyal",
        "count": "Son 30 günün {total} başlığından {n} tanesi, {s} farklı yayıncı", "ask": "2027'nin sonuna kadar olur mu?",
        "yes": "Olur", "no": "Olmaz", "why": "Neden böyle düşünüyoruz?", "wrong": "Ne olursa yanılırız?", "jobs": "Etkileyebileceği meslekler",
        "stories": "Arkasındaki haberler", "none": "Bu trendle eşleşen haber başlığı henüz yok.", "charts": "AI hisselerinin grafiklerine bak",
        "device": "Tahminlerin yalnızca bu cihazda saklanır, biz toplamayız.",
        "howTitle": "Sinyali nasıl belirliyoruz?",
        "how": "Her sabah, son 30 günde seçtiğimiz haberlerin kaçının başlığında bu konu geçiyor diye sayıyoruz. Başlıkların en az %8'i ve en az 5 yayıncı varsa sinyal güçlü, en az %2'si ve en az 3 yayıncı varsa gelişen, altındaysa erken. Bu sayı konunun ne kadar yazıldığını gösterir, gerçekleşme ihtimalini değil. Tahmin cümlelerini kendimiz yazıyoruz.",
    },
}


CHART_TEXT = {
    "en": {
        "title": "AI stock charts: NVIDIA, Microsoft, Google and more", "h1": "How are AI stocks doing?",
        "description": "Daily charts of six AI companies with EMA 20, SMA 50 and Bollinger bands, and a simple way to read them. Not investment advice.",
        "lead": "Pick a company, look at its chart, then answer three questions. We put your answers together in plain words.",
        "note": "This is not investment advice. Do not buy or sell anything because of this page.",
        "pick": "Company", "none": "The chart needs JavaScript.",
        "readTitle": "Read the chart",
        "readText": "The numbers are at the top left of the chart. C is the last price. Compare it with the lines below.",
        "ema": "C compared with EMA 20", "sma": "C compared with MA 50", "band": "C compared with the BB bands",
        "above": "Above", "below": "Below", "top": "Near the upper band", "middle": "Around the middle", "bottom": "Near the lower band",
        "whatTitle": "What do these lines mean?",
        "what": (("EMA 20", "The average price of about the last 20 trading days. Recent days count more, so it turns quickly."),
                 ("MA 50 (SMA 50)", "The plain average of the last 50 trading days. It moves slowly and shows the longer direction."),
                 ("BB (Bollinger bands)", "Two bands around the 20-day average. They widen when the price swings a lot and narrow when it is calm. The three numbers are the middle, the upper and the lower band.")),
        "sourceTitle": "Where does the chart come from?",
        "source": "TradingView provides the chart and the prices, with a delay. When this page opens, your browser connects to TradingView. We do not see the prices ourselves, so the summary uses only your answers. We do not store or collect them.",
        "back": "See our trend about the money put into AI",
    },
    "tr": {
        "title": "AI hisse grafikleri: NVIDIA, Microsoft, Google ve diğerleri", "h1": "AI hisseleri ne durumda?",
        "description": "Altı AI şirketinin günlük grafiği: EMA 20, SMA 50, Bollinger bantları ve bunları okumanın kolay yolu. Yatırım tavsiyesi değildir.",
        "lead": "Şirketi seç, grafiğine bak, üç soruyu cevapla. Cevaplarını sade bir özete çevirelim.",
        "note": "Bu bir yatırım tavsiyesi değildir. Bu sayfaya bakarak bir şey alma ya da satma.",
        "pick": "Şirket", "none": "Grafik için JavaScript gerekiyor.",
        "readTitle": "Grafiği oku",
        "readText": "Sayılar grafiğin sol üstünde yazıyor. K son fiyattır. Onu aşağıdaki çizgilerle karşılaştır.",
        "ema": "K, EMA 20'ye göre nerede?", "sma": "K, MA 50'ye göre nerede?", "band": "K, BB bantlarına göre nerede?",
        "above": "Üstünde", "below": "Altında", "top": "Üst banda yakın", "middle": "Ortalarda", "bottom": "Alt banda yakın",
        "whatTitle": "Bu çizgiler ne demek?",
        "what": (("EMA 20", "Yaklaşık son 20 işlem gününün ortalama fiyatı. Yeni günlere daha çok ağırlık verir, bu yüzden çabuk döner."),
                 ("MA 50 (SMA 50)", "Son 50 işlem gününün düz ortalaması. Yavaş hareket eder, uzun dönemdeki yönü gösterir."),
                 ("BB (Bollinger bantları)", "20 günlük ortalamanın iki yanındaki bantlar. Fiyat çok oynayınca açılır, sakinleşince daralır. Üç sayı sırayla orta, üst ve alt banttır.")),
        "sourceTitle": "Grafik nereden geliyor?",
        "source": "Grafiği ve fiyatları TradingView gecikmeli olarak veriyor. Bu sayfa açılınca tarayıcın TradingView'e bağlanır. Fiyatları biz göremiyoruz, bu yüzden özet yalnızca senin cevaplarından çıkar. Cevaplarını saklamıyoruz ve toplamıyoruz.",
        "back": "AI'ye yatırılan parayla ilgili trendimize bak",
    },
}


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def lower_tr(text):
    return text.replace("İ", "i").replace("I", "ı").lower()


def slug_tr(name):
    plain = lower_tr(name).translate(str.maketrans("çğıöşü", "cgiosu"))
    return re.sub(r"[^a-z0-9]+", "-", plain).strip("-")


def page_path(job, lang):
    """Must match pageUrl() in site/home.js."""
    return f"tr/meslek/{slug_tr(job['tr']['name'])}.html" if lang == "tr" else f"jobs/{job['id'].replace('_', '-')}.html"


def js_strings(source, start):
    """Read the double-quoted strings of one language block of a script."""
    block = source[source.index(start):]
    pairs = re.findall(r'"?([\w.]+)"?: ("(?:[^"\\]|\\.)*")', block)
    return {key: json.loads(value) for key, value in pairs}


def alternates(en, tr):
    return "".join(
        f'<link rel="alternate" hreflang="{lang}" href="{ORIGIN}{path}">\n'
        for lang, path in (("en", en), ("tr", tr), ("x-default", en))
    )


def publisher(story):
    """Several feeds of one publisher count once."""
    source = story.get("source") or ""
    return next((name for name in ("arXiv", "Bloomberg", "WSJ", "Federal Reserve") if source.startswith(name)), source)


def trend_signals(trends, articles):
    """Count each trend's headlines. Only titles count: passing mentions in the text mislead."""
    articles = sorted(articles, key=lambda a: a.get("published_at") or "", reverse=True)
    last = date.fromisoformat(articles[0]["published_at"][:10]) if articles else date.today()
    since = (last - timedelta(days=TREND_DAYS - 1)).isoformat()
    recent_total = sum((a.get("published_at") or "") >= since for a in articles)
    result = []
    for trend in trends:
        pattern = re.compile(trend["match"], re.IGNORECASE)
        found = [a for a in articles if pattern.search(a.get("title") or "")]
        recent = [a for a in found if (a.get("published_at") or "") >= since]
        sources = {publisher(a) for a in recent}
        share = len(recent) / recent_total if recent_total else 0
        level = next((name for name, part, count in TREND_LEVELS if share >= part and len(sources) >= count), "early")
        # Each publisher's newest headline first, papers after news, two per publisher at most.
        ranked, used = [], {}
        for story in found:
            nth = used[publisher(story)] = used.get(publisher(story), 0) + 1
            if nth <= 2 and re.match(r"https?://", story.get("url") or ""):
                ranked.append((nth, publisher(story) == "arXiv", len(ranked), story))
        shown = [r[3] for r in sorted(ranked, key=lambda r: r[:3])]
        result.append({**trend, "count": len(recent), "total": recent_total, "sources": len(sources),
                       "level": level, "stories": shown[:TREND_STORIES]})
    return result


def trends_page(signals, jobs, lang, nav):
    x, e = TREND_TEXT[lang], escape
    root, path = "../" if lang == "tr" else "", TREND_PAGES[lang]
    home = root + ("tr/index.html" if lang == "tr" else "index.html")
    names = {j["id"]: (j["tr"] if lang == "tr" else j)["name"] for j in jobs}
    by_id = {j["id"]: j for j in jobs}

    def block(t):
        own = t[lang]
        links = "".join(f'<li><a href="{root}{page_path(by_id[j], lang)}">{e(names[j])}</a></li>' for j in t["jobs"])
        stories = "".join(
            f'<li><a href="{e(a["url"])}" target="_blank" rel="noopener noreferrer">{e(a["title"])}</a>'
            f'<small>{e(a.get("source") or "")}, {day_text(a.get("published_at"), lang)}</small></li>' for a in t["stories"])
        stories = f'<ul class="stories">{stories}</ul>' if stories else f'<p>{e(x["none"])}</p>'
        note = f'  <p class="note">{e(own["note"])}</p>\n' if own.get("note") else ""
        if t["id"] == "money":
            note += f'  <a class="more" href="{root}{CHART_PAGES[lang]}">{e(x["charts"])}</a>\n'
        count = x["count"].format(n=t["count"], total=t["total"], s=t["sources"])
        return f"""<article class="trend" id="{t['id']}" data-trend="{t['id']}"><div class="wrap">
  <h2>{e(own["title"])}</h2>
  <p class="signalline"><span class="signal {t['level']}">{e(x[t["level"]])}</span> {e(count)}</p>
  <div class="ask"><b>{e(x["ask"])}</b><div class="guess" role="group" aria-label="{e(x["ask"])}"><button type="button" class="btn" data-guess="1">{e(x["yes"])}</button><button type="button" class="btn" data-guess="0">{e(x["no"])}</button></div><span class="friend" role="status"></span></div>
{note}  <div class="reason"><div><h3>{e(x["why"])}</h3><p>{e(own["why"])}</p><h3>{e(x["wrong"])}</h3><p>{e(own["wrong"])}</p><h3>{e(x["jobs"])}</h3><ul class="links">{links}</ul></div>
  <div><h3>{e(x["stories"])}</h3>{stories}</div></div>
</div></article>"""

    body = f"""<div class="wrap lead">
  <h1>{e(x["h1"])}</h1>
  <p class="answer">{e(x["lead"])}</p>
  <p>{e(x["honest"])}</p>
</div>
<section class="friendintro" id="friendIntro" hidden></section>
{"".join(block(t) for t in signals)}
<section class="sharebar"><div class="wrap"><p id="guessStatus" role="status"></p><button type="button" class="btn main" id="guessShare" hidden></button><p>{e(x["device"])}</p></div></section>
<section class="wrap block"><h2>{e(x["howTitle"])}</h2><p>{e(x["how"])}</p></section>
"""
    return standalone_page(x, TREND_PAGES, "trends.js", body, lang, nav)


def charts_page(lang, nav):
    x, e, root = CHART_TEXT[lang], escape, "../" if lang == "tr" else ""
    picks = "".join(f'<button type="button" class="btn" data-symbol="{symbol}" aria-pressed="false">{name}</button>' for name, symbol in CHART_COMPANIES)

    def question(key, options):
        buttons = "".join(f'<button type="button" class="btn" data-q="{key}" data-a="{o}" aria-pressed="false">{e(x[o])}</button>' for o in options)
        return f'<div class="ask"><b>{e(x[key])}</b><div class="guess" role="group" aria-label="{e(x[key])}">{buttons}</div></div>'

    what = "".join(f"<li><h3>{e(name)}</h3><p>{e(text)}</p></li>" for name, text in x["what"])
    body = f"""<div class="wrap lead">
  <h1>{e(x["h1"])}</h1>
  <p class="answer">{e(x["lead"])}</p>
  <p class="note">{e(x["note"])}</p>
</div>
<section class="wrap" aria-label="{e(x["pick"])}">
  <div class="guess picks" role="group" aria-label="{e(x["pick"])}">{picks}</div>
  <div id="chart"><noscript><p>{e(x["none"])}</p></noscript></div>
</section>
<section class="readchart"><div class="wrap">
  <h2>{e(x["readTitle"])}</h2>
  <p>{e(x["readText"])}</p>
  {question("ema", ("above", "below"))}
  {question("sma", ("above", "below"))}
  {question("band", ("top", "middle", "bottom"))}
  <p id="reading" role="status"></p>
</div></section>
<section class="wrap block"><h2>{e(x["whatTitle"])}</h2><ul class="skills">{what}</ul></section>
<section class="wrap block"><h2>{e(x["sourceTitle"])}</h2><p>{e(x["source"])}</p><a class="more" href="{root}{TREND_PAGES[lang]}#money">{e(x["back"])}</a></section>
"""
    return standalone_page(x, CHART_PAGES, "charts.js", body, lang, nav)


def standalone_page(x, pages, script, body, lang, nav):
    """The frame shared by the trends page and the charts page."""
    e, path, root = escape, pages[lang], "../" if lang == "tr" else ""
    home = root + ("tr/index.html" if lang == "tr" else "index.html")

    def current(page):
        return ' aria-current="page"' if page == path else ""

    menu = "".join(f'<a href="{root}{page}"{current(page)}>{e(nav[key])}</a>' for page, key in (
        (TREND_PAGES[lang], "nav.trends"), (CHART_PAGES[lang], "nav.charts"), ("daily-brief.html", "common.dailyBrief"),
        ("job-profile.html", "common.jobs"), ("dashboard.html", "common.dashboard"), ("methodology.html", "common.methodology")))
    image = "og-card-tr.png" if lang == "tr" else "og-card.png"
    other = root + pages["en" if lang == "tr" else "tr"]
    return f"""<!doctype html>
<html lang="{lang}" data-lang="{lang}" data-alt="{other}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(x["title"])} | AI World Tracker</title>
<meta name="description" content="{e(x["description"])}">
<link rel="icon" type="image/svg+xml" href="{root}favicon.svg">
<link rel="canonical" href="{ORIGIN}{path}">
{alternates(pages["en"], pages["tr"])}<meta property="og:type" content="article">
<meta property="og:site_name" content="AI World Tracker">
<meta property="og:title" content="{e(x["title"])}">
<meta property="og:description" content="{e(x["description"])}">
<meta property="og:url" content="{ORIGIN}{path}">
<meta property="og:image" content="{ORIGIN}{image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="{root}home.css">
</head>
<body class="trendpage">
<a class="skip" href="#main">{e(TEXT[lang]["skip"])}</a>
<header class="top">
  <a class="brand" href="{home}">AI World Tracker</a>
  <nav aria-label="{'Ana menü' if lang == 'tr' else 'Primary navigation'}">{menu}</nav>
  <div class="lang" data-lang-switch role="group" aria-label="Language / Dil"></div>
</header>
<main id="main">
{body}</main>
<script src="{root}i18n.js"></script>
<script src="{root}ui-utils.js"></script>
<script src="{root}{script}"></script>
</body>
</html>
"""


def day_text(value, lang):
    try:
        day = date.fromisoformat((value or "")[:10])
    except ValueError:
        return ""
    return f"{day.day} {MONTHS_TR[day.month - 1]} {day.year}" if lang == "tr" else f"{day:%B} {day.day}, {day.year}"


def in_question(job, lang):
    if lang == "tr":
        name = job["tr"]["object"]
        return name if name.startswith("İK") else lower_tr(name)
    name = job["name"] + "s"
    return name if name.startswith("HR") else name[0].lower() + name[1:]


def job_page(job, jobs, impacts, lang, nav):
    x, root = TEXT[lang], "../../" if lang == "tr" else "../"
    shown = job["tr"] if lang == "tr" else job
    labelled = [(new, job["taskImpact"].get(old[0]) != "human") for new, old in zip(shown["tasks"], job["tasks"])]
    ai, human = [t for t, yes in labelled if yes], [t for t, yes in labelled if not yes]
    question = x["question"].format(object=in_question(job, lang))
    answer = x["mixed" if ai and human else "all_ai" if ai else "all_human"].format(total=len(labelled), a=len(ai), m=len(human))
    description = x["description"].format(name=shown["name"], tasks=", ".join(t[0] for t in shown["tasks"]))
    path, other = page_path(job, lang), page_path(job, "en" if lang == "tr" else "tr")
    home = root + ("tr/index.html" if lang == "tr" else "index.html")
    e = escape

    def side(css, title, tasks):
        if not tasks:
            return ""
        items = "".join(f"<li><h3>{e(n)}</h3><p>{e(d)}</p></li>" for n, d in tasks)
        return f'<section class="side {css}" style="--n:{len(tasks)}"><h2>{e(title)}</h2><ul>{items}</ul></section>'

    stories = [r for r in impacts if any(o.get("name") == job["name"] for o in r.get("occupations") or [])][:MAX_STORIES]
    news = "".join(
        f'<li><a href="{e(r["url"])}" target="_blank" rel="noopener noreferrer">{e(r["title"])}</a>'
        f'<small>{e(r.get("source") or "")}, {day_text(r.get("published_at"), lang)}</small></li>'
        for r in stories if re.match(r"https?://", r.get("url") or "")
    )
    news = f'<p>{e(x["news_note"])}</p><ul class="stories">{news}</ul>' if news else f'<p>{e(x["no_news"])}</p>'
    skills = "".join(f"<li><h3>{e(n)}</h3><p>{e(d)}</p></li>" for n, d in shown["skills"])
    others = "".join(
        f'<li><a href="{root}{page_path(j, lang)}">{e((j["tr"] if lang == "tr" else j)["name"])}</a></li>'
        for j in jobs if j is not job
    )
    menu = "".join(f'<a href="{root}{page}.html">{e(nav[key])}</a>' for page, key in (
        (TREND_PAGES[lang][:-5], "nav.trends"), (CHART_PAGES[lang][:-5], "nav.charts"), ("daily-brief", "common.dailyBrief"), ("job-profile", "common.jobs"),
        ("dashboard", "common.dashboard"), ("methodology", "common.methodology")))
    image = "og-card-tr.png" if lang == "tr" else "og-card.png"
    return f"""<!doctype html>
<html lang="{lang}" data-lang="{lang}" data-alt="{root}{other}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(question)} | AI World Tracker</title>
<meta name="description" content="{e(description)}">
<link rel="icon" type="image/svg+xml" href="{root}favicon.svg">
<link rel="canonical" href="{ORIGIN}{path}">
{alternates(page_path(job, "en"), page_path(job, "tr"))}<meta property="og:type" content="article">
<meta property="og:site_name" content="AI World Tracker">
<meta property="og:title" content="{e(question)}">
<meta property="og:description" content="{e(description)}">
<meta property="og:url" content="{ORIGIN}{path}">
<meta property="og:image" content="{ORIGIN}{image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="{root}home.css">
</head>
<body class="jobpage">
<a class="skip" href="#main">{e(x["skip"])}</a>
<header class="top">
  <a class="brand" href="{home}">AI World Tracker</a>
  <nav aria-label="{'Ana menü' if lang == 'tr' else 'Primary navigation'}">{menu}</nav>
  <div class="lang" data-lang-switch role="group" aria-label="Language / Dil"></div>
</header>
<main id="main">
<div class="wrap lead">
  <h1>{e(question)}</h1>
  <p class="answer">{e(answer)}</p>
  <p>{e(x["honest"])} <a href="{root}methodology.html">{e(x["method"])}</a></p>
  <a class="btn main" href="{home}?job={job['id']}">{e(x["play"])}</a>
</div>
<div class="sides">{side("ai", x["ai"], ai)}{side("me", x["human"], human)}</div>
<section class="wrap block"><h2>{e(x["skills"])}</h2><ul class="skills">{skills}</ul></section>
<section class="wrap block"><h2>{e(x["news"])}</h2>{news}</section>
<section class="wrap block"><h2>{e(x["others"])}</h2><ul class="links">{others}</ul></section>
</main>
<script src="{root}i18n.js"></script>
</body>
</html>
"""


def turkish_home(site, jobs, nav):
    html = (site / "index.html").read_text(encoding="utf-8")
    words = js_strings((site / "home.js").read_text(encoding="utf-8"), "\n    tr: {")

    def swap(pattern, repl, text, count=1):
        text, found = re.subn(pattern, repl, text, flags=re.S)
        if found < count:
            raise ValueError(f"index.html no longer contains {pattern}")
        return text

    html = swap(r'<html lang="en">', '<html lang="tr" data-lang="tr" data-alt="index.html">', html)
    # Links stay relative to the site root, as on the English home page.
    html = swap(r'(<meta charset="utf-8">)', r'\1\n<base href="../">', html)
    html = swap(r'href="#card"', 'href="tr/#card"', html)
    html = swap(r'href="index\.html"', 'href="tr/index.html"', html)
    html = swap(r"<title>.*?</title>", lambda m: f"<title>{escape(words['title'])}</title>", html)
    pitch = "Mesleğini seç, görevlerini yapay zekâ ile kendin arasında paylaştır ve kaynaklı AI haberleriyle karşılaştır. 14 meslek, 56 görev, uydurma otomasyon yüzdesi yok."
    for name in ('name="description"', 'property="og:description"'):
        html = swap(rf'(<meta {name} content=")[^"]*', lambda m: m[1] + pitch, html)
    html = swap(r'(<meta property="og:title" content=")[^"]*', lambda m: m[1] + "Bu iş kimin? İşini AI ile paylaştır", html)
    html = swap(rf'(<link rel="canonical" href="{re.escape(ORIGIN)})', r"\1tr/", html)
    html = swap(rf'(property="og:url" content="{re.escape(ORIGIN)})', r"\1tr/", html)
    html = swap(r"og-card\.png", "og-card-tr.png", html)
    html = swap(r'(data-l="(\w+)"[^>]*>)[^<]*', lambda m: m[1] + escape(words[m[2]], quote=False), html, 8)
    html = swap(r'(data-i18n="([\w.]+)"[^>]*>)[^<]*', lambda m: m[1] + escape(nav[m[2]], quote=False), html, 4)
    html = swap(r'href="trends\.html" data-href-tr="tr/trendler\.html"', 'href="tr/trendler.html"', html, 2)
    html = swap(r'href="charts\.html" data-href-tr="tr/grafikler\.html"', 'href="tr/grafikler.html"', html, 2)
    links = "".join(f'<li><a href="{page_path(j, "tr")}">{escape(j["tr"]["name"])}</a></li>' for j in jobs)
    return swap(r'(<ul id="jobLinks"[^>]*>).*?(</ul>)', lambda m: m[1] + links + m[2], html)


def build(site=SITE):
    jobs = read_json(site / "data" / "job-profiles.json")["jobs"]
    impacts, articles = [], []
    for month in read_json(site / "data" / "archive" / "index.json")["months"]:
        archived = read_json(site / "data" / "archive" / f"{month['month']}.json")
        impacts += archived.get("impacts") or []
        articles += archived.get("articles") or []
    impacts.sort(key=lambda r: r.get("published_at") or "", reverse=True)
    i18n = (site / "i18n.js").read_text(encoding="utf-8")
    # The first block ends where the second starts, so read English from its own part.
    split = i18n.index("\n    tr: {")
    nav = {"en": js_strings(i18n[:split], "\n    en: {"), "tr": js_strings(i18n, "\n    tr: {")}

    pages = {"tr/index.html": turkish_home(site, jobs, nav["tr"])}
    for lang in ("en", "tr"):
        for job in jobs:
            pages[page_path(job, lang)] = job_page(job, jobs, impacts, lang, nav[lang])
    signals = trend_signals(read_json(site / "data" / "trends.json")["trends"], articles)
    for lang, path in TREND_PAGES.items():
        pages[path] = trends_page(signals, jobs, lang, nav[lang])
        pages[CHART_PAGES[lang]] = charts_page(lang, nav[lang])
    # The home page needs only the sentences and the level.
    (site / "data" / "trend-signals.json").write_text(json.dumps({"trends": [
        {"id": t["id"], "level": t["level"], "en": {"title": t["en"]["title"]}, "tr": {"title": t["tr"]["title"]}} for t in signals
    ]}, ensure_ascii=False), encoding="utf-8")
    for path, html in pages.items():
        target = site / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(html, encoding="utf-8")

    urls = ["", "tr/", *(f"{name}.html" for name in STATIC), *(p for p in pages if p != "tr/index.html")]
    body = "".join(f"  <url><loc>{ORIGIN}{url}</loc></url>\n" for url in urls)
    (site / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + body + "</urlset>\n", encoding="utf-8")
    return len(pages)


if __name__ == "__main__":
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else SITE
    print(f"Wrote {build(target)} pages and the sitemap to {target}")
