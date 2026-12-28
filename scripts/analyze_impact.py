#!/usr/bin/env python3
"""AI World Tracker impact mapper v5: conservative, case-aware phrase matching."""
import hashlib
import json
import re
import sqlite3
from datetime import datetime, timezone
from pathlib import Path

from text_utils import clean_text

ROOT = Path(__file__).resolve().parents[1]
DB = ROOT / "data" / "aiwt.sqlite"
TAXONOMY = ROOT / "data" / "impact_taxonomy.json"

# Ambiguous context phrases masked before matching generic terms like "factory" or "learning"
GLOBAL_EXCLUDE_MASKS = [
    r"\bmachine\s+learning\b",
    r"\bdeep\s+learning\b",
    r"\breinforcement\s+learning\b",
    r"\btransfer\s+learning\b",
    r"\bcontrastive\s+learning\b",
    r"\bin-?context\s+learning\b",
    r"\bscaling\s+laws?\b",
]


def tokens(value, preserve_case=False):
    text = value or ""
    if not preserve_case:
        text = text.lower()
    return re.findall(r"[A-Za-z0-9]+", text)


def singular(token):
    if len(token) > 4 and token.endswith("ies"):
        return token[:-3] + "y"
    if len(token) > 4 and token.endswith(("ches", "shes", "xes", "zes", "sses")):
        return token[:-2]
    if len(token) > 3 and token.endswith("s") and not token.endswith(("ss", "us", "is")):
        return token[:-1]
    return token


def is_case_sensitive_acronym(term):
    cleaned = re.sub(r"[^A-Za-z]", "", term or "")
    return 2 <= len(cleaned) <= 4 and cleaned.isupper()


def mask_phrases(text, extra_phrases=None):
    masked = text or ""
    for pat in GLOBAL_EXCLUDE_MASKS:
        masked = re.sub(pat, " ", masked, flags=re.IGNORECASE)
    for phrase in (extra_phrases or []):
        if phrase:
            pat = r"\b" + r"\s+".join(re.escape(w) for w in phrase.split()) + r"\b"
            masked = re.sub(pat, " ", masked, flags=re.IGNORECASE)
    return masked


def phrase_present(raw_text, phrase, case_sensitive=False, normalized_tokens=None):
    if case_sensitive:
        # Match exact uppercase acronym (allowing dots like U.S. or U.K.)
        escaped = re.escape(phrase.strip())
        return bool(re.search(rf"(?<![A-Za-z0-9]){escaped}(?![A-Za-z0-9])", raw_text or ""))
    text_tokens = normalized_tokens if normalized_tokens is not None else [singular(t) for t in tokens(raw_text, preserve_case=False)]
    wanted = [singular(t) for t in tokens(phrase, preserve_case=False)]
    n = len(wanted)
    return bool(n) and any(text_tokens[i:i + n] == wanted for i in range(len(text_tokens) - n + 1))


def hits(text, terms, exclude_phrases=None):
    cleaned = mask_phrases(text, exclude_phrases)
    normalized_tokens = [singular(t) for t in tokens(cleaned, preserve_case=False)]
    found = set()
    for term in terms:
        t = str(term).strip()
        if not t:
            continue
        cs = is_case_sensitive_acronym(t)
        if phrase_present(cleaned, t, case_sensitive=cs, normalized_tokens=normalized_tokens):
            found.add(t)
    return sorted(found, key=lambda x: (-len(x), x.lower()))


def map_items(text, entries, is_occupation=False):
    out = []
    for item in entries:
        matched = hits(text, item.get("keywords", []), item.get("exclude_phrases"))
        if matched:
            strong = any(len(tokens(x)) > 1 for x in matched)
            row = {
                "id": item.get("id", ""),
                "name": item.get("name", ""),
                "matched_terms": matched,
                "match_strength": "strong" if strong else "single-term",
            }
            if is_occupation:
                row["sector"] = item.get("sector", "")
            out.append(row)
    return out


def filter_high_confidence(items):
    """Keep strong multi-word matches or single-term matches backed by 2+ distinct terms."""
    out = []
    for item in items:
        terms = item.get("matched_terms") or []
        if item.get("match_strength") == "strong" or len(terms) >= 2:
            out.append(item)
    return out


def revalidate_impact(record, tax):
    """Re-check a stored record against the current taxonomy and confidence rule.

    Only matched terms are stored, not the article body, so a term is dropped when it left the
    taxonomy or when the title only uses it inside an excluded phrase. Returns None when no
    occupation or sector link survives.
    """
    title = record.get("title") or ""
    out = dict(record)
    for group in ("occupations", "sectors"):
        entries = {e["id"]: e for e in tax.get(group, [])}
        kept = []
        for item in record.get(group) or []:
            entry = entries.get(item.get("id"))
            if not entry:
                continue
            keywords = {k.lower() for k in entry.get("keywords", [])}
            stored = [t for t in item.get("matched_terms") or [] if t.lower() in keywords]
            excluded = set(hits(title, stored)) - set(hits(title, stored, entry.get("exclude_phrases")))
            terms = [t for t in stored if t not in excluded]
            if terms:
                strong = any(len(tokens(t)) > 1 for t in terms)
                kept.append({**item, "matched_terms": terms, "match_strength": "strong" if strong else "single-term"})
        out[group] = filter_high_confidence(kept)
    return out if out["occupations"] or out["sectors"] else None


def classify(text):
    groups = [
        ("Task automation signal", ["automation", "automate", "automated", "fully automated", "replace manual"]),
        ("Workforce transformation signal", ["workforce transformation", "job redesign", "reskilling", "upskilling", "new skills"]),
        ("AI assistance signal", ["assistant", "copilot", "augment", "assist", "help workers", "support professionals", "productivity"]),
        ("AI adoption signal", ["adopted", "deployment", "deployed", "rolled out", "implementation", "introduced ai"]),
    ]
    for label, terms in groups:
        if hits(text, terms):
            return label
    return "General AI development"


def evidence(text):
    if hits(text, ["randomized controlled trial", "controlled trial", "field experiment", "measured productivity", "measured outcomes"]):
        return "Measured study mentioned — inspect methodology and population"
    if hits(text, ["pilot", "trial", "tested", "experiment"]):
        return "Pilot/experiment mentioned — scale and outcome unverified"
    if hits(text, ["study", "survey", "research", "report", "measured"]):
        return "Research/report mentioned — inspect method and population"
    if hits(text, ["launched", "released", "announced", "available"]):
        return "Announcement — not proof of workplace adoption"
    return "General news signal — evidence not established"


def analyze_article(title, description, source, tax):
    """Compute conservative impact mapping for a single article."""
    is_arxiv = "arxiv" in (source or "").lower()
    clean_title = clean_text(title, is_arxiv=is_arxiv)
    clean_desc = clean_text(description, is_arxiv=is_arxiv)
    body = f"{clean_title} {clean_desc}".strip()

    occupations = map_items(body, tax.get("occupations", []), is_occupation=True)
    sectors = map_items(body, tax.get("sectors", []))
    countries = []
    for country in tax.get("countries", []):
        found = hits(body, [country.get("name", "")] + country.get("aliases", []))
        if found:
            countries.append({"name": country.get("name", ""), "matched_terms": found})

    return {
        "title": clean_title,
        "occupations": occupations,
        "sectors": sectors,
        "countries": countries,
        "impact_type": classify(body),
        "evidence_level": evidence(body),
    }


def main():
    if not DB.exists():
        raise SystemExit("Run scripts/collect_news.py first; database not found.")
    tax = json.loads(TAXONOMY.read_text(encoding="utf-8"))
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    conn.execute(
        """CREATE TABLE IF NOT EXISTS impact_candidates(
            id TEXT PRIMARY KEY, article_id TEXT, title TEXT, url TEXT, source TEXT,
            published_at TEXT, occupations TEXT, sectors TEXT, countries TEXT,
            impact_type TEXT, evidence_level TEXT, review_status TEXT DEFAULT 'pending',
            created_at TEXT
        )"""
    )
    articles = conn.execute("SELECT * FROM articles WHERE review_status='approved'").fetchall()
    created = matched_articles = 0
    for a in articles:
        res = analyze_article(
            a["title"] if "title" in a.keys() else "",
            a["description"] if "description" in a.keys() else "",
            a["source_name"] if "source_name" in a.keys() else "",
            tax,
        )
        if not (res["occupations"] or res["sectors"] or res["countries"]):
            continue
        matched_articles += 1
        cid = hashlib.sha256((a["id"] + "|impact-v5").encode()).hexdigest()
        cur = conn.execute(
            """INSERT OR IGNORE INTO impact_candidates(
                id, article_id, title, url, source, published_at,
                occupations, sectors, countries, impact_type, evidence_level,
                review_status, created_at
            ) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)""",
            (
                cid,
                a["id"],
                res["title"],
                a["url"],
                a["source_name"],
                a["published_at"],
                json.dumps(res["occupations"], ensure_ascii=False),
                json.dumps(res["sectors"], ensure_ascii=False),
                json.dumps(res["countries"], ensure_ascii=False),
                res["impact_type"],
                res["evidence_level"],
                "pending",
                datetime.now(timezone.utc).isoformat(),
            ),
        )
        created += cur.rowcount
    conn.commit()
    conn.close()
    print(f"Impact candidates generated: {created} new from {matched_articles} matched articles; {len(articles)} approved articles scanned.")
    print("Case-aware acronym matching and exclusion masks are enabled. Candidates remain pending for human review.")


if __name__ == "__main__":
    main()
