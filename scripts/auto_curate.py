#!/usr/bin/env python3

"""Conservative zero-cost auto-curator with safe JSON merge.
Never wipes existing site/data/approved_news.json, approved_impacts.json, or
daily_snapshots.json when running on a fresh GitHub Actions runner or when an
RSS feed temporarily fails.
"""
import json
import re
import shutil
import sqlite3
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

from analyze_impact import filter_high_confidence, revalidate_impact
from text_utils import clean_text, is_ai_related

ROOT = Path(__file__).resolve().parents[1]
DB = ROOT / "data" / "aiwt.sqlite"
SITE_DATA = ROOT / "site" / "data"
NEWS_JSON = SITE_DATA / "approved_news.json"
IMPACTS_JSON = SITE_DATA / "approved_impacts.json"
SNAP_JSON = SITE_DATA / "daily_snapshots.json"
ARCHIVE_DIR = SITE_DATA / "archive"
TAXONOMY = ROOT / "data" / "impact_taxonomy.json"
SOURCES = ROOT / "data" / "sources.json"

MAX_PER_SOURCE = 8
MAX_NEWS_TOTAL = 120
MAX_IMPACTS_TOTAL = 180


def load_json(path, default):
    if not path.exists():
        return default
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return default


def safe_list(val):
    if isinstance(val, list):
        return val
    try:
        parsed = json.loads(val or "[]")
        return parsed if isinstance(parsed, list) else []
    except Exception:
        return []


def has_strong_match(row):
    for col in ("occupations", "sectors"):
        for item in safe_list(row[col]):
            if item.get("match_strength") == "strong":
                return True
    return False


def _dedupe_key(item, index):
    title = re.sub(r"\s+", " ", (item.get("title") or "").lower()).strip()
    return title or item.get("url") or item.get("id") or f"__index_{index}"


def _dedupe_better(candidate, current):
    """Keep a description-rich copy, otherwise the newest publication."""
    candidate_desc = bool((candidate.get("description") or "").strip())
    current_desc = bool((current.get("description") or "").strip())
    if candidate_desc != current_desc:
        return candidate_desc
    return (candidate.get("published_at") or "") > (current.get("published_at") or "")


def dedupe_news(items):
    """Collapse same-title duplicates, preferring a copy with a description."""
    best = {}
    order = []
    for index, item in enumerate(items):
        key = _dedupe_key(item, index)
        if key not in best:
            best[key] = item
            order.append(key)
        elif _dedupe_better(item, best[key]):
            best[key] = item
    return [best[key] for key in order]


def filter_news(items, sources):
    """Drop stories without an explicit AI mention from feeds flagged with "ai_filter".

    With "ai_filter": "title" the headline itself must mention AI, because finance
    summaries often mention it in passing. Opinion columns of those feeds are left out.
    """
    modes = {s["name"]: s["ai_filter"] for s in sources if s.get("ai_filter")}

    def wanted(item):
        mode, title = modes.get(item.get("source")), item.get("title") or ""
        if mode == "title":
            return is_ai_related(title) and not title.startswith("Opinion |")
        return not mode or is_ai_related(f"{title} {item.get('description') or ''}")

    return [x for x in items if wanted(x)]


def by_newest(items):
    return sorted(
        items,
        key=lambda x: (x.get("published_at") or x.get("created_at") or "", x.get("title") or ""),
        reverse=True,
    )


def update_archive(directory, articles, impacts, sources, taxonomy):
    """Merge records into one file per publication month; months are never trimmed.

    Archived records are held to the current filter and matching rules. An unreadable
    archive file raises instead of being replaced, so history cannot be lost silently.
    """
    directory.mkdir(parents=True, exist_ok=True)
    months = {}
    for path in directory.glob("[0-9][0-9][0-9][0-9]-[0-9][0-9].json"):
        months[path.stem] = json.loads(path.read_text(encoding="utf-8"))
    for kind, items in (("articles", articles), ("impacts", impacts)):
        for item in items:
            month = (item.get("published_at") or "")[:7]
            if re.fullmatch(r"\d{4}-\d{2}", month) and item.get("url"):
                months.setdefault(month, {}).setdefault(kind, []).append(item)

    index = []
    for month in sorted(months, reverse=True):
        # Later entries win, so a fresh copy replaces the archived one.
        news = {x["url"]: x for x in months[month].get("articles", [])}
        news = by_newest(dedupe_news(by_newest(filter_news(news.values(), sources))))
        links = {x["url"]: x for x in months[month].get("impacts", [])}
        links = by_newest(r for r in (revalidate_impact(x, taxonomy) for x in links.values()) if r)
        data = {"month": month, "articles": news, "impacts": links}
        (directory / f"{month}.json").write_text(
            json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        index.append({"month": month, "news": len(news), "impacts": len(links)})
    (directory / "index.json").write_text(
        json.dumps({"months": index}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return index


def refresh_snapshot_counts(snapshots, news, today):
    """Recount news per publication day, so late-arriving stories reach finished days.

    The oldest retained day may already be trimmed by MAX_NEWS_TOTAL, so it and anything
    before it keep their recorded count. Today is marked incomplete.
    """
    by_day = {}
    for item in news:
        day = (item.get("published_at") or "")[:10]
        if day:
            by_day.setdefault(day, []).append(item)
    oldest = min(by_day, default=today)
    out = []
    for snap in snapshots:
        snap = dict(snap)
        day = snap["snapshot_date"]
        if day > oldest or day == today:
            stories = by_day.get(day, [])
            categories = {}
            for item in stories:
                cat = item.get("category") or "Uncategorized"
                categories[cat] = categories.get(cat, 0) + 1
            snap["approved_news_count"] = len(stories)
            snap["category_breakdown"] = categories
            snap["news_complete"] = day < today
        out.append(snap)
    return out


def main():
    if not DB.exists():
        raise SystemExit("Database not found. Run scripts/collect_news.py first.")

    SITE_DATA.mkdir(parents=True, exist_ok=True)
    target_taxonomy = SITE_DATA / "impact_taxonomy.json"
    if TAXONOMY.exists():
        current_taxonomy = target_taxonomy.read_text(encoding="utf-8") if target_taxonomy.exists() else None
        if current_taxonomy != TAXONOMY.read_text(encoding="utf-8"):
            shutil.copyfile(TAXONOMY, target_taxonomy)
    now_dt = datetime.now(timezone.utc)
    now = now_dt.isoformat()
    today_utc = now_dt.date().isoformat()

    existing_news_data = load_json(NEWS_JSON, {"articles": []})
    existing_impacts_data = load_json(IMPACTS_JSON, {"impacts": []})
    existing_snap_data = load_json(SNAP_JSON, {"snapshots": []})

    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row

    source_config = json.loads(SOURCES.read_text(encoding="utf-8"))
    sources = [r["source_id"] for r in conn.execute("SELECT DISTINCT source_id FROM articles").fetchall()]
    for sid in sources:
        rows = [
            dict(r)
            for r in conn.execute(
                """SELECT id, source_name AS source, title, description FROM articles
                   WHERE source_id = ? AND review_status IN ('pending', 'approved')
                   ORDER BY COALESCE(published_at, collected_at) DESC""",
                (sid,),
            )
        ]
        # Filter before the cap so off-topic stories do not use up a source's slots.
        ids = [r["id"] for r in filter_news(rows, source_config)[:MAX_PER_SOURCE]]
        if ids:
            ph = ",".join("?" * len(ids))
            conn.execute(
                f"UPDATE articles SET review_status='approved' WHERE id IN ({ph}) AND review_status='pending'",
                ids,
            )
    conn.commit()
    conn.close()

    subprocess.run([sys.executable, str(ROOT / "scripts" / "analyze_impact.py")], check=True)

    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row

    candidates = conn.execute(
        "SELECT id, occupations, sectors FROM impact_candidates WHERE review_status='pending'"
    ).fetchall()
    auto_count = 0
    for c in candidates:
        if has_strong_match(c):
            conn.execute("UPDATE impact_candidates SET review_status='approved' WHERE id=?", (c["id"],))
            auto_count += 1
    conn.commit()

    news_map = {}
    for item in existing_news_data.get("articles", []):
        key = item.get("url") or item.get("id")
        if key:
            is_arxiv = "arxiv" in (item.get("source") or "").lower()
            item = dict(item)
            item["title"] = clean_text(item.get("title", ""), is_arxiv=is_arxiv)
            item["description"] = clean_text(item.get("description", ""), is_arxiv=is_arxiv)
            news_map[key] = item

    new_news_rows = conn.execute(
        """SELECT id, source_name AS source, title, url, description, published_at, category
           FROM articles
           WHERE review_status='approved'
           ORDER BY COALESCE(published_at, collected_at) DESC"""
    ).fetchall()
    for r in new_news_rows:
        d = dict(r)
        is_arxiv = "arxiv" in (d.get("source") or "").lower()
        d["title"] = clean_text(d.get("title", ""), is_arxiv=is_arxiv)
        d["description"] = clean_text(d.get("description", ""), is_arxiv=is_arxiv)
        key = d.get("url") or d.get("id")
        if key:
            news_map[key] = d

    all_news = by_newest(filter_news(news_map.values(), source_config))
    merged_news = all_news[:MAX_NEWS_TOTAL]
    news_before_dedup = len(merged_news)
    merged_news = dedupe_news(merged_news)
    news_after_dedup = len(merged_news)

    NEWS_JSON.write_text(
        json.dumps(
            {
                "generated_at": now,
                "curation_mode": "automated_rule_based_merge_per_source_cap",
                "articles": merged_news,
            },
            ensure_ascii=False,
            indent=2,
        ) + "\n",
        encoding="utf-8",
    )

    # Older records are held to the current rules too, so retired keywords do not linger.
    taxonomy = json.loads(TAXONOMY.read_text(encoding="utf-8"))
    impact_map = {}
    for item in existing_impacts_data.get("impacts", []):
        key = item.get("url") or item.get("id")
        item = revalidate_impact(item, taxonomy)
        if key and item:
            impact_map[key] = item
    existing_impact_keys = set(impact_map)

    new_impact_rows = conn.execute(
        """SELECT * FROM impact_candidates
           WHERE review_status='approved'
           ORDER BY COALESCE(published_at, created_at) DESC"""
    ).fetchall()
    for r in new_impact_rows:
        d = dict(r)
        is_arxiv = "arxiv" in (d.get("source") or "").lower()
        d["title"] = clean_text(d.get("title", ""), is_arxiv=is_arxiv)
        d["occupations"] = filter_high_confidence(safe_list(d["occupations"]))
        d["sectors"] = filter_high_confidence(safe_list(d["sectors"]))
        d["countries"] = safe_list(d["countries"])
        # Require at least one surviving high-confidence occupation or sector
        if not (d["occupations"] or d["sectors"]):
            continue
        key = d.get("url") or d.get("id")
        if key and key in existing_impact_keys:
            # Already published and revalidated above; only new candidates enter the map.
            continue
        if key:
            impact_map[key] = d

    all_impacts = by_newest(impact_map.values())
    merged_impacts = all_impacts[:MAX_IMPACTS_TOTAL]
    archive = update_archive(ARCHIVE_DIR, all_news, all_impacts, source_config, taxonomy)

    IMPACTS_JSON.write_text(
        json.dumps(
            {
                "generated_at": now,
                "note": "Merged curated rule-based matches; every record, old or new, must pass the current high-confidence rules. Mentions do not prove workplace adoption, automation, or job displacement.",
                "impacts": merged_impacts,
            },
            ensure_ascii=False,
            indent=2,
        ) + "\n",
        encoding="utf-8",
    )
    conn.close()

    today_news = [a for a in merged_news if (a.get("published_at") or "").startswith(today_utc)]
    occ_set, sec_set, cty_set = set(), set(), set()
    for item in merged_impacts:
        for x in safe_list(item.get("occupations")):
            k = x.get("id") or x.get("name")
            if k:
                occ_set.add(k)
        for x in safe_list(item.get("sectors")):
            k = x.get("id") or x.get("name")
            if k:
                sec_set.add(k)
        for x in safe_list(item.get("countries")):
            k = x.get("id") or x.get("name")
            if k:
                cty_set.add(k)

    today_snap = {
        "snapshot_date": today_utc,
        "approved_news_count": len(today_news),
        "approved_impact_count": len(merged_impacts),
        "occupation_topics_count": len(occ_set),
        "sector_topics_count": len(sec_set),
        "country_mentions_count": len(cty_set),
        "category_breakdown": {},
        "created_at": now,
        "definition_version": "v5-ai-filter-revalidated-recounted-days-utc",
    }

    snap_by_date = {s["snapshot_date"]: s for s in existing_snap_data.get("snapshots", []) if s.get("snapshot_date")}
    snap_by_date[today_utc] = today_snap
    history = refresh_snapshot_counts([snap_by_date[d] for d in sorted(snap_by_date)], merged_news, today_utc)

    SNAP_JSON.write_text(
        json.dumps(
            {
                "generated_at": now,
                "definition": {
                    "approved_news_count": "Merged curated news published on this date (UTC). Recounted after the day ends; news_complete is false while the day is running.",
                    "approved_impact_count": "All merged high-confidence impact records as of this snapshot.",
                    "occupation_topics_count": "Distinct occupations linked to merged evidence.",
                    "sector_topics_count": "Distinct sectors linked to merged evidence.",
                    "country_mentions_count": "Distinct countries mentioned in merged evidence.",
                    "warning": "These are reviewed/rule-based evidence counts, not estimates of automation, adoption, or job displacement.",
                },
                "snapshots": history,
            },
            ensure_ascii=False,
            indent=2,
        ) + "\n",
        encoding="utf-8",
    )

    print(
        f"Merge auto-curation complete: {len(merged_news)} news total "
        f"({news_before_dedup} before dedup, {news_after_dedup} after dedup, "
        f"{len(today_news)} dated {today_utc}), {auto_count} new strong impacts approved "
        f"({len(merged_impacts)} total), {len(occ_set)} occupations, {len(sec_set)} sectors, {len(cty_set)} countries. "
        f"Archive: {sum(m['news'] for m in archive)} news in {len(archive)} months."
    )


if __name__ == "__main__":
    main()
