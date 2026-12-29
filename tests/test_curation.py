"""Run with: python -m unittest discover tests"""
import json
import re
import shutil
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from analyze_impact import revalidate_impact  # noqa: E402
from auto_curate import filter_news, refresh_snapshot_counts, update_archive  # noqa: E402
from build_pages import build  # noqa: E402
from text_utils import is_ai_related  # noqa: E402

TAX = json.loads((ROOT / "data" / "impact_taxonomy.json").read_text(encoding="utf-8"))


def record(title="A story", occupations=(), sectors=()):
    def items(pairs):
        return [{"id": i, "name": i, "matched_terms": terms, "match_strength": "strong"} for i, terms in pairs]
    return {"title": title, "occupations": items(occupations), "sectors": items(sectors), "countries": []}


class AiFilter(unittest.TestCase):
    def test_accepts_ai_stories(self):
        for text in ("Study finds AI chatbots abandon advice", "OpenAI ships a model", "New large language models",
                     "Vibe coders take on Strava", "A.I. in courts", "AI-powered hacks", "GPT-6 arrives"):
            self.assertTrue(is_ai_related(text), text)

    def test_rejects_other_stories(self):
        for text in ("Our top 12 Clint Eastwood films", "Said the captain: aim high", "Real estate agent sued",
                     "Live-action Legend of Zelda gets first trailer", "Gemini capsule restored by NASA"):
            self.assertFalse(is_ai_related(text), text)

    def test_only_flagged_sources_are_filtered(self):
        sources = [{"name": "General", "ai_filter": True}, {"name": "Lab"}]
        items = [
            {"source": "General", "title": "Movie review", "description": ""},
            {"source": "General", "title": "Movie review", "description": "Made with AI"},
            {"source": "Lab", "title": "Movie review", "description": ""},
        ]
        self.assertEqual(filter_news(items, sources), items[1:])


class Revalidation(unittest.TestCase):
    def test_drops_terms_no_longer_in_taxonomy(self):
        self.assertIsNone(revalidate_impact(record(occupations=[("translator", ["language model"])]), TAX))

    def test_drops_lone_single_word_terms(self):
        self.assertIsNone(revalidate_impact(record(occupations=[("research_scientist", ["scientist"])]), TAX))

    def test_keeps_strong_links_and_drops_weak_ones(self):
        got = revalidate_impact(record(
            occupations=[("software_developer", ["coding agent"]), ("translator", ["language model"])]), TAX)
        self.assertEqual([o["id"] for o in got["occupations"]], ["software_developer"])
        self.assertEqual(got["occupations"][0]["match_strength"], "strong")

    def test_drops_term_used_in_excluded_phrase_in_title(self):
        self.assertIsNone(revalidate_impact(
            record("The Narrative Supply Chain", sectors=[("manufacturing", ["supply chain"])]), TAX))

    def test_ids_used_above_exist(self):
        ids = {x["id"] for k in ("occupations", "sectors") for x in TAX[k]}
        self.assertLessEqual({"translator", "research_scientist", "software_developer", "manufacturing"}, ids)


class Snapshots(unittest.TestCase):
    def test_recounts_finished_days_only_when_fully_covered(self):
        news = [{"published_at": d + "T10:00:00+00:00", "category": "c"}
                for d in ("2026-01-01", "2026-01-02", "2026-01-02", "2026-01-03")]
        snaps = [{"snapshot_date": f"2026-01-0{i}", "approved_news_count": 9} for i in (1, 2, 3)]
        got = refresh_snapshot_counts(snaps, news, "2026-01-03")
        # Day 1 is the oldest retained day (may be trimmed): left alone. Day 3 is still running.
        self.assertEqual([s["approved_news_count"] for s in got], [9, 2, 1])
        self.assertEqual([s.get("news_complete") for s in got], [None, True, False])
        self.assertEqual(got[1]["category_breakdown"], {"c": 2})


class Archive(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.dir = Path(tmp.name) / "archive"

    def news(self, url, day, title=None):
        return {"url": url, "title": title or url, "source": "Lab", "description": "", "published_at": day + "T00:00:00+00:00"}

    def update(self, *articles, sources=()):
        return update_archive(self.dir, articles, [], sources, TAX)

    def urls(self, month):
        return [a["url"] for a in json.loads((self.dir / f"{month}.json").read_text(encoding="utf-8"))["articles"]]

    def test_keeps_old_stories_that_left_the_live_list(self):
        self.update(self.news("a", "2026-01-05"), self.news("b", "2026-02-01"))
        index = self.update(self.news("c", "2026-02-02"))
        self.assertEqual(self.urls("2026-01"), ["a"])
        self.assertEqual(self.urls("2026-02"), ["c", "b"])
        self.assertEqual([m["month"] for m in index], ["2026-02", "2026-01"])

    def test_rerun_changes_nothing(self):
        self.update(self.news("a", "2026-01-05"))
        before = {p.name: p.read_text(encoding="utf-8") for p in self.dir.iterdir()}
        self.update(self.news("a", "2026-01-05"))
        self.assertEqual(before, {p.name: p.read_text(encoding="utf-8") for p in self.dir.iterdir()})

    def test_fresh_copy_wins_and_undated_is_skipped(self):
        self.update(self.news("a", "2026-01-05", "old"))
        self.update(self.news("a", "2026-01-05", "new"), {"url": "x", "title": "x", "published_at": None})
        data = json.loads((self.dir / "2026-01.json").read_text(encoding="utf-8"))
        self.assertEqual([a["title"] for a in data["articles"]], ["new"])

    def test_unreadable_file_is_not_overwritten(self):
        self.update(self.news("a", "2026-01-05"))
        (self.dir / "2026-01.json").write_text("{broken", encoding="utf-8")
        with self.assertRaises(ValueError):
            self.update(self.news("b", "2026-01-06"))
        self.assertEqual((self.dir / "2026-01.json").read_text(encoding="utf-8"), "{broken")


class JobProfiles(unittest.TestCase):
    def test_turkish_text_covers_every_task_and_skill(self):
        jobs = json.loads((ROOT / "site" / "data" / "job-profiles.json").read_text(encoding="utf-8"))["jobs"]
        for job in jobs:
            self.assertEqual(len(job["tr"]["tasks"]), len(job["tasks"]), job["id"])
            self.assertEqual(len(job["tr"]["skills"]), len(job["skills"]), job["id"])
            self.assertEqual(set(job["taskImpact"]), {t[0] for t in job["tasks"]}, job["id"])


class TurkishLabels(unittest.TestCase):
    def test_every_name_the_pages_show_has_a_turkish_label(self):
        source = (ROOT / "site" / "i18n.js").read_text(encoding="utf-8")
        block = source[source.index("LABELS_TR = {"):]
        labels = json.loads(block[block.index("{"):block.index("};") + 1])
        for job in json.loads((ROOT / "site" / "data" / "job-profiles.json").read_text(encoding="utf-8"))["jobs"]:
            self.assertEqual(labels[job["name"]], job["tr"]["name"])
            self.assertTrue(job["tr"]["summary"])
        wanted = {item["name"] for key in ("occupations", "sectors", "countries") for item in TAX[key]}
        wanted |= {item["sector"] for item in TAX["occupations"]}
        code = (ROOT / "scripts" / "analyze_impact.py").read_text(encoding="utf-8")
        body = code[code.index("def classify("):code.index("def analyze_article(")]
        wanted |= set(re.findall(r'return "([^"]+)"', body)) | set(re.findall(r'"([^"]* signal)"', body))
        self.assertEqual(wanted - set(labels), set())

    def test_every_country_has_a_place_on_the_map(self):
        page = (ROOT / "site" / "dashboard.html").read_text(encoding="utf-8")
        points = page[page.index("COUNTRY_POINTS = {"):]
        points = set(re.findall(r'"([^"]+)": \[', points[:points.index("};")]))
        self.assertEqual({c["name"] for c in TAX["countries"]} - points, set())


class BuildPages(unittest.TestCase):
    def test_every_page_exists_links_resolve_and_languages_pair_up(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "site"
            shutil.copytree(ROOT / "site", out)
            build(out)
            pages = [*out.glob("jobs/*.html"), *out.glob("tr/meslek/*.html"), out / "index.html", out / "tr" / "index.html"]
            self.assertEqual(len(pages), 30)
            sitemap = (out / "sitemap.xml").read_text(encoding="utf-8")
            titles = set()
            for page in pages:
                html = page.read_text(encoding="utf-8")
                titles.add(re.search(r"<title[^>]*>(.*?)</title>", html)[1])
                canonical = re.search(r'rel="canonical" href="([^"]+)"', html)[1]
                self.assertIn(f"<loc>{canonical}</loc>", sitemap)
                self.assertEqual(html.count('rel="alternate"'), 3, page)
                base = page.parent.parent if page.parent.name == "tr" else page.parent
                for link in re.findall(r'(?:href|src)="([^"#]+)"', html.replace('<base href="../">', "")):
                    if not link.startswith("http"):
                        self.assertTrue((base / link.split("?")[0]).exists(), f"{page}: {link}")
            self.assertEqual(len(titles), 30)
            self.assertIn("Bu iş kimin?", (out / "tr" / "index.html").read_text(encoding="utf-8"))


class SourceConfig(unittest.TestCase):
    def test_general_feeds_are_filtered(self):
        sources = json.loads((ROOT / "data" / "sources.json").read_text(encoding="utf-8"))
        flagged = {s["id"] for s in sources if s.get("ai_filter")}
        self.assertEqual(flagged, {"mit_technology_review", "ars_technica"})


if __name__ == "__main__":
    unittest.main()
