#!/usr/bin/env python3
"""Review collected stories: list | approve ID_PREFIX | reject ID_PREFIX | export"""
import sqlite3,sys,json
from pathlib import Path
from datetime import datetime,timezone
R=Path(__file__).resolve().parents[1];DB=R/"data"/"aiwt.sqlite"
if not DB.exists():raise SystemExit("Run collect_news.py first.")
c=sqlite3.connect(DB);c.row_factory=sqlite3.Row
cmd=sys.argv[1] if len(sys.argv)>1 else "list"
if cmd=="list":
 for x in c.execute("SELECT id,title,source_name,published_at,review_status FROM articles ORDER BY collected_at DESC LIMIT 100"):print(x["review_status"],x["id"][:12],x["source_name"],x["title"])
elif cmd in ("approve","reject") and len(sys.argv)>2:
 cur=c.execute("UPDATE articles SET review_status=? WHERE id LIKE ?",("approved" if cmd=="approve" else "rejected",sys.argv[2]+"%"));c.commit();print(cur.rowcount,"updated")
elif cmd=="export":
 rows=[dict(x) for x in c.execute("SELECT id,source_name AS source,title,url,description,published_at,category FROM articles WHERE review_status='approved' ORDER BY COALESCE(published_at,collected_at) DESC LIMIT 150")]
 (R/"site/data/approved_news.json").write_text(json.dumps({"generated_at":datetime.now(timezone.utc).isoformat(),"articles":rows},ensure_ascii=False,indent=2),encoding="utf-8");print("Exported",len(rows))
else:raise SystemExit(__doc__)
c.close()
