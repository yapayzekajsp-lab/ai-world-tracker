/* Stock charts of AI companies. TradingView's free widget draws the chart with its own data;
   we cannot read prices from it, so the visitor answers three questions and we sum up the answers. */
(function () {
  "use strict";
  var L = {
    en: {
      failed: "The chart did not load. An ad blocker may be stopping it.", open: "Open this chart on TradingView",
      frame: "{name} daily price chart", by: "{name} chart by TradingView",
      left: "Answer all three and the summary appears here.",
      up: "The price is above both averages, so its recent direction is up.",
      down: "The price is below both averages, so its recent direction is down.",
      recovering: "The price is above its 20-day average but still below its 50-day average. It has picked up lately, while the longer direction is not up yet.",
      weakening: "The price is below its 20-day average but still above its 50-day average. It has weakened lately, while the longer direction has not turned down yet.",
      top: "It is near the upper band, so it is high compared with its last 20 days. That alone does not mean it will fall.",
      middle: "It is around the middle of the bands, so it is not unusually high or low compared with its last 20 days.",
      bottom: "It is near the lower band, so it is low compared with its last 20 days. That alone does not mean it will rise.",
      end: "This describes the chart today. It does not say what happens tomorrow."
    },
    tr: {
      failed: "Grafik açılmadı. Reklam engelleyici durduruyor olabilir.", open: "Bu grafiği TradingView'de aç",
      frame: "{name} günlük fiyat grafiği", by: "{name} grafiği, TradingView",
      left: "Üçünü de cevapla, özet burada çıksın.",
      up: "Fiyat iki ortalamanın da üstünde. Yani son dönemde yönü yukarı.",
      down: "Fiyat iki ortalamanın da altında. Yani son dönemde yönü aşağı.",
      recovering: "Fiyat 20 günlük ortalamanın üstünde ama 50 günlüğün altında. Son günlerde toparlanmış, uzun dönemde yönü henüz yukarı dönmemiş.",
      weakening: "Fiyat 20 günlük ortalamanın altında ama 50 günlüğün üstünde. Son günlerde zayıflamış, uzun dönemde yönü henüz aşağı dönmemiş.",
      top: "Üst banda yakın. Yani son 20 gününe göre yüksek bir yerde. Bu tek başına düşeceği anlamına gelmez.",
      middle: "Bantların ortalarında. Yani son 20 gününe göre ne çok yüksek ne çok düşük.",
      bottom: "Alt banda yakın. Yani son 20 gününe göre düşük bir yerde. Bu tek başına çıkacağı anlamına gelmez.",
      end: "Bu, grafiğin bugünkü hâlini anlatır. Yarın ne olacağını söylemez."
    }
  };
  var lang = document.documentElement.dataset.lang, box = document.getElementById("chart");
  var picks = document.querySelectorAll("[data-symbol]"), answers = {};
  function s(key, name) { return L[lang][key].replace("{name}", name || ""); }

  function link(text, symbol) {
    var a = document.createElement("a");
    a.href = "https://www.tradingview.com/symbols/" + symbol.replace(":", "-") + "/";
    a.target = "_blank"; a.rel = "noopener nofollow"; a.textContent = text;
    return a;
  }

  function show(button) {
    var symbol = button.dataset.symbol, name = button.textContent;
    picks.forEach(function (b) { b.setAttribute("aria-pressed", String(b === button)); });
    var holder = document.createElement("div"), target = document.createElement("div"), credit = document.createElement("p"), script = document.createElement("script");
    holder.className = "tradingview-widget-container";
    target.className = "tradingview-widget-container__widget";
    // TradingView's terms ask for its name to stay visible next to the chart.
    credit.className = "tradingview-widget-copyright";
    credit.append(link(s("by", name), symbol));
    script.async = true;
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    // No "range" here: it silently switches to two-hour candles, and the averages must be daily.
    // No "studies_overrides" either: the indicators disappear with it.
    script.textContent = JSON.stringify({
      width: "100%", height: window.innerWidth < 760 ? 480 : 600, symbol: symbol, interval: "D", timezone: "Etc/UTC",
      theme: "light", style: "1", locale: lang, chartAriaLabel: s("frame", name), allow_symbol_change: false,
      hide_side_toolbar: true, hide_top_toolbar: true, calendar: false,
      studies: [{ id: "MAExp@tv-basicstudies", inputs: { length: 20 } }, { id: "MASimple@tv-basicstudies", inputs: { length: 50 } }, { id: "BB@tv-basicstudies", inputs: { length: 20 } }]
    });
    script.onerror = function () {
      var p = document.createElement("p");
      p.className = "failed"; p.append(s("failed") + " ", link(s("open"), symbol));
      holder.replaceChildren(p);
    };
    holder.append(target, credit, script);
    box.replaceChildren(holder);
    answers = {};
    sum();
  }

  function sum() {
    document.querySelectorAll("[data-q]").forEach(function (b) { b.setAttribute("aria-pressed", String(answers[b.dataset.q] === b.dataset.a)); });
    var out = document.getElementById("reading");
    if (!answers.ema || !answers.sma || !answers.band) { out.textContent = s("left"); return; }
    var trend = answers.ema === answers.sma ? (answers.ema === "above" ? "up" : "down") : (answers.ema === "above" ? "recovering" : "weakening");
    out.textContent = s(trend) + " " + s(answers.band) + " " + s("end");
  }

  document.addEventListener("click", function (e) {
    var pick = e.target.closest("[data-symbol]"), answer = e.target.closest("[data-q]");
    if (pick) show(pick);
    else if (answer) { answers[answer.dataset.q] = answer.dataset.a; sum(); }
  });
  show(picks[0]);
})();
