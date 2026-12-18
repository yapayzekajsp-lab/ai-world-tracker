#!/usr/bin/env python3
"""AI World Tracker impact mapper v4: conservative phrase matching with plural normalization."""
import json, re, sqlite3, hashlib
from pathlib import Path
from datetime import datetime, timezone
ROOT = Path(__file__).resolve().parents[1]
DB = ROOT / "data" / "aiwt.sqlite"
TAXONOMY = ROOT / "data" / "impact_taxonomy.json"
def tokens(value):
    return re.findall(r"[a-z0-9]+", (value or "").lower())
def singular(token):
    if len(token) > 4 and token.endswith("ies"): return token[:-3] + "y"
    if len(token) > 4 and token.endswith(("ches", "shes", "xes", "zes", "sses")): return token[:-2]
    if len(token) > 3 and token.endswith("s") and not token.endswith(("ss", "us", "is")): return token[:-1]
    return token
def phrase_present(text_tokens, phrase):
    wanted = [singular(t) for t in tokens(phrase)]
    normalized = [singular(t) for t in text_tokens]
    n = len(wanted)
    return bool(n) and any(normalized[i:i+n] == wanted for i in range(len(normalized)-n+1))
def hits(text, terms):
    tt = tokens(text)
    return sorted({str(term) for term in terms if phrase_present(tt, str(term))}, key=lambda x: (-len(x), x.lower()))
def map_items(text, entries, is_occupation=False):
    out=[]
    for item in entries:
        matched=hits(text,item.get("keywords",[]))
        if matched:
            row={"id":item.get("id",""),"name":item.get("name",""),"matched_terms":matched,
                 "match_strength":"strong" if any(len(tokens(x))>1 for x in matched) else "single-term"}
            if is_occupation: row["sector"]=item.get("sector","")
            out.append(row)
    return out
def classify(text):
    groups=[("Task automation signal",["automation","automate","automated","fully automated","replace manual"]),
            ("Workforce transformation signal",["workforce transformation","job redesign","reskilling","upskilling","new skills"]),
            ("AI assistance signal",["assistant","copilot","augment","assist","help workers","support professionals","productivity"]),
            ("AI adoption signal",["adopted","deployment","deployed","rolled out","implementation","introduced ai"])]
    for label,terms in groups:
        if hits(text,terms): return label
    return "General AI development"
def evidence(text):
    if hits(text,["randomized controlled trial","controlled trial","field experiment","measured productivity","measured outcomes"]): return "Measured study mentioned — inspect methodology and population"
    if hits(text,["pilot","trial","tested","experiment"]): return "Pilot/experiment mentioned — scale and outcome unverified"
    if hits(text,["study","survey","research","report","measured"]): return "Research/report mentioned — inspect method and population"
    if hits(text,["launched","released","announced","available"]): return "Announcement — not proof of workplace adoption"
    return "General news signal — evidence not established"
def main():
    if not DB.exists(): raise SystemExit("Run scripts/collect_news.py first; database not found.")
    tax=json.loads(TAXONOMY.read_text(encoding="utf-8")); conn=sqlite3.connect(DB); conn.row_factory=sqlite3.Row
    conn.execute("""CREATE TABLE IF NOT EXISTS impact_candidates(id TEXT PRIMARY KEY,article_id TEXT,title TEXT,url TEXT,source TEXT,published_at TEXT,occupations TEXT,sectors TEXT,countries TEXT,impact_type TEXT,evidence_level TEXT,review_status TEXT DEFAULT 'pending',created_at TEXT)""")
    articles=conn.execute("SELECT * FROM articles WHERE review_status='approved'").fetchall(); created=matched_articles=0
    for a in articles:
        body=" ".join(str(a[k] or "") for k in ("title","description") if k in a.keys())
        occupations=map_items(body,tax.get("occupations",[]),True); sectors=map_items(body,tax.get("sectors",[])); countries=[]
        for country in tax.get("countries",[]):
            found=hits(body,[country.get("name","")]+country.get("aliases",[]))
            if found: countries.append({"name":country.get("name",""),"matched_terms":found})
        if not (occupations or sectors or countries): continue
        matched_articles+=1; cid=hashlib.sha256((a["id"]+"|impact-v4").encode()).hexdigest()
        cur=conn.execute("""INSERT OR IGNORE INTO impact_candidates(id,article_id,title,url,source,published_at,occupations,sectors,countries,impact_type,evidence_level,review_status,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)""",
          (cid,a["id"],a["title"],a["url"],a["source_name"],a["published_at"],json.dumps(occupations,ensure_ascii=False),json.dumps(sectors,ensure_ascii=False),json.dumps(countries,ensure_ascii=False),classify(body),evidence(body),"pending",datetime.now(timezone.utc).isoformat()))
        created+=cur.rowcount
    conn.commit(); conn.close()
    print(f"Impact candidates generated: {created} new from {matched_articles} matched articles; {len(articles)} approved articles scanned.")
    print("Plural-aware matching is enabled. Candidates remain pending for human review.")
    print("Mentions do not prove adoption, real-world impact, or job displacement.")
if __name__=="__main__": main()
