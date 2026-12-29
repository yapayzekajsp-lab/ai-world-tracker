"""Write the pages search engines need as plain HTML.

One page per occupation in English and Turkish, a Turkish home page and the
sitemap. Runs before every deploy; the output is not committed.

Usage: python scripts/build_pages.py [site directory]
"""
import json
import re
import sys
from datetime import date
from html import escape
from pathlib import Path

SITE = Path(__file__).resolve().parents[1] / "site"
ORIGIN = "https://yapayzekajsp-lab.github.io/ai-world-tracker/"
STATIC = ["dashboard", "job-profile", "daily-brief", "impact-explorer", "methodology", "monthly-brief", "self-check"]
MAX_STORIES = 8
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
        ("daily-brief", "common.dailyBrief"), ("job-profile", "common.jobs"),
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
    links = "".join(f'<li><a href="{page_path(j, "tr")}">{escape(j["tr"]["name"])}</a></li>' for j in jobs)
    return swap(r'(<ul id="jobLinks"[^>]*>).*?(</ul>)', lambda m: m[1] + links + m[2], html)


def build(site=SITE):
    jobs = read_json(site / "data" / "job-profiles.json")["jobs"]
    impacts = []
    for month in read_json(site / "data" / "archive" / "index.json")["months"]:
        impacts += read_json(site / "data" / "archive" / f"{month['month']}.json").get("impacts") or []
    impacts.sort(key=lambda r: r.get("published_at") or "", reverse=True)
    i18n = (site / "i18n.js").read_text(encoding="utf-8")
    # The first block ends where the second starts, so read English from its own part.
    split = i18n.index("\n    tr: {")
    nav = {"en": js_strings(i18n[:split], "\n    en: {"), "tr": js_strings(i18n, "\n    tr: {")}

    pages = {"tr/index.html": turkish_home(site, jobs, nav["tr"])}
    for lang in ("en", "tr"):
        for job in jobs:
            pages[page_path(job, lang)] = job_page(job, jobs, impacts, lang, nav[lang])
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
