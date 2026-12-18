
#!/usr/bin/env python3
"""Daily AI tracker counters.
Daily news is counted by publication date.
Approved impact records and topic mentions are cumulative.
These metrics do NOT measure job losses or automation rates.
"""

import sqlite3
import json
from pathlib import Path
from datetime import datetime, timezone, date

R = Path(__file__).resolve().parents[1]
DB = R / "data" / "aiwt.sqlite"


def safe_json(value):
    try:
        return json.loads(value or "[]")
    except (json.JSONDecodeError, TypeError):
        return []


def main():
    if not DB.exists():
        raise SystemExit("Database not found.")

    c = sqlite3.connect(DB)
    c.row_factory = sqlite3.Row

    c.executescript("""
    CREATE TABLE IF NOT EXISTS daily_snapshots(
        snapshot_date TEXT PRIMARY KEY,
        approved_news_count INTEGER NOT NULL,
        approved_impact_count INTEGER NOT NULL,
        occupation_topics_count INTEGER NOT NULL,
        sector_topics_count INTEGER NOT NULL,
        country_mentions_count INTEGER NOT NULL,
        category_breakdown TEXT NOT NULL,
        created_at TEXT NOT NULL,
        definition_version TEXT NOT NULL
    );
    """)

    day = date.today().isoformat()

    # News published today and approved by an editor
    news = c.execute("""
        SELECT COUNT(*) AS n
        FROM articles
        WHERE review_status = 'approved'
        AND substr(COALESCE(published_at, collected_at), 1, 10) = ?
    """, (day,)).fetchone()["n"]

    # ALL approved impact records, regardless of publication date
    impacts = c.execute("""
        SELECT *
        FROM impact_candidates
        WHERE review_status = 'approved'
    """).fetchall()

    occupations = set()
    sectors = set()
    countries = set()

    for item in impacts:
        for x in safe_json(item["occupations"]):
            key = x.get("id") or x.get("name")
            if key:
                occupations.add(key)

        for x in safe_json(item["sectors"]):
            key = x.get("id") or x.get("name")
            if key:
                sectors.add(key)

        for x in safe_json(item["countries"]):
            key = x.get("id") or x.get("name")
            if key:
                countries.add(key)

    # Category breakdown for today's approved news
    categories = {}

    rows = c.execute("""
        SELECT category, COUNT(*) AS n
        FROM articles
        WHERE review_status = 'approved'
        AND substr(COALESCE(published_at, collected_at), 1, 10) = ?
        GROUP BY category
    """, (day,)).fetchall()

    for x in rows:
        categories[x["category"] or "Uncategorized"] = x["n"]

    now = datetime.now(timezone.utc).isoformat()

    c.execute("""
        INSERT INTO daily_snapshots VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(snapshot_date) DO UPDATE SET
            approved_news_count = excluded.approved_news_count,
            approved_impact_count = excluded.approved_impact_count,
            occupation_topics_count = excluded.occupation_topics_count,
            sector_topics_count = excluded.sector_topics_count,
            country_mentions_count = excluded.country_mentions_count,
            category_breakdown = excluded.category_breakdown,
            created_at = excluded.created_at,
            definition_version = excluded.definition_version
    """, (
        day,
        news,
        len(impacts),
        len(occupations),
        len(sectors),
        len(countries),
        json.dumps(categories, ensure_ascii=False),
        now,
        "v2-daily-news-cumulative-approved-impacts"
    ))

    c.commit()

    history = [
        dict(x) for x in c.execute(
            "SELECT * FROM daily_snapshots ORDER BY snapshot_date"
        )
    ]

    for x in history:
        x["category_breakdown"] = safe_json(
            x["category_breakdown"]
        )

    output = {
        "generated_at": now,
        "definition": {
            "approved_news_count": "Approved news published on this date.",
            "approved_impact_count": "All editorially approved impact records as of this snapshot.",
            "occupation_topics_count": "Distinct occupations linked to approved evidence.",
            "sector_topics_count": "Distinct sectors linked to approved evidence.",
            "country_mentions_count": "Distinct countries mentioned in approved evidence.",
            "warning": "These are reviewed evidence counts, not estimates of automation, adoption, or job displacement."
        },
        "snapshots": history
    }

    output_path = R / "site" / "data" / "daily_snapshots.json"
    output_path.parent.mkdir(parents=True, exist_ok=True)

    output_path.write_text(
        json.dumps(output, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

    print(f"Snapshot date: {day}")
    print(f"Approved news published today: {news}")
    print(f"All approved impact records: {len(impacts)}")
    print(f"Occupation topics: {len(occupations)}")
    print(f"Sector topics: {len(sectors)}")
    print(f"Country mentions: {len(countries)}")

    c.close()


if __name__ == "__main__":
    main()
