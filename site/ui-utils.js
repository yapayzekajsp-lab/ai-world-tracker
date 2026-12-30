(function () {
  "use strict";

  function esc(value) {
    var map = {
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
      "\u2018": "&#39;", "\u2019": "&#39;", "\u201C": "&quot;", "\u201D": "&quot;"
    };
    return String(value == null ? "" : value).replace(/[&<>"'‘’“”]/g, function (ch) {
      return map[ch] == null ? ch : map[ch];
    });
  }

  var MONOGRAMS = {
    "OpenAI News": "OA",
    "Anthropic News": "AN",
    "Google AI Blog": "GA",
    "Google DeepMind": "GD",
    "Microsoft Research": "MS",
    "NVIDIA Blog": "NV",
    "Hugging Face Blog": "HF",
    "arXiv cs.AI": "AX",
    "arXiv cs.LG": "AX",
    "MIT Technology Review AI": "MT",
    "TechCrunch AI": "TC",
    "Ars Technica": "AT",
    "WSJ Technology": "WJ",
    "WSJ Markets": "WJ"
  };

  function sourceMonogram(source) {
    var name = String(source || "").trim();
    if (MONOGRAMS[name]) return MONOGRAMS[name];
    var words = name.split(/\s+/).filter(Boolean);
    if (!words.length) return "–";
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function formatDate(value) {
    var text = String(value || "");
    if (!text) return "Date n/a";
    return text.slice(0, 10);
  }

  function classifyCard(item) {
    var source = String((item && item.source) || "").toLowerCase();
    var text = String(
      ((item && item.title) || "") + " " + ((item && item.description) || "")
    ).toLowerCase();

    if (source.indexOf("arxiv") !== -1) return "research";

    var researchTerms = [
      "study", "studies", "research", "paper", "papers", "experiment", "trial",
      "survey", "dataset", "benchmark", "methodology", "scientists", "scientific"
    ];
    if (researchTerms.some(function (term) { return text.indexOf(term) !== -1; })) return "research";

    var productTerms = [
      "launch", "launched", "introducing", "introduces", "announced", "announces",
      "release", "released", "available", "unveil", "unveils", "debut", "now available"
    ];
    if (productTerms.some(function (term) { return text.indexOf(term) !== -1; })) return "product";

    return "signal";
  }

  function getJson(path) {
    return fetch(path, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error(path);
      return r.json();
    });
  }

  function monthLabel(month, lang) {
    return new Date(month + "-01T00:00:00Z").toLocaleDateString(lang === "tr" ? "tr-TR" : "en-US", { month: "long", year: "numeric", timeZone: "UTC" });
  }

  function monthOptions(months, lang) {
    return months.map(function (m) {
      return '<option value="' + esc(m.month) + '">' + esc(monthLabel(m.month, lang)) + " (" + m.news + ")</option>";
    }).join("");
  }

  function typeKey(item) {
    var kind = classifyCard(item);
    if (kind === "research") return "brief.typeResearch";
    if (kind === "product") return "brief.typeProduct";
    return "brief.typeSignal";
  }

  function csvEscape(value) {
    var text = value == null ? "" : String(value);
    if (/[",\r\n]/.test(text)) return '"' + text.replace(/"/g, '""') + '"';
    return text;
  }

  function rowsToCsv(rows) {
    if (!rows.length) return "";
    var headers = Object.keys(rows[0]);
    var lines = [headers.map(csvEscape).join(",")];
    rows.forEach(function (row) {
      lines.push(headers.map(function (key) { return csvEscape(row[key]); }).join(","));
    });
    return lines.join("\r\n");
  }

  function download(filename, content, mime) {
    var blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(area);
    if (!ok) throw new Error("Copy failed");
    return true;
  }

  function shareUrls(url, text) {
    return {
      x: "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(url),
      linkedin: "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url)
    };
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function animateCount(element, target, duration) {
    if (!element) return;
    var finalValue = Number(target) || 0;
    if (prefersReducedMotion()) {
      element.textContent = String(finalValue);
      return;
    }
    var start = null;
    var step = function (timestamp) {
      if (start == null) start = timestamp;
      var progress = Math.min(1, (timestamp - start) / (duration || 600));
      var eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = String(Math.round(finalValue * eased));
      if (progress < 1) requestAnimationFrame(step);
      else element.textContent = String(finalValue);
    };
    requestAnimationFrame(step);
  }

  window.AWTUI = {
    esc: esc,
    sourceMonogram: sourceMonogram,
    formatDate: formatDate,
    classifyCard: classifyCard,
    typeKey: typeKey,
    getJson: getJson,
    monthLabel: monthLabel,
    monthOptions: monthOptions,
    rowsToCsv: rowsToCsv,
    csvEscape: csvEscape,
    download: download,
    copyText: copyText,
    shareUrls: shareUrls,
    prefersReducedMotion: prefersReducedMotion,
    animateCount: animateCount
  };
})();