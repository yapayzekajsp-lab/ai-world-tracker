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
- `http://localhost:8000/site/index.html` — interactive home page: split an occupation's tasks between AI and yourself
- `http://localhost:8000/site/trends.html` and `/site/tr/trendler.html` — "What's next?": possible trends with the headlines behind them. The sentences live in `site/data/trends.json`; counts and signal levels are recalculated at every deploy.
- `http://localhost:8000/site/charts.html` and `/site/tr/grafikler.html` — daily charts of AI companies in TradingView's free widget (EMA 20, SMA 50, Bollinger bands). TradingView supplies the prices; the site cannot read them, so the plain-language summary comes from the visitor's own answers.
- `http://localhost:8000/site/tr/` and `/site/jobs/` — Turkish home page and occupation pages; run `python scripts/build_pages.py` first (the deploy workflow does this itself)
- `http://localhost:8000/site/dashboard.html` — daily counter and history
- `http://localhost:8000/site/daily-brief.html` — approved news
- `http://localhost:8000/site/impact-explorer.html` — approved impact mappings

## Tests
```bash
python -m unittest discover tests
```

## What the daily counter means
- Stories per day: curated articles published on that UTC date. Finished days are recounted on each run; the running day is marked `news_complete: false`, and the dashboard headline shows the last finished day.
- General technology feeds flagged `ai_filter` in `data/sources.json` only contribute stories that explicitly mention AI. Finance feeds use `"ai_filter": "title"`: the headline itself must mention AI.
- `site/data/archive/YYYY-MM.json` keeps every curated story and impact record by publication month, with `index.json` listing the months. The live lists are capped; the archive is not. Daily Brief and Manager Brief read it through their month selector.
- Stored impact records are re-checked against the current taxonomy on every run, so retired keywords do not linger.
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
