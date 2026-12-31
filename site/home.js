(function () {
  "use strict";

  var L = {
    en: {
      title: "Whose job is this? AI and 14 occupations | AI World Tracker",
      skip: "Skip to the game", ai: "AI", me: "YOU", h1: "Whose job is this?",
      intro: "Pick your occupation. Split four of its tasks between AI and yourself, then see how your split compares with ours.",
      loading: "Loading the occupations…", failed: "The occupations could not be loaded. Check your connection and reload the page.",
      pick: "Your occupation", start: "Split my job", of: "{job}, task {n} of {total}",
      give: "Give it to AI", keep: "Keep it", hint: "Drag the card to a side, or use the left and right arrow keys.",
      placed: "{task}: {side}.", split: ["You kept everything.", "You gave AI one task.", "You gave AI two tasks.", "You gave AI three tasks.", "You gave AI everything."],
      agree: "We agree on {n} of {total} tasks. Our labels are editorial judgement, not a measurement of automation.",
      task: "Task", yours: "You", ours: "Us", tagAi: "AI", tagMe: "Human",
      skills: "Skills worth strengthening", proof: "Recent AI news linked to this job", noProof: "No recent story passes our matching rules for this job yet. That does not mean AI has no effect on it.",
      save: "Save my card", share: "Ask a friend: what would they say?", copied: "Link copied", again: "Try another job", profile: "Open the full profile",
      shareText: "{job}: I split this job between AI and a human. How would you split it?",
      vsTitle: "Your friend answered, now it's your turn", vsIntro: "Job: {job}. Should AI or a human do each of these {total} tasks? At the end you see both your answers side by side.",
      vsStart: "Give my answers", vsOther: "Pick another job", friend: "Friend",
      vsAgree: "Your choices match our labels on {n} of {total} tasks. Those labels are editorial judgement, not a measurement of automation.",
      vsAll: "You and your friend agree on every task.", vsSome: "You and your friend agree on {n} of {total} tasks.", vsNone: "You and your friend disagree on every task.",
      chartsMore: "Look at the charts of AI stocks",
      nextTitle: "What's next?", nextText: "Things that could happen by the end of 2027. They are our reading of the news, not facts. What do you think?",
      nextMore: "See the stories behind each trend",
      jobsTitle: "14 occupations, task by task",
      jobsText: "Blue tasks can be sped up or supported by AI. Pink ones depend on human judgement. These are our editorial labels, not measurements. Pick a row to split that job yourself.",
      rowLabel: "Split this job: {job}. {a} of {total} tasks labelled AI.",
      linksTitle: "Read about each occupation",
      daysTitle: "Drag back through the news", daysText: "Each bar is one day of selected AI stories. Headlines stay in their original language.",
      stories: "{date}: {n} stories", story: "{date}: 1 story", none: "{date}: no stories", more: "Read all stories from {month}",
      daysFailed: "The news archive could not be loaded. Open the Daily Brief instead.",
      rule: "A story about a job is not proof that AI has changed it. Every record links to its source, so you can check."
    },
    tr: {
      title: "Bu iş kimin? Yapay zekâ ve 14 meslek | AI World Tracker",
      skip: "Oyuna geç", ai: "AI", me: "SEN", h1: "Bu iş kimin?",
      intro: "Mesleğini seç. Dört görevini yapay zekâ ile kendin arasında paylaştır, sonra bizim etiketlerimizle karşılaştır.",
      loading: "Meslekler yükleniyor…", failed: "Meslekler yüklenemedi. Bağlantını kontrol edip sayfayı yenile.",
      pick: "Mesleğin", start: "İşimi paylaştır", of: "{job}, {n}. görev (toplam {total})",
      give: "AI'ye ver", keep: "Bende kalsın", hint: "Kartı bir yana sürükle ya da sağ ve sol ok tuşlarını kullan.",
      placed: "{task}: {side}.", split: ["Her şeyi kendine ayırdın.", "AI'ye bir görev verdin.", "AI'ye iki görev verdin.", "AI'ye üç görev verdin.", "Her şeyi AI'ye verdin."],
      agree: "{total} görevin {n} tanesinde aynı fikirdeyiz. Bizim etiketlerimiz editoryal değerlendirmedir, otomasyon ölçümü değildir.",
      task: "Görev", yours: "Sen", ours: "Biz", tagAi: "AI", tagMe: "İnsan",
      skills: "Güçlendirmeye değer beceriler", proof: "Bu meslekle ilgili son AI haberleri", noProof: "Bu meslek için eşleşme kurallarımızdan geçen yeni haber henüz yok. Bu, AI'nin etkisi olmadığı anlamına gelmez.",
      save: "Kartımı kaydet", share: "Arkadaşına sor: o ne derdi?", copied: "Bağlantı kopyalandı", again: "Başka meslek dene", profile: "Tüm profili aç",
      shareText: "{job}: Bu işi AI ile insan arasında paylaştırdım. Sen nasıl paylaştırırdın?",
      vsTitle: "Arkadaşın cevapladı, sıra sende", vsIntro: "Meslek: {job}. {total} görevin her birini AI mı yapsın, insan mı? Sonunda ikinizin cevaplarını yan yana göreceksin.",
      vsStart: "Ben de cevaplayayım", vsOther: "Başka meslek seç", friend: "Arkadaşın",
      vsAgree: "Seçimlerin {total} görevin {n} tanesinde bizim etiketlerimizle aynı. Etiketler editoryal değerlendirmedir, otomasyon ölçümü değildir.",
      vsAll: "Arkadaşınla bütün görevlerde aynı seçimi yaptınız.", vsSome: "Arkadaşınla {total} görevin {n} tanesinde aynı seçimi yaptınız.", vsNone: "Arkadaşınla hiçbir görevde aynı seçimi yapmadınız.",
      chartsMore: "AI hisselerinin grafiklerine bak",
      nextTitle: "Sırada ne var?", nextText: "2027'nin sonuna kadar olabilecekler. Bunlar haberlerden çıkardığımız yorumlar, kesin bilgi değil. Sence olur mu?",
      nextMore: "Her trendin arkasındaki haberleri gör",
      jobsTitle: "14 meslek, görev görev",
      jobsText: "Mavi görevleri AI hızlandırabilir veya destekleyebilir. Pembe görevler insan muhakemesine dayanır. Bunlar editoryal etiketlerimizdir, ölçüm değildir. Bir satıra dokun, o işi kendin paylaştır.",
      rowLabel: "Bu işi paylaştır: {job}. {total} görevin {a} tanesi AI etiketli.",
      linksTitle: "Her mesleğin sayfası",
      daysTitle: "Haberlerde geriye git", daysText: "Her çubuk, seçilmiş AI haberlerinin bir günü. Başlıklar özgün dilinde.",
      stories: "{date}: {n} haber", story: "{date}: 1 haber", none: "{date}: haber yok", more: "{month} haberlerinin tamamını oku",
      daysFailed: "Haber arşivi yüklenemedi. Bunun yerine Günlük Brifing'i açabilirsin.",
      rule: "Bir mesleğin haberde geçmesi, AI'nin o işi değiştirdiğini kanıtlamaz. Her kayıt kaynağına bağlıdır, kendin kontrol edebilirsin."
    }
  };
  var U = window.AWTUI, esc = U.esc;
  var $ = function (id) { return document.getElementById(id); };
  var stage = $("stage"), card = $("card");
  var calm = U.prefersReducedMotion();
  var jobs = [], impacts = [], days = [], failed = false, daysFailed = false;
  var state = { phase: "start", job: null, picks: [] };
  var friend = null; // { job, picks } when the page was opened from a challenge link

  function lang() { return window.AWT.getLang(); }
  function s(key, vars) {
    var text = L[lang()][key];
    Object.keys(vars || {}).forEach(function (k) { text = text.split("{" + k + "}").join(vars[k]); });
    return text;
  }
  function view(job) {
    var tr = lang() === "tr" && job.tr;
    return {
      name: tr ? tr.name : job.name,
      tasks: job.tasks.map(function (t, i) {
        var shown = tr ? tr.tasks[i] : t;
        return { name: shown[0], text: shown[1], ai: job.taskImpact[t[0]] !== "human" };
      }),
      skills: (tr ? tr.skills : job.skills).map(function (k) { return k[0]; })
    };
  }
  // Must match the file names scripts/build_pages.py writes.
  function pageUrl(job) {
    if (lang() !== "tr") return "jobs/" + job.id.replace(/_/g, "-") + ".html";
    var plain = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u" };
    return "tr/meslek/" + job.tr.name.toLocaleLowerCase("tr").replace(/[çğıöşü]/g, function (c) { return plain[c]; }).replace(/[^a-z0-9]+/g, "-") + ".html";
  }
  function setShare(value) { stage.style.setProperty("--share", Math.max(18, Math.min(82, value))); }
  function settledShare() {
    if (!state.picks.length) return 50;
    var ai = state.picks.filter(Boolean).length;
    return 50 + (ai - (state.picks.length - ai)) * 8;
  }

  function show(kind, html) {
    card.className = "card " + kind;
    card.style.transform = "";
    card.innerHTML = html;
  }

  // A challenge link carries one digit per task: ?job=lawyer&vs=1011 (1 = AI).
  function readChallenge(params) {
    var job = byId(params.get("job")), vs = params.get("vs") || "";
    if (!job || !/^[01]+$/.test(vs) || vs.length !== job.tasks.length) return null;
    return { job: job, picks: vs.split("").map(function (c) { return c === "1"; }) };
  }

  function renderChallenge() {
    var v = view(friend.job);
    show("start-card", "<h1>" + esc(s("vsTitle")) + "</h1><p>" + esc(s("vsIntro", { job: v.name, total: v.tasks.length })) + "</p>" +
      '<button type="button" class="btn main start" id="go">' + esc(s("vsStart")) + '</button><button type="button" class="btn start" id="other">' + esc(s("vsOther")) + "</button>");
    $("go").addEventListener("click", function () { begin(friend.job); });
    $("other").addEventListener("click", function () { friend = null; render(); $("pick").focus(); });
  }

  function renderStart() {
    if (friend) { renderChallenge(); return; }
    var options = jobs.map(function (j) { return '<option value="' + esc(j.id) + '">' + esc(view(j).name) + "</option>"; }).join("");
    show("start-card", "<h1>" + esc(s("h1")) + "</h1><p>" + esc(s("intro")) + "</p>" + (jobs.length
      ? '<label for="pick">' + esc(s("pick")) + '</label><select id="pick">' + options + '</select><button type="button" class="btn main start" id="go">' + esc(s("start")) + "</button>"
      : "<p>" + esc(s(failed ? "failed" : "loading")) + "</p>"));
    if (!jobs.length) return;
    $("pick").value = (state.job || jobs[0]).id;
    $("pick").addEventListener("change", function () { state.job = byId(this.value); });
    $("go").addEventListener("click", function () { begin(byId($("pick").value)); });
  }

  function byId(id) { return jobs.find(function (j) { return j.id === id; }); }

  function begin(job) {
    if (friend && friend.job !== job) friend = null;
    state = { phase: "task", job: job, picks: [] };
    render();
    card.focus({ preventScroll: true });
    stage.scrollIntoView({ block: "start" });
  }

  function renderTask() {
    var v = view(state.job), n = state.picks.length, t = v.tasks[n];
    show("task", '<p class="of">' + esc(s("of", { job: v.name, n: n + 1, total: v.tasks.length })) + "</p><h2>" + esc(t.name) + "</h2><p>" + esc(t.text) + "</p>" +
      '<div class="choose"><button type="button" class="btn a" data-ai="1">' + esc(s("give")) + '</button><button type="button" class="btn m" data-ai="0">' + esc(s("keep")) + "</button></div>" +
      (n ? "" : '<p class="hint">' + esc(s("hint")) + "</p>"));
    card.querySelectorAll("[data-ai]").forEach(function (b) {
      b.addEventListener("click", function () { decide(b.dataset.ai === "1"); });
    });
  }

  function decide(ai) {
    if (state.phase !== "task") return;
    var v = view(state.job);
    $("live").textContent = s("placed", { task: v.tasks[state.picks.length].name, side: s(ai ? "tagAi" : "tagMe") });
    state.picks.push(ai);
    if (state.picks.length === v.tasks.length) state.phase = "result";
    render();
    card.focus({ preventScroll: true });
    if (!calm && card.animate) card.animate([{ transform: "translateY(26px) scale(.94)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "ease-out" });
    if (state.phase === "result") stage.scrollIntoView({ block: "start" });
  }

  function related(job) {
    return impacts.filter(function (r) {
      return (r.occupations || []).some(function (o) { return o.name === job.name; });
    }).slice(0, 3);
  }

  function tally() {
    var v = view(state.job), a = state.picks.filter(Boolean).length;
    return {
      v: v, a: a, total: v.tasks.length,
      same: v.tasks.filter(function (t, i) { return t.ai === state.picks[i]; }).length
    };
  }

  function renderResult() {
    var r = tally(), stories = related(state.job);
    var tag = function (ai) { return '<span class="tag ' + (ai ? "a" : "m") + '">' + esc(s(ai ? "tagAi" : "tagMe")) + "</span>"; };
    var head = s("split")[r.a], lead = "";
    if (friend) {
      var both = friend.picks.filter(function (p, i) { return p === state.picks[i]; }).length;
      lead = head + " ";
      head = s(both === r.total ? "vsAll" : both ? "vsSome" : "vsNone", { n: both, total: r.total });
    }
    show(friend ? "result vs" : "result", "<h2>" + esc(head) + "</h2><p>" + esc(lead + s(friend ? "vsAgree" : "agree", { n: r.same, total: r.total })) + "</p>" +
      '<ul class="verdicts"><li class="headrow"><span>' + esc(s("task")) + "</span><span>" + esc(s("yours")) + "</span>" + (friend ? "<span>" + esc(s("friend")) + "</span>" : "") + "<span>" + esc(s("ours")) + "</span></li>" +
      r.v.tasks.map(function (t, i) { return "<li><span>" + esc(t.name) + "</span>" + tag(state.picks[i]) + (friend ? tag(friend.picks[i]) : "") + tag(t.ai) + "</li>"; }).join("") + "</ul>" +
      '<div class="acts"><button type="button" class="btn main" id="share">' + esc(s("share")) + '</button><button type="button" class="btn" id="save">' + esc(s("save")) + '</button><button type="button" class="btn" id="again">' + esc(s("again")) + "</button></div>" +
      "<h3>" + esc(s("skills")) + "</h3><p style=\"margin-top:4px\">" + esc(r.v.skills.join(", ")) + ".</p>" +
      "<h3>" + esc(s("proof")) + "</h3>" + (stories.length ? '<ul class="proof">' + stories.map(storyItem).join("") + "</ul>" : '<p style="margin-top:4px">' + esc(s("noProof")) + "</p>") +
      '<p><a href="' + esc(pageUrl(state.job)) + '">' + esc(s("profile")) + "</a></p>");
    $("again").addEventListener("click", function () { friend = null; state = { phase: "start", job: state.job, picks: [] }; render(); $("pick").focus(); });
    $("save").addEventListener("click", saveCard);
    $("share").addEventListener("click", share);
  }

  function storyItem(a) {
    var url = /^https?:/.test(a.url || "") ? a.url : "#";
    return '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(a.title) + "</a><small>" + esc(a.source) + ", " + esc(dateText((a.published_at || "").slice(0, 10))) + "</small></li>";
  }

  function shareUrl() { return "https://yapayzekajsp-lab.github.io/ai-world-tracker/" + (lang() === "tr" ? "tr/" : "") + "?job=" + state.job.id + "&vs=" + state.picks.map(Number).join(""); }

  function share() {
    var text = s("shareText", { job: view(state.job).name });
    if (navigator.share) { navigator.share({ text: text, url: shareUrl() }).catch(function () {}); return; }
    U.copyText(text + " " + shareUrl()).then(function () { $("share").textContent = s("copied"); }).catch(function () {});
  }

  function saveCard() {
    var r = tally(), W = 1080, H = 1350, c = document.createElement("canvas"), g = c.getContext("2d");
    c.width = W; c.height = H;
    var seam = W * Math.max(0.18, Math.min(0.82, settledShare() / 100));
    g.fillStyle = "#ffb0c4"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#1b34f2"; g.fillRect(0, 0, seam, H);
    g.save(); g.beginPath(); g.rect(0, 0, seam, H); g.clip(); fit(s("ai"), 230, 900, "Anybody, Impact, sans-serif", seam - 40); g.fillStyle = "#fff"; g.fillText(s("ai"), 24, H - 40); g.restore();
    g.save(); g.beginPath(); g.rect(seam, 0, W, H); g.clip(); g.fillStyle = "#3d0a1e"; g.textAlign = "right"; fit(s("me"), 230, 900, "Anybody, Impact, sans-serif", W - seam - 40); g.fillText(s("me"), W - 24, H - 40); g.restore();
    g.textAlign = "left"; g.fillStyle = "#fff"; g.fillRect(90, 110, W - 180, 960);
    function fit(text, size, weight, family, width) {
      do { g.font = weight + " " + size + "px " + family; size -= 2; } while (g.measureText(text).width > width && size > 20);
    }
    g.fillStyle = "#3d0a1e";
    fit(r.v.name, 84, 800, "Anybody, sans-serif", 780); g.fillText(r.v.name, 150, 250);
    fit(s("split")[r.a], 48, 600, "Hanken, sans-serif", 780); g.fillText(s("split")[r.a], 150, 330);
    r.v.tasks.forEach(function (t, i) {
      var y = 400 + i * 135, ai = state.picks[i];
      g.fillStyle = ai ? "#1b34f2" : "#ffb0c4"; g.fillRect(150, y, 780, 115);
      g.fillStyle = ai ? "#fff" : "#3d0a1e"; fit(t.name, 42, 700, "Hanken, sans-serif", 560); g.fillText(t.name, 180, y + 72);
      g.font = "700 34px Hanken, sans-serif"; g.textAlign = "right"; g.fillText(s(ai ? "tagAi" : "tagMe"), 900, y + 70); g.textAlign = "left";
    });
    g.fillStyle = "#3d0a1e"; g.font = "600 30px Hanken, sans-serif"; g.fillText("yapayzekajsp-lab.github.io/ai-world-tracker", 150, 1010);
    c.toBlob(function (blob) {
      var file = window.File && new File([blob], "ai-world-tracker.png", { type: "image/png" });
      // Phones save a picture through the share sheet; desktops download it.
      if (file && window.matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file] }).catch(function () {});
      } else U.download("ai-world-tracker.png", blob, "image/png");
    }, "image/png");
  }

  function renderPiles() {
    var tasks = state.job && state.phase !== "start" ? view(state.job).tasks : [];
    [["pileAi", true], ["pileMe", false]].forEach(function (p) {
      $(p[0]).innerHTML = state.phase === "result" ? "" : tasks.filter(function (t, i) { return i < state.picks.length && state.picks[i] === p[1]; })
        .map(function (t) { return "<li>" + esc(t.name) + "</li>"; }).join("");
    });
  }

  function renderRows() {
    $("jobRows").innerHTML = jobs.map(function (j) {
      var v = view(j), a = v.tasks.filter(function (t) { return t.ai; }).length;
      var ordered = v.tasks.filter(function (t) { return t.ai; }).concat(v.tasks.filter(function (t) { return !t.ai; }));
      return '<button type="button" class="row" data-job="' + esc(j.id) + '" aria-label="' + esc(s("rowLabel", { job: v.name, a: a, total: v.tasks.length })) + '"><b>' + esc(v.name) + '</b><span class="segs">' +
        ordered.map(function (t) { return '<i class="' + (t.ai ? "a" : "m") + '">' + esc(t.name) + "</i>"; }).join("") + "</span></button>";
    }).join("");
    $("jobRows").querySelectorAll(".row").forEach(function (b) {
      b.addEventListener("click", function () { begin(byId(b.dataset.job)); });
    });
  }

  function dateText(day) {
    return new Date(day + "T00:00:00Z").toLocaleDateString(lang() === "tr" ? "tr-TR" : "en-US", { day: "numeric", month: "long", timeZone: "UTC" });
  }

  function renderDay() {
    if (daysFailed) $("dayName").textContent = s("daysFailed");
    var d = days[Number($("day").value)];
    if (!d) return;
    $("dayBars").querySelectorAll("i").forEach(function (b, i) { b.classList.toggle("on", days[i] === d); });
    var n = d.items.length, label = s(n > 1 ? "stories" : n ? "story" : "none", { date: dateText(d.day), n: n });
    $("dayName").textContent = label;
    $("day").setAttribute("aria-valuetext", label);
    $("dayList").innerHTML = d.items.slice(0, 8).map(storyItem).join("");
    var month = d.day.slice(0, 7);
    $("dayMore").textContent = s("more", { month: U.monthLabel(month, lang()) });
    $("dayMore").href = "daily-brief.html?month=" + month;
  }

  function buildDays(stories) {
    var by = {}, last = "";
    stories.forEach(function (a) {
      var day = (a.published_at || "").slice(0, 10);
      if (!day) return;
      (by[day] = by[day] || []).push(a);
      if (day > last) last = day;
    });
    if (!last) return;
    for (var i = 20; i >= 0; i--) {
      var day = new Date(Date.parse(last + "T00:00:00Z") - i * 86400000).toISOString().slice(0, 10);
      // News first: preprints outnumber it on weekdays and would fill the visible list.
      var items = (by[day] || []).slice().sort(function (a, b) { return /arxiv/i.test(a.source) - /arxiv/i.test(b.source); });
      days.push({ day: day, items: items });
    }
    var max = Math.max.apply(null, days.map(function (d) { return d.items.length; }));
    $("dayBars").innerHTML = days.map(function (d) { return '<i style="height:' + (d.items.length / max * 100) + '%"></i>'; }).join("");
    $("day").max = days.length - 1;
    $("day").value = days.length - 1;
  }

  function render() {
    document.title = s("title");
    document.querySelectorAll("[data-l]").forEach(function (el) { el.textContent = s(el.dataset.l); });
    if (state.phase === "start") renderStart(); else if (state.phase === "task") renderTask(); else renderResult();
    setShare(settledShare());
    renderPiles();
  }
  function renderLinks() {
    $("jobLinks").innerHTML = jobs.map(function (j) { return '<li><a href="' + esc(pageUrl(j)) + '">' + esc(view(j).name) + "</a></li>"; }).join("");
  }
  function renderAll() { render(); renderRows(); if (jobs.length) renderLinks(); renderDay(); }

  // Dragging: the seam follows the card.
  var drag = null;
  card.addEventListener("pointerdown", function (e) {
    if (state.phase !== "task" || e.button || e.target.closest("button")) return;
    drag = { x: e.clientX, dx: 0 };
    card.setPointerCapture(e.pointerId);
    card.classList.add("held"); stage.classList.add("live");
  });
  card.addEventListener("pointermove", function (e) {
    if (!drag) return;
    drag.dx = e.clientX - drag.x;
    card.style.transform = "translateX(" + drag.dx + "px) rotate(" + drag.dx / 30 + "deg)";
    setShare(settledShare() - drag.dx / stage.clientWidth * 45);
  });
  function drop(e) {
    if (!drag) return;
    var dx = drag.dx;
    drag = null;
    card.classList.remove("held"); stage.classList.remove("live");
    if (e.type === "pointerup" && Math.abs(dx) > 90) decide(dx < 0);
    else { card.style.transform = ""; setShare(settledShare()); }
  }
  card.addEventListener("pointerup", drop);
  card.addEventListener("pointercancel", drop);
  document.addEventListener("keydown", function (e) {
    if (state.phase !== "task" || e.altKey || e.ctrlKey || e.metaKey || !/^Arrow(Left|Right)$/.test(e.key)) return;
    if (e.target !== document.body && !card.contains(e.target)) return;
    e.preventDefault();
    decide(e.key === "ArrowLeft");
  });
  // Before the game starts the seam leans with the mouse, to show that it moves.
  stage.addEventListener("pointermove", function (e) {
    if (state.phase === "start" && e.pointerType === "mouse" && !calm) setShare(35 + e.clientX / stage.clientWidth * 30);
  });
  $("day").addEventListener("input", renderDay);

  window.AWT_RENDER = renderAll;
  U.getJson("data/job-profiles.json").then(function (d) {
    jobs = d.jobs;
    var params = new URLSearchParams(location.search);
    state.job = byId(params.get("job")) || jobs[0];
    friend = readChallenge(params);
  }).catch(function () { failed = true; }).then(renderAll);
  U.getJson("data/approved_impacts.json").then(function (d) {
    impacts = d.impacts || [];
    if (state.phase === "result") render();
  }).catch(function () { impacts = []; });
  U.getJson("data/archive/index.json").then(function (d) {
    return Promise.all(d.months.slice(0, 2).map(function (m) { return U.getJson("data/archive/" + m.month + ".json"); }));
  }).then(function (files) {
    buildDays(files.reduce(function (all, f) { return all.concat(f.articles); }, []));
    renderDay();
  }).catch(function () { daysFailed = true; renderDay(); });
})();
