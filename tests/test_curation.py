"""Run with: python -m unittest discover tests"""
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from analyze_impact import revalidate_impact  # noqa: E402
from auto_curate import filter_news, refresh_snapshot_counts  # noqa: E402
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


class SourceConfig(unittest.TestCase):
    def test_general_feeds_are_filtered(self):
        sources = json.loads((ROOT / "data" / "sources.json").read_text(encoding="utf-8"))
        flagged = {s["id"] for s in sources if s.get("ai_filter")}
        self.assertEqual(flagged, {"mit_technology_review", "ars_technica"})


if __name__ == "__main__":
    unittest.main()
