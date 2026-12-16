#!/usr/bin/env python3
"""Keyword topic mapper. Matches are review candidates, never proof of real-world impact."""
import json,re,sqlite3,hashlib
from pathlib import Path
from datetime import datetime,timezone
R=Path(__file__).resolve().parents[1];DB=R/"data"/"aiwt.sqlite"
def matches(text,terms):
    return [t for t in terms if re.search(r"(?<!\w)"+re.escape(t.lower())+r"(?!\w)",text.lower())]
def main():
    if not DB.exists():raise SystemExit("Run collector first.")
    tax=json.loads((R/"data/impact_taxonomy.json").read_text(encoding="utf-8"));c=sqlite3.connect(DB);c.row_factory=sqlite3.Row
    c.execute("""CREATE TABLE IF NOT EXISTS impact_candidates(id TEXT PRIMARY KEY,article_id TEXT,title TEXT,url TEXT,source TEXT,published_at TEXT,occupations TEXT,sectors TEXT,countries TEXT,impact_type TEXT,evidence_level TEXT,review_status TEXT DEFAULT 'pending',created_at TEXT)""")
    for a in c.execute("SELECT * FROM articles WHERE review_status='approved'").fetchall():
        body=(a["title"] or "")+" "+(a["description"] or ""); low=body.lower()
        occ=[{"id":x["id"],"name":x["name"],"sector":x["sector"],"matched_terms":matches(body,x["keywords"])} for x in tax["occupations"] if matches(body,x["keywords"])]
        sec=[{"id":x["id"],"name":x["name"],"matched_terms":matches(body,x["keywords"])} for x in tax["sectors"] if matches(body,x["keywords"])]
        countries=[{"name":x["name"],"matched_terms":matches(body,[x["name"]]+x["aliases"])} for x in tax["countries"] if matches(body,[x["name"]]+x["aliases"])]
        if any(w in low for w in ["pilot","trial","tested","experiment"]): evidence="Pilot/experiment mentioned — scale and outcome unverified"
        elif any(w in low for w in ["study","survey","research","report","measured"]):evidence="Research finding — inspect method and population"
        elif any(w in low for w in ["launched","released","announced","deployed","available"]):evidence="Announcement — not proof of workplace adoption"
        else:evidence="General news signal — adoption not established"
        impact_type="Automation/workflow signal" if any(w in low for w in ["automation","automate","workflow","agent"]) else ("Assistance/augmentation signal" if any(w in low for w in ["assist","copilot","augment"]) else "General AI development")
        cid=hashlib.sha256((a["id"]+"|impact-v2").encode()).hexdigest()
        c.execute("INSERT OR IGNORE INTO impact_candidates VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)",(cid,a["id"],a["title"],a["url"],a["source_name"],a["published_at"],json.dumps(occ),json.dumps(sec),json.dumps(countries),impact_type,evidence,"pending",datetime.now(timezone.utc).isoformat()))
    c.commit();c.close();print("Impact candidates generated. Review before publishing.")
if __name__=="__main__":main()
