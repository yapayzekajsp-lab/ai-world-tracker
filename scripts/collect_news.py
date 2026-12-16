#!/usr/bin/env python3
"""Collect publisher RSS/Atom feeds into SQLite. Python standard library only."""
import json,re,sqlite3,hashlib,html,urllib.request
from datetime import datetime,timezone
from email.utils import parsedate_to_datetime
from pathlib import Path
import xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1]; DB=ROOT/"data"/"aiwt.sqlite"
SOURCES=json.loads((ROOT/"data"/"sources.json").read_text(encoding="utf-8"))
def clean(s): return re.sub(r"\s+"," ",html.unescape(re.sub(r"<[^>]+>"," ",s or ""))).strip()
def date(s):
    if not s:return None
    try:
        d=parsedate_to_datetime(s)
        if d.tzinfo is None:d=d.replace(tzinfo=timezone.utc)
        return d.astimezone(timezone.utc).isoformat()
    except Exception:
        try:return datetime.fromisoformat(s.replace("Z","+00:00")).astimezone(timezone.utc).isoformat()
        except Exception:return None
def get(node,tags):
    for tag in tags:
        e=node.find(tag)
        if e is not None and e.text:return e.text.strip()
    return ""
def parse(raw):
    root=ET.fromstring(raw); out=[]
    for n in root.findall(".//item"):
        title=get(n,["title"]); link=get(n,["link"]); desc=get(n,["description","{http://purl.org/rss/1.0/modules/content/}encoded"])
        pub=date(get(n,["pubDate","{http://purl.org/dc/elements/1.1/}date"]))
        if title and link:out.append((title,link,clean(desc),pub))
    ns={"a":"http://www.w3.org/2005/Atom"}
    if not out:
        for n in root.findall(".//a:entry",ns):
            title=get(n,["{http://www.w3.org/2005/Atom}title"]); link=""
            for l in n.findall("a:link",ns):
                if l.attrib.get("rel","alternate")=="alternate":link=l.attrib.get("href","");break
            desc=get(n,["{http://www.w3.org/2005/Atom}summary","{http://www.w3.org/2005/Atom}content"])
            pub=date(get(n,["{http://www.w3.org/2005/Atom}published","{http://www.w3.org/2005/Atom}updated"]))
            if title and link:out.append((title,link,clean(desc),pub))
    return out
def main():
    DB.parent.mkdir(exist_ok=True)
    c=sqlite3.connect(DB)
    c.executescript("""
    CREATE TABLE IF NOT EXISTS articles(id TEXT PRIMARY KEY,source_id TEXT,source_name TEXT,title TEXT,url TEXT,description TEXT,published_at TEXT,collected_at TEXT,category TEXT,review_status TEXT DEFAULT 'pending');
    CREATE TABLE IF NOT EXISTS source_runs(source_id TEXT,run_at TEXT,status TEXT,fetched INTEGER,inserted INTEGER,error TEXT);
    """)
    now=datetime.now(timezone.utc).isoformat(); total=0
    for s in SOURCES:
        try:
            req=urllib.request.Request(s["url"],headers={"User-Agent":"AIWorldTracker/0.5 (+replace-contact-before-deploy)"})
            with urllib.request.urlopen(req,timeout=25) as r: items=parse(r.read())
            ins=0
            for title,url,desc,pub in items:
                aid=hashlib.sha256((s["id"]+"|"+url).encode()).hexdigest()
                cur=c.execute("INSERT OR IGNORE INTO articles VALUES(?,?,?,?,?,?,?,?,?,?)",(aid,s["id"],s["name"],title,url,desc,pub,now,s["category"],"pending"))
                ins+=cur.rowcount
            c.execute("INSERT INTO source_runs VALUES(?,?,?,?,?,?)",(s["id"],now,"ok",len(items),ins,None));c.commit()
            total+=ins;print(f"{s['name']}: {len(items)} fetched, {ins} new")
        except Exception as e:
            c.execute("INSERT INTO source_runs VALUES(?,?,?,?,?,?)",(s["id"],now,"error",0,0,str(e)[:400]));c.commit();print(f"WARNING {s['name']}: {e}")
    print("New articles:",total);c.close()
if __name__=="__main__":main()
