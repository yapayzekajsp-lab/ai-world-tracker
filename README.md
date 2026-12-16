# AI WORLD TRACKER v0.5 — Daily Counter & History

A unified starter package combining RSS collection, editorial review, explainable impact-topic mapping and persistent daily snapshots.

## Run
Python 3.10+; no third-party dependencies.

```bash
python scripts/collect_news.py
python scripts/review_news.py list
python scripts/review_news.py approve ARTICLE_ID_PREFIX
python scripts/review_news.py export
python scripts/analyze_impact.py
python scripts/review_impact.py list
python scripts/review_impact.py approve IMPACT_ID_PREFIX
python scripts/review_impact.py export
python scripts/snapshot_daily.py
python -m http.server 8000
```

Open:
- `http://localhost:8000/site/index.html` — daily counter and history
- `http://localhost:8000/site/daily-brief.html` — approved news
- `http://localhost:8000/site/impact-explorer.html` — approved impact mappings

## What the daily counter means
- Approved stories today: number of editorially approved articles with a publication/collection date on the snapshot date.
- Approved impact records: number of reviewed mappings associated with that date.
- Occupation/sector/country topics: distinct entities mentioned in those approved mappings.
- These are editorial activity/topic counters, NOT the share of work automated, job displacement, or national AI adoption.

## Workflow
The GitHub Actions workflow collects sources daily and snapshots only records already approved by an editor. It never auto-approves or automatically publishes raw feed content. Schedule target is 08:30 Türkiye time; GitHub may delay scheduled workflows.

## Notes
- Keyword mappings are explainable candidate matches, not semantic or causal analysis.
- Country mention != national AI adoption. Job mention != verified occupational transformation.
- Real automation rates require representative task-level measurement and a defined denominator.
- Before deployment: review RSS terms, replace placeholder User-Agent contact, add privacy/contact/legal pages, configure hosting, and protect repository write access.
- RSS endpoints may change or fail; source_runs records errors.
