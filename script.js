// ---- Texte der Oberfläche (Mundart, hier anpassbar) ----
const T = {
  entdeckt: (n) => `${n} vo 24 Türli entdeckt`,
  gsperrt: (n) => `Nöd so ungeduldig, es gaht am ${n}. Dezember uf.`,
  leer: "Da chunnt no es Gschänk …",
  tuerli: (n) => `Türli ${n}`,
  datum: (n) => `${n}. Dezember ${CONFIG.jahr}`,
  antwortHier: "Dini Antwort", pruefe: "Prüefe", tipp: "Tipp",
  falsch: "Fascht! Probier s nomal.", noTipp: "Kein Tipp vorhande."
};
const $ = (s, r = document) => r.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nl = (s) => esc(s).replace(/\n/g, "<br>");
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\s.!?]/g, "");

// ---- Datum in Perth (oder ?test=2026-12-15 zum Testen) ----
function heute() {
  const t = new URLSearchParams(location.search).get("test");
  if (t) { const [y, m, d] = t.split("-").map(Number); return { y, m, d, test: true }; }
  const p = {};
  new Intl.DateTimeFormat("en-CA", { timeZone: CONFIG.zeitzone, year: "numeric", month: "numeric", day: "numeric" })
    .formatToParts(new Date()).forEach((x) => { if (x.type !== "literal") p[x.type] = +x.value; });
  return { y: p.year, m: p.month, d: p.day };
}
let H = heute();
const frei = (n) => H.y > CONFIG.jahr || (H.y === CONFIG.jahr && (H.m > 12 || (H.m === 12 && H.d >= n)));

// ---- Gemerkt, welche Türchen geöffnet wurden ----
const KEY = H.test ? "adv-test" : "adv-almira";
let seen = [];
try { seen = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) {}
const WD = KEY + "-winter", AK = KEY + "-aufgabe";
const loadA = () => { try { return JSON.parse(localStorage.getItem(AK) || "{}"); } catch (e) { return {}; } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch (e) {} };

// ---- Bausteine ----
const miss = `onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'missing',textContent:'Foti fehlt: '+this.getAttribute('src')}))"`;
const foto = (b) => `<figure class="polaroid${b.verdeckt ? " verdeckt" : ""}" ${b.verdeckt ? 'data-act="auf" tabindex="0" role="button"' : ""} style="--r:${b.drehung ?? (Math.random() * 4 - 2).toFixed(1)}deg"><img src="${esc(b.src)}" alt="${esc(b.text)}" loading="lazy" ${miss}><figcaption>${esc(b.text)}</figcaption>${b.verdeckt ? '<span class="tipp">Tipp druf</span>' : ""}</figure>`;
const shuffle = (items) => { const a = [...items]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const R = {
  text: (b) => `<p class="txt">${nl(b.text)}</p>`,
  brief: (b) => `<div class="brief">${nl(b.text)}${b.signatur === false ? "" : `<div class="sig">${esc(b.signatur || CONFIG.signatur)}</div>`}</div>`,
  foto,
  galerie: (b) => `<div class="galerie">${(b.fotos || []).map(foto).join("")}</div>`,
  video: (b) => `<video controls playsinline preload="metadata" ${b.poster ? `poster="${esc(b.poster)}"` : ""} src="${esc(b.src)}"></video>`,
  audio: (b) => `<div class="audio"><p>${esc(b.text)}</p><audio controls preload="none" src="${esc(b.src)}"></audio></div>`,
  memo: (b) => `<div class="memo-card"><div class="memo-icon" aria-hidden="true">♡</div><p class="memo-intro">${esc(b.text || "")}</p><button class="memo-button" data-act="memo-play">${esc(b.knopf || "Memo abspiele")}</button><audio class="memo-player" preload="none" src="${esc(b.src)}" controls hidden aria-label="Persönliches Memo"></audio><p class="memo-feedback" aria-live="polite"></p><p class="memo-signoff">${esc(b.abschluss || "")}</p></div>`,
  gutschein: (b) => `<div class="gutschein"><h3>${esc(b.titel)}</h3><p>${nl(b.text)}</p><em>${esc(b.hinweis || "Ichlösbar, sobald mer üs wiedersehnd")}</em>${b.abschluss ? `<p class="gutschein-abschluss">${nl(b.abschluss)}</p>` : ""}</div>`,
  raetsel: (b) => `<div class="box"><p>${nl(b.frage)}</p><input placeholder="${T.antwortHier}" autocomplete="off"><div class="btns"><button data-act="check">${T.pruefe}</button>${b.tipp ? `<button class="alt" data-act="hint">${T.tipp}</button>` : ""}</div><p class="fb"></p></div>`,
  aufgabe: (b) => `<div class="box"><p>${nl(b.text)}</p>${(b.schritte || []).map((s) => `<label class="step"><input type="checkbox"> ${esc(s)}</label>`).join("")}<p class="fb"></p></div>`,
  aufdecken: (b) => `<div class="box"><button data-act="reveal">${esc(b.knopf || "Klick mich")}</button><p class="fb"></p></div>`,
  winterdate: (b) => `<div class="winter-date" data-winter-date>
    <div class="winter-scene" aria-hidden="true"><span class="winter-moon">☾</span><span class="winter-mountain mountain-back"></span><span class="winter-mountain mountain-front"></span><span class="winter-pines">♠\uFE0E　♠\uFE0E　♠\uFE0E　♠\uFE0E　♠\uFE0E</span><span class="winter-cabin">⌂</span><span class="winter-snow snow-a">✦</span><span class="winter-snow snow-b">✧</span><span class="winter-snow snow-c">✦</span></div>
    <p class="winter-date-intro">${esc(b.intro || "")}</p>
    <div class="winter-date-count">WÄHL DIN WINTER-DATE</div>
    <div class="winter-date-grid">${(b.dates || []).map(d => `<button type="button" class="winter-date-card" data-date-choice="${esc(d.id)}"><span class="winter-date-icon">${esc(d.icon)}</span><span class="winter-date-kicker">STATION ${esc(d.nummer)}</span><strong>${esc(d.titel)}</strong><span class="winter-date-name">${esc(d.name)}</span><span class="winter-date-more">Entdecke</span></button>`).join("")}</div>
    <div class="winter-date-detail" hidden aria-live="polite"></div>
    <button type="button" class="winter-date-confirm" data-act="date-confirm" hidden>Das isch mis Date! ❤️</button>
    <div class="winter-date-result" hidden aria-live="polite"><div class="winter-ticket-stamp">✦ DEIN DATE ✦</div><p class="winter-date-final">${esc(b.bestaetigung || "")}</p><p class="winter-date-selected"></p></div>
  </div>`,
  liebesliste: (b) => {
    const punkte = shuffle(b.punkte || []);
    return `<div class="love-list" data-love-list><p class="love-intro">Es git so viel, was ich a dir liebe … ❤️</p><div class="love-progress-track" aria-hidden="true"><span class="love-progress-fill" style="width:${100 / punkte.length}%"></span></div><div class="love-items">${punkte.map((p, i) => `<article class="love-item${i === 0 ? " is-visible" : ""}"${i === 0 ? "" : " hidden"}><h3>${esc(p.titel)}</h3><p>${esc(p.text)}</p></article>`).join("")}</div><button class="love-next" data-act="love-next">Nächsti Sache entdecke</button><p class="love-finish" hidden>Und no viel meh … ❤️</p></div>`;
  },
  quiz: (b) => `<div class="box chat-quiz" data-quiz-step="0"><p class="quiz-intro">${esc(b.intro || "")}</p><div class="quiz-progress">Frage 1 vo ${b.fragen.length}</div><h3 class="quiz-question">${esc(b.fragen[0].frage)}</h3><div class="quiz-answers">${shuffle(b.fragen[0].antworten.map((a, i) => ({ text: a, index: i }))).map(a => `<button class="quiz-answer" data-quiz-answer="${a.index}">${esc(a.text)}</button>`).join("")}</div><p class="fb quiz-feedback" aria-live="polite"></p><button class="quiz-next" data-act="quiz-next" hidden>Witer</button><div class="quiz-complete" hidden></div></div>`,
  rangliste: (b) => `<div class="box rangliste"><p>${nl(b.frage)}</p><div class="ranking-list">${(b.orte || []).map((ort, i) => `<label class="ranking-row"><span class="ranking-ort">${esc(ort)}</span><select aria-label="Platz für ${esc(ort)}" data-ranking><option value="">Platz …</option>${[1,2,3,4].map(n => `<option value="${n}">${n}. Platz</option>`).join("")}</select></label>`).join("")}</div><button data-act="rank-check">Absende</button><p class="fb" aria-live="polite"></p></div>`
};

function renderQuizQuestion(w, b, step) {
  const q = b.fragen[step];
  w.dataset.quizStep = String(step);
  $(".quiz-progress", w).textContent = `Frage ${step + 1} vo ${b.fragen.length}`;
  $(".quiz-question", w).textContent = q.frage;
  $(".quiz-answers", w).innerHTML = shuffle(q.antworten.map((text, index) => ({ text, index }))).map(a => `<button class="quiz-answer" data-quiz-answer="${a.index}">${esc(a.text)}</button>`).join("");
  $(".quiz-feedback", w).textContent = "";
  $(".quiz-feedback", w).className = "fb quiz-feedback";
  $(".quiz-next", w).hidden = true;
}

// ---- Modal ----
let cur = null, curN = 0, lastBtn = null;
function restoreWinterDate(panel, block) {
  try {
    const saved = JSON.parse(localStorage.getItem(WD) || "null");
    if (!saved || !panel) return;
    const date = (block.dates || []).find(x => x.id === saved.id);
    if (!date) return;
    panel.dataset.confirmed = "true";
    panel.querySelectorAll("[data-date-choice]").forEach(x => {
      x.disabled = true;
      x.classList.toggle("selected", x.dataset.dateChoice === date.id);
    });
    $(".winter-date-detail", panel).hidden = true;
    $(".winter-date-confirm", panel).hidden = true;
    const result = $(".winter-date-result", panel);
    result.hidden = false;
    $(".winter-date-selected", result).textContent = `${date.icon} ${date.name}`;
  } catch (e) {}
}
function show(n, btn) {
  cur = TUERCHEN[n] || { titel: T.tuerli(n), inhalt: [{ typ: "text", text: T.leer }] };
  $("#mDatum").textContent = T.datum(n);
  $("#mTitel").textContent = cur.titel || T.tuerli(n);
  $("#mBody").innerHTML = cur.inhalt.map((b, i) => `<section data-b="${i}">${(R[b.typ] || (() => H.test ? `<p class="missing">Unbekannte Baustein: ${esc(b.typ)}</p>` : ""))(b)}</section>`).join("");
  const winterSection = $("#mBody [data-winter-date]");
  if (winterSection) restoreWinterDate(winterSection, cur.inhalt.find(x => x.typ === "winterdate"));
  curN = n; lastBtn = btn;
  const A = loadA()[n] || {};
  document.querySelectorAll("#mBody [data-b]").forEach((w) => {
    const b = cur.inhalt[w.dataset.b]; if (b.typ !== "aufgabe") return;
    const boxes = [...w.querySelectorAll("input")];
    boxes.forEach((c, i) => { c.checked = !!(A[w.dataset.b] || [])[i]; });
    if (boxes.length && boxes.every((c) => c.checked)) { $(".fb", w).textContent = b.fertig || "Gschafft!"; $(".fb", w).className = "fb ok"; }
  });
  $("#overlay").hidden = false;
  document.body.classList.add("lock");
  $("#close").focus();
  $("#overlay").scrollTop = 0;
  if (!seen.includes(n)) { seen.push(n); save(); }
  btn.classList.remove("opening"); update();
}
function close() {
  document.querySelectorAll("#mBody audio,#mBody video").forEach((m) => m.pause());
  $("#overlay").hidden = true; document.body.classList.remove("lock");
  if (lastBtn) lastBtn.focus();
}
$("#close").onclick = close;
$("#overlay").onclick = (e) => { if (e.target.id === "overlay") close(); };
document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

$("#mBody").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-act], [data-quiz-answer], [data-date-choice]"); if (!btn) return;
  const a = btn.dataset.act;
  if (a === "auf") return btn.classList.add("auf");
  const w = btn.closest("[data-b]"), b = cur.inhalt[w.dataset.b], fb = $(".fb", w);
  if (a === "check") {
    const ok = (b.antworten || []).some((x) => norm(x) === norm($("input", w).value));
    fb.textContent = ok ? (b.loesung || "Richtig!") : T.falsch; fb.className = "fb " + (ok ? "ok" : "no");
  } else if (btn.matches("[data-quiz-answer]")) {
    const step = Number(w.dataset.quizStep || 0), q = b.fragen[step];
    const chosen = Number(btn.dataset.quizAnswer);
    if (chosen !== q.richtig) {
      btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake");
      $(".quiz-feedback", w).textContent = b.falsch || "Nöd ganz, probiers nomal.";
      $(".quiz-feedback", w).className = "fb quiz-feedback no";
    } else {
      w.querySelectorAll(".quiz-answer").forEach(x => { x.disabled = true; if (Number(x.dataset.quizAnswer) === q.richtig) x.classList.add("correct"); });
      $(".quiz-feedback", w).textContent = q.feedback || "Richtig!";
      $(".quiz-feedback", w).className = "fb quiz-feedback ok";
      $(".quiz-next", w).hidden = false;
      $(".quiz-next", w).textContent = step === b.fragen.length - 1 ? "Abschliesse" : "Witer";
    }
  } else if (btn.matches("[data-date-choice]")) {
    const panel = btn.closest("[data-winter-date]");
    if (panel.dataset.confirmed === "true") return;
    panel.querySelectorAll("[data-date-choice]").forEach(x => x.classList.toggle("selected", x === btn));
    const date = b.dates.find(x => x.id === btn.dataset.dateChoice);
    const detail = $(".winter-date-detail", panel);
    detail.hidden = false;
    detail.innerHTML = `<div class="winter-detail-icon">${esc(date.icon)}</div><p class="winter-detail-kicker">DIN AUSGWÄHLTS ERLEBNIS</p><h3>${esc(date.titel)}</h3><strong>${esc(date.name)}</strong><p>${esc(date.beschreibung)}</p>`;
    const confirm = $(".winter-date-confirm", panel); confirm.hidden = false; confirm.dataset.choice = date.id;
  } else if (a === "date-confirm") {
    const panel = btn.closest("[data-winter-date]");
    const date = b.dates.find(x => x.id === btn.dataset.choice);
    if (!date || panel.dataset.confirmed === "true") return;
    panel.dataset.confirmed = "true";
    panel.querySelectorAll("[data-date-choice]").forEach(x => { x.disabled = true; x.classList.toggle("selected", x.dataset.dateChoice === date.id); });
    $(".winter-date-detail", panel).hidden = true;
    btn.hidden = true;
    const result = $(".winter-date-result", panel); result.hidden = false;
    $(".winter-date-selected", result).textContent = `${date.icon} ${date.name}`;
    try { localStorage.setItem(WD, JSON.stringify({ id: date.id, name: date.name })); } catch (e) {}
  } else if (a === "love-next") {
    const list = btn.closest("[data-love-list]");
    const items = [...list.querySelectorAll(".love-item")];
    const next = items.findIndex((item) => item.hidden);
    if (next >= 0) {
      items[next].hidden = false;
      items[next].classList.add("is-visible");
      $(".love-progress-fill", list).style.width = `${(next + 1) / items.length * 100}%`;
      if (next === items.length - 1) {
        btn.hidden = true;
        $(".love-finish", list).hidden = false;
      }
    }
  } else if (a === "memo-play") {
    const audio = $("audio", w);
    audio.hidden = false;
    btn.hidden = true;
    const playback = audio.play();
    if (playback && typeof playback.catch === "function") {
      playback.catch(() => { $(".memo-feedback", w).textContent = "Tippe uf Play, falls s Memo nöd automatisch startet."; });
    }
  } else if (a === "quiz-next") {
    const step = Number(w.dataset.quizStep || 0) + 1;
    if (step >= b.fragen.length) {
      $(".quiz-feedback", w).hidden = true;
      $(".quiz-next", w).hidden = true;
      $(".quiz-complete", w).hidden = false;
      $(".quiz-complete", w).textContent = b.fertig || "Alles richtig! ♥";
      $(".quiz-complete", w).className = "quiz-complete fb ok big";
    } else {
      renderQuizQuestion(w, b, step);
    }
  } else if (a === "rank-check") {
    const rows = [...w.querySelectorAll("[data-ranking]")];
    const values = rows.map((x) => x.value);
    if (values.some((x) => !x) || new Set(values).size !== rows.length) {
      fb.textContent = "Verteil alli vier Plätz je genau einisch."; fb.className = "fb no"; return;
    }
    const sorted = rows.map((x, i) => ({ ort: b.orte[i], platz: Number(x.value) })).sort((x, y) => x.platz - y.platz).map((x) => x.ort);
    const ok = sorted.every((ort, i) => ort === b.reihenfolge[i]);
    fb.textContent = ok ? b.loesung : T.falsch;
    fb.className = "fb " + (ok ? "ok big" : "no");
    if (ok) { rows.forEach((x) => x.disabled = true); btn.disabled = true; }
  } else if (a === "hint") { fb.textContent = b.tipp || T.noTipp; fb.className = "fb"; }
  else if (a === "reveal") { fb.textContent = b.text; fb.className = "fb ok big"; btn.hidden = true; }
});
$("#mBody").addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches('[data-act="auf"]')) { e.preventDefault(); e.target.classList.add("auf"); }
});
$("#mBody").addEventListener("change", (e) => {
  const w = e.target.closest("[data-b]"), b = cur.inhalt[w.dataset.b];
  if (b.typ !== "aufgabe") return;
  const st = loadA(); st[curN] = st[curN] || {};
  st[curN][w.dataset.b] = [...w.querySelectorAll("input")].map((i) => i.checked);
  try { localStorage.setItem(AK, JSON.stringify(st)); } catch (err) {}
  const all = [...w.querySelectorAll("input")].every((i) => i.checked);
  $(".fb", w).textContent = all ? (b.fertig || "Gschafft!") : ""; $(".fb", w).className = "fb ok";
});

// ---- Startseite ----
let toastT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2600); }

function update() {
  H = heute();
  document.querySelectorAll(".door").forEach((b) => {
    const n = +b.dataset.n;
    b.classList.toggle("locked", !frei(n));
    b.classList.toggle("ready", frei(n) && !seen.includes(n));
    b.classList.toggle("seen", seen.includes(n));
    b.classList.toggle("today", H.y === CONFIG.jahr && H.m === 12 && H.d === n);
    b.setAttribute("aria-label", T.tuerli(n) + (frei(n) ? "" : ", gsperrt"));
  });
}

function init() {
  document.title = CONFIG.titel;
  if (H.test) document.body.appendChild(el("div", "testbanner", `Testmodus · ${H.d}.${H.m}.${H.y}`));
  $("#titel").textContent = CONFIG.titel;
  $("#untertitel").textContent = CONFIG.untertitel;
  $("#gruss").innerHTML = nl(CONFIG.gruss).replace(/♥/g, '<span class="heart">♥</span>');
  $("#signatur").textContent = CONFIG.signatur;
  const h = $("#heldFoto");
  if (CONFIG.heldFoto) { h.src = CONFIG.heldFoto; h.onerror = () => h.remove(); } else h.remove();
  const grid = $("#grid");
  for (let n = 1; n <= 24; n++) {
    const b = el("button", "door" + (n === 24 ? " finale" : ""), `<span class="face"><span class="num">${n}</span></span>`);
    b.dataset.n = n;
    b.setAttribute("aria-label", T.tuerli(n));
    b.onclick = () => {
      if (!frei(n)) { b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 500); return toast(T.gsperrt(n)); }
      if (seen.includes(n)) return show(n, b);
      b.classList.add("opening"); setTimeout(() => show(n, b), 550);
    };
    grid.appendChild(b);
  }
  update();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < 14; i++) {
      const s = el("i", "snow"); s.style.cssText = `left:${Math.random() * 100}%;--s:${14 + Math.random() * 18}px;animation-duration:${10 + Math.random() * 14}s;animation-delay:-${Math.random() * 20}s`;
      document.body.appendChild(s);
    }
  }
}
init();
document.addEventListener("visibilitychange", () => { if (!document.hidden) update(); });
setInterval(update, 60000);
