#!/usr/bin/env python3
"""Collect publisher RSS/Atom feeds into SQLite. Python standard library only."""
import gzip
import hashlib
import json
import sqlite3
import time
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

from text_utils import clean_text

ROOT = Path(__file__).resolve().parents[1]
DB = ROOT / "data" / "aiwt.sqlite"
SOURCES = json.loads((ROOT / "data" / "sources.json").read_text(encoding="utf-8"))


def clean(s, is_arxiv=False):
    return clean_text(s, is_arxiv=is_arxiv)


def date(s):
    if not s:
        return None
    try:
        d = parsedate_to_datetime(s)
        if d.tzinfo is None:
            d = d.replace(tzinfo=timezone.utc)
        return d.astimezone(timezone.utc).isoformat()
    except Exception:
        try:
            return datetime.fromisoformat(s.replace("Z", "+00:00")).astimezone(timezone.utc).isoformat()
        except Exception:
            return None


def get(node, tags):
    for tag in tags:
        e = node.find(tag)
        if e is not None and e.text:
            return e.text.strip()
    return ""


def unpack(raw):
    """Some servers send gzip without being asked, which the XML parser cannot read."""
    return gzip.decompress(raw) if raw[:2] == b"\x1f\x8b" else raw


def read_feed(source, tries=3, wait=5):
    """Fetch and parse one feed, trying again when it fails or is not a feed."""
    is_arxiv = "arxiv" in source["id"].lower() or "arxiv" in source["name"].lower()
    for attempt in range(1, tries + 1):
        raw = b""
        try:
            req = urllib.request.Request(
                source["url"],
                headers={"User-Agent": "AIWorldTracker/0.6 (+https://github.com/yapayzekajsp-lab/ai-world-tracker)"},
            )
            with urllib.request.urlopen(req, timeout=25) as r:
                raw = r.read()
            return parse(unpack(raw), is_arxiv=is_arxiv)
        except Exception as e:
            # The first bytes show whether the server sent an error page or packed data.
            print(f"Attempt {attempt} of {tries} for {source['name']} failed: {e}; starts with {raw[:40]!r}")
            if attempt == tries:
                raise
            time.sleep(wait)


def parse(raw, is_arxiv=False):
    root = ET.fromstring(raw)
    out = []
    for n in root.findall(".//item"):
        title = clean(get(n, ["title"]), is_arxiv=is_arxiv)
        link = get(n, ["link"])
        desc = clean(
            get(n, ["description", "{http://purl.org/rss/1.0/modules/content/}encoded"]),
            is_arxiv=is_arxiv,
        )
        pub = date(get(n, ["pubDate", "{http://purl.org/dc/elements/1.1/}date"]))
        if title and link:
            out.append((title, link, desc, pub))
    ns = {"a": "http://www.w3.org/2005/Atom"}
    if not out:
        for n in root.findall(".//a:entry", ns):
            title = clean(get(n, ["{http://www.w3.org/2005/Atom}title"]), is_arxiv=is_arxiv)
            link = ""
            for l in n.findall("a:link", ns):
                if l.attrib.get("rel", "alternate") == "alternate":
                    link = l.attrib.get("href", "")
                    break
            desc = clean(
                get(n, ["{http://www.w3.org/2005/Atom}summary", "{http://www.w3.org/2005/Atom}content"]),
                is_arxiv=is_arxiv,
            )
            pub = date(get(n, ["{http://www.w3.org/2005/Atom}published", "{http://www.w3.org/2005/Atom}updated"]))
            if title and link:
                out.append((title, link, desc, pub))
    return out


def main():
    DB.parent.mkdir(exist_ok=True)
    c = sqlite3.connect(DB)
    c.executescript(
        """
    CREATE TABLE IF NOT EXISTS articles(id TEXT PRIMARY KEY,source_id TEXT,source_name TEXT,title TEXT,url TEXT,description TEXT,published_at TEXT,collected_at TEXT,category TEXT,review_status TEXT DEFAULT 'pending');
    CREATE TABLE IF NOT EXISTS source_runs(source_id TEXT,run_at TEXT,status TEXT,fetched INTEGER,inserted INTEGER,error TEXT);
    """
    )
    now = datetime.now(timezone.utc).isoformat()
    total = 0
    for s in SOURCES:
        try:
            items = read_feed(s)
            ins = 0
            for title, url, desc, pub in items:
                aid = hashlib.sha256((s["id"] + "|" + url).encode()).hexdigest()
                cur = c.execute(
                    "INSERT OR IGNORE INTO articles VALUES(?,?,?,?,?,?,?,?,?,?)",
                    (aid, s["id"], s["name"], title, url, desc, pub, now, s["category"], "pending"),
                )
                ins += cur.rowcount
            c.execute("INSERT INTO source_runs VALUES(?,?,?,?,?,?)", (s["id"], now, "ok", len(items), ins, None))
            c.commit()
            total += ins
            print(f"{s['name']}: {len(items)} fetched, {ins} new")
        except Exception as e:
            c.execute("INSERT INTO source_runs VALUES(?,?,?,?,?,?)", (s["id"], now, "error", 0, 0, str(e)[:400]))
            c.commit()
            print(f"WARNING {s['name']}: {e}")
    print("New articles:", total)
    c.close()


if __name__ == "__main__":
    main()
