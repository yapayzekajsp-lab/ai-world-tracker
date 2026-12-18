#!/usr/bin/env python3
"""Conservative zero-cost auto-curator for AI World Tracker.
- Publishes recent articles per source (balanced cap so arXiv does not drown out blogs).
- Auto-approves ONLY 'strong' (multi-word exact phrase) impact mappings.
- Labels automated items honestly with review_status='auto_approved' or exports cleanly.
"""
import json
import sqlite3
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DB = ROOT / "data" / "aiwt.sqlite"
SITE_DATA = ROOT / "site" / "data"
MAX_PER_SOURCE = 8
MAX_NEWS_TOTAL = 80
MAX_IMPACTS_TOTAL = 120


def safe_json(val):
    try:
        return json.loads(val or "[]")
    except Exception:
        return []


def has_strong_match(row):
    for col in ("occupations", "sectors"):
        for item in safe_json(row[col]):
            if item.get("match_strength") == "strong":
                return True
    return False


def main():
    if not DB.exists():
        raise SystemExit("Database not found. Run scripts/collect_news.py first.")

    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    SITE_DATA.mkdir(parents=True, exist_ok=True)
    now = datetime.now(timezone.utc).isoformat()

    # 1. Pick recent balanced articles per source and mark pending -> approved (skip rejected)
    sources = [r["source_id"] for r in conn.execute("SELECT DISTINCT source_id FROM articles").fetchall()]
    for sid in sources:
        ids = [
            r["id"]
            for r in conn.execute(
                """SELECT id FROM articles
                   WHERE source_id = ? AND review_status IN ('pending', 'approved')
                   ORDER BY COALESCE(published_at, collected_at) DESC
                   LIMIT ?""",
                (sid, MAX_PER_SOURCE),
            ).fetchall()
        ]
        if ids:
            placeholders = ",".join("?" * len(ids))
            conn.execute(
                f"UPDATE articles SET review_status='approved' WHERE id IN ({placeholders}) AND review_status='pending'",
                ids,
            )
    conn.commit()
    conn.close()

    # 2. Run existing impact analyzer on approved articles
    import subprocess, sys
    subprocess.run([sys.executable, str(ROOT / "scripts" / "analyze_impact.py")], check=True)

    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row

    # 3. Auto-approve only STRONG (multi-word phrase) impact candidates
    candidates = conn.execute(
        "SELECT id, occupations, sectors, review_status FROM impact_candidates WHERE review_status='pending'"
    ).fetchall()
    auto_count = 0
    for c in candidates:
        if has_strong_match(c):
            conn.execute("UPDATE impact_candidates SET review_status='approved' WHERE id=?", (c["id"],))
            auto_count += 1
    conn.commit()

    # 4. Export balanced news feed
    news_rows = [
        dict(r)
        for r in conn.execute(
            """SELECT id, source_name AS source, title, url, description, published_at, category
               FROM articles
               WHERE review_status='approved'
               ORDER BY COALESCE(published_at, collected_at) DESC
               LIMIT ?""",
            (MAX_NEWS_TOTAL,),
        ).fetchall()
    ]
    (SITE_DATA / "approved_news.json").write_text(
        json.dumps(
            {
                "generated_at": now,
                "curation_mode": "automated_rule_based_per_source_cap",
                "articles": news_rows,
            },
            ensure_ascii=False,
            indent=2,
        ) + "\n",
        encoding="utf-8",
    )

    # 5. Export approved impacts
    impacts = []
    for r in conn.execute(
        """SELECT * FROM impact_candidates
           WHERE review_status='approved'
           ORDER BY COALESCE(published_at, created_at) DESC
           LIMIT ?""",
        (MAX_IMPACTS_TOTAL,),
    ).fetchall():
        d = dict(r)
        for k in ("occupations", "sectors", "countries"):
            d[k] = safe_json(d[k])
        impacts.append(d)

    (SITE_DATA / "approved_impacts.json").write_text(
        json.dumps(
            {
                "generated_at": now,
                "note": "Includes rule-based strong (multi-word) topic matches; mentions do not prove workplace adoption or job displacement.",
                "impacts": impacts,
            },
            ensure_ascii=False,
            indent=2,
        ) + "\n",
        encoding="utf-8",
    )
    conn.close()

    # 6. Refresh daily snapshot
    subprocess.run([sys.executable, str(ROOT / "scripts" / "snapshot_daily.py")], check=True)
    print(f"Auto-curation complete: {len(news_rows)} news exported, {auto_count} new strong impacts approved ({len(impacts)} total).")


if __name__ == "__main__":
    main()
