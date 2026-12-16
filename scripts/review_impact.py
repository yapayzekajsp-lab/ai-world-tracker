#!/usr/bin/env python3
"""Review impact candidates: list | approve ID_PREFIX | reject ID_PREFIX | export"""
import sqlite3,sys,json
from pathlib import Path
from datetime import datetime,timezone
R=Path(__file__).resolve().parents[1];DB=R/"data"/"aiwt.sqlite"
c=sqlite3.connect(DB);c.row_factory=sqlite3.Row
cmd=sys.argv[1] if len(sys.argv)>1 else "list"
if cmd=="list":
 for x in c.execute("SELECT id,title,evidence_level,review_status FROM impact_candidates ORDER BY created_at DESC"):print(x["review_status"],x["id"][:12],x["title"],"|",x["evidence_level"])
elif cmd in ("approve","reject") and len(sys.argv)>2:
 cur=c.execute("UPDATE impact_candidates SET review_status=? WHERE id LIKE ?",("approved" if cmd=="approve" else "rejected",sys.argv[2]+"%"));c.commit();print(cur.rowcount,"updated")
elif cmd=="export":
 out=[]
 for x in c.execute("SELECT * FROM impact_candidates WHERE review_status='approved' ORDER BY COALESCE(published_at,created_at) DESC"):
  d=dict(x)
  for k in ("occupations","sectors","countries"):d[k]=json.loads(d[k] or "[]")
  out.append(d)
 (R/"site/data/approved_impacts.json").write_text(json.dumps({"generated_at":datetime.now(timezone.utc).isoformat(),"note":"Editorially approved topic mappings; keyword matches do not prove real-world impact.","impacts":out},ensure_ascii=False,indent=2),encoding="utf-8");print("Exported",len(out))
else:raise SystemExit(__doc__)
c.close()
