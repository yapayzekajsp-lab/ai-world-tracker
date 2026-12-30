/* "What's next?": guesses on the trends, on the home page and the trends page.
   Answers stay on the visitor's device; a link carries them to a friend. */
(function () {
  "use strict";

  var L = {
    en: {
      yes: "It will", no: "It won't", ask: "Will it happen by the end of 2027?",
      strong: "Strong signal", growing: "Growing signal", early: "Early signal",
      why: "Why we think so", friendYes: "Your friend says: it will", friendNo: "Your friend says: it won't",
      count: "You answered {n} of {total}.", share: "Send my guesses to a friend", copied: "Link copied",
      shareText: "These are my guesses about AI by the end of 2027. What do you think?",
      friendTitle: "Your friend made their guesses, now it's your turn",
      friendText: "Answer below. After each answer you see what your friend said.",
      same: "You and your friend agree on {n} of {total}."
    },
    tr: {
      yes: "Olur", no: "Olmaz", ask: "2027'nin sonuna kadar olur mu?",
      strong: "Güçlü sinyal", growing: "Gelişen sinyal", early: "Erken sinyal",
      why: "Neden böyle düşünüyoruz?", friendYes: "Arkadaşın: olur", friendNo: "Arkadaşın: olmaz",
      count: "{total} tahminin {n} tanesini cevapladın.", share: "Tahminlerimi arkadaşıma gönder", copied: "Bağlantı kopyalandı",
      shareText: "2027'nin sonuna kadar AI'de neler olacağını tahmin ettim. Sence?",
      friendTitle: "Arkadaşın tahmin etti, sıra sende",
      friendText: "Aşağıdan cevapla. Her cevabından sonra arkadaşının ne dediğini göreceksin.",
      same: "Arkadaşınla {total} tahminin {n} tanesinde aynı fikirdesiniz."
    }
  };
  var KEY = "awt_guesses";
  var U = window.AWTUI, esc = U.esc;
  var home = document.getElementById("nextRows");
  var trends = [], votes = {};
  try { votes = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { votes = {}; }

  function lang() { return window.AWT.getLang(); }
  function s(key, vars) {
    var text = L[lang()][key];
    Object.keys(vars || {}).forEach(function (k) { text = text.split("{" + k + "}").join(vars[k]); });
    return text;
  }
  function page() { return lang() === "tr" ? "tr/trendler.html" : "trends.html"; }

  // A friend's link names each trend: ?f=agents.1,rules.0 (1 = it will happen).
  function readFriend() {
    var found = {};
    (new URLSearchParams(location.search).get("f") || "").split(",").forEach(function (part) {
      var m = /^([a-z]+)\.([01])$/.exec(part);
      if (m && document.querySelector('[data-trend="' + m[1] + '"]')) found[m[1]] = m[2];
    });
    return found;
  }

  function answered(map) {
    return [].map.call(document.querySelectorAll("[data-trend]"), function (el) { return el.dataset.trend; })
      .filter(function (id) { return map[id] === "1" || map[id] === "0"; });
  }

  function paint() {
    var friend = readFriend(), theirs = Object.keys(friend), mine = answered(votes);
    document.querySelectorAll("[data-trend]").forEach(function (el) {
      var id = el.dataset.trend, vote = mine.indexOf(id) < 0 ? "" : votes[id];
      el.dataset.vote = vote;
      el.querySelectorAll("[data-guess]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.guess === vote));
      });
      var note = el.querySelector(".friend");
      if (note) note.textContent = vote && friend[id] ? s(friend[id] === "1" ? "friendYes" : "friendNo") : "";
    });
    var intro = document.getElementById("friendIntro");
    if (intro && theirs.length) {
      intro.hidden = false;
      intro.innerHTML = "<h2>" + esc(s("friendTitle")) + "</h2><p>" + esc(s("friendText")) + "</p>";
    }
    var both = theirs.filter(function (id) { return mine.indexOf(id) >= 0; });
    var same = both.filter(function (id) { return friend[id] === votes[id]; }).length;
    var status = document.getElementById("guessStatus"), button = document.getElementById("guessShare");
    if (status) status.textContent = !mine.length ? "" :
      both.length ? s("same", { n: same, total: both.length }) : s("count", { n: mine.length, total: document.querySelectorAll("[data-trend]").length });
    if (button) { button.hidden = !mine.length; button.textContent = s("share"); }
  }

  function buttons() {
    return '<div class="guess" role="group" aria-label="' + esc(s("ask")) + '"><button type="button" class="btn" data-guess="1">' + esc(s("yes")) +
      '</button><button type="button" class="btn" data-guess="0">' + esc(s("no")) + "</button></div>";
  }

  function renderHome() {
    if (home && trends.length) home.innerHTML = trends.map(function (t) {
      return '<li data-trend="' + esc(t.id) + '"><div><h3>' + esc(t[lang()].title) + '</h3><p><span class="signal ' + esc(t.level) + '">' + esc(s(t.level)) +
        '</span> <a href="' + page() + "#" + esc(t.id) + '">' + esc(s("why")) + "</a></p></div>" + buttons() + "</li>";
    }).join("");
    paint();
  }

  function share() {
    var url = "https://yapayzekajsp-lab.github.io/ai-world-tracker/" + page() + "?f=" + answered(votes).map(function (id) { return id + "." + votes[id]; }).join(",");
    if (navigator.share) { navigator.share({ text: s("shareText"), url: url }).catch(function () {}); return; }
    U.copyText(s("shareText") + " " + url).then(function () { document.getElementById("guessShare").textContent = s("copied"); }).catch(function () {});
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-guess]");
    if (b) {
      var id = b.closest("[data-trend]").dataset.trend;
      if (votes[id] === b.dataset.guess) delete votes[id]; else votes[id] = b.dataset.guess;
      try { localStorage.setItem(KEY, JSON.stringify(votes)); } catch (err) { /* the guess still shows until the page closes */ }
      paint();
    } else if (e.target.closest("#guessShare")) share();
  });

  var before = window.AWT_RENDER;
  window.AWT_RENDER = function () { if (before) before(); renderHome(); };
  if (home) {
    // Written by scripts/build_pages.py. Without it the section still links to the full page.
    U.getJson("data/trend-signals.json").then(function (d) { trends = d.trends; renderHome(); }).catch(function () {});
  } else paint();
})();
