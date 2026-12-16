#!/usr/bin/env python3
"""Persist daily activity counters. Counts reviewed records, not jobs automated."""
import sqlite3,json,hashlib
from pathlib import Path
from datetime import datetime,timezone,date
R=Path(__file__).resolve().parents[1];DB=R/"data"/"aiwt.sqlite"
def main():
    if not DB.exists():raise SystemExit("Database not found.")
    c=sqlite3.connect(DB);c.row_factory=sqlite3.Row
    c.executescript("""
    CREATE TABLE IF NOT EXISTS daily_snapshots(
      snapshot_date TEXT PRIMARY KEY, approved_news_count INTEGER NOT NULL,
      approved_impact_count INTEGER NOT NULL, occupation_topics_count INTEGER NOT NULL,
      sector_topics_count INTEGER NOT NULL, country_mentions_count INTEGER NOT NULL,
      category_breakdown TEXT NOT NULL, created_at TEXT NOT NULL,
      definition_version TEXT NOT NULL
    );
    """)
    day=date.today().isoformat()
    news=c.execute("SELECT COUNT(*) n FROM articles WHERE review_status='approved' AND substr(COALESCE(published_at,collected_at),1,10)=?",(day,)).fetchone()["n"]
    impacts=c.execute("SELECT * FROM impact_candidates WHERE review_status='approved' AND substr(COALESCE(published_at,created_at),1,10)=?",(day,)).fetchall()
    occ=set();sec=set();country=set();cats={}
    for x in impacts:
        for item in json.loads(x["occupations"] or "[]"):occ.add(item.get("id") or item.get("name"))
        for item in json.loads(x["sectors"] or "[]"):sec.add(item.get("id") or item.get("name"))
        for item in json.loads(x["countries"] or "[]"):country.add(item.get("name"))
    for x in c.execute("SELECT category,COUNT(*) n FROM articles WHERE review_status='approved' AND substr(COALESCE(published_at,collected_at),1,10)=? GROUP BY category",(day,)):
        cats[x["category"]]=x["n"]
    now=datetime.now(timezone.utc).isoformat()
    c.execute("""INSERT INTO daily_snapshots VALUES(?,?,?,?,?,?,?,?,?)
      ON CONFLICT(snapshot_date) DO UPDATE SET approved_news_count=excluded.approved_news_count,
      approved_impact_count=excluded.approved_impact_count,occupation_topics_count=excluded.occupation_topics_count,
      sector_topics_count=excluded.sector_topics_count,country_mentions_count=excluded.country_mentions_count,
      category_breakdown=excluded.category_breakdown,created_at=excluded.created_at,definition_version=excluded.definition_version""",
      (day,news,len(impacts),len(occ),len(sec),len(country),json.dumps(cats),now,"v1-reviewed-mentions"))
    c.commit()
    history=[dict(x) for x in c.execute("SELECT * FROM daily_snapshots ORDER BY snapshot_date")]
    for x in history:x["category_breakdown"]=json.loads(x["category_breakdown"])
    (R/"site/data/daily_snapshots.json").write_text(json.dumps({"generated_at":now,"definition":"Counts of editorially approved stories and distinct topic mentions for the date. Not an estimate of the share of work automated.","snapshots":history},ensure_ascii=False,indent=2),encoding="utf-8")
    print(f"Snapshot {day}: {news} approved stories, {len(impacts)} approved impact records, {len(occ)} occupation topics, {len(sec)} sector topics, {len(country)} country mentions.")
    c.close()
if __name__=="__main__":main()
