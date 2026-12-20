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
const AK = KEY + "-aufgabe";
const loadA = () => { try { return JSON.parse(localStorage.getItem(AK) || "{}"); } catch (e) { return {}; } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch (e) {} };

// ---- Bausteine ----
const miss = `onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'missing',textContent:'Foti fehlt: '+this.getAttribute('src')}))"`;
const foto = (b) => `<figure class="polaroid${b.verdeckt ? " verdeckt" : ""}" ${b.verdeckt ? 'data-act="auf" tabindex="0" role="button"' : ""} style="--r:${b.drehung ?? (Math.random() * 4 - 2).toFixed(1)}deg"><img src="${esc(b.src)}" alt="${esc(b.text)}" loading="lazy" ${miss}><figcaption>${esc(b.text)}</figcaption>${b.verdeckt ? '<span class="tipp">Tipp druf</span>' : ""}</figure>`;
const shuffle = (items) => { const a = [...items]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const SV = (p) => `<svg viewBox="0 0 48 48" aria-hidden="true">${p}</svg>`;
const ICONS = {
  hamam: SV('<path d="M10 42V30a14 14 0 0 1 28 0v12M4 42h40M20 42v-6a4 4 0 0 1 8 0v6M18 12c-3-3 3-5 0-8M24 12c-3-3 3-5 0-8M30 12c-3-3 3-5 0-8"/>'),
  schneeschuh: SV('<g transform="rotate(22 24 24)"><ellipse cx="24" cy="24" rx="10" ry="19"/><path d="M16 14h16M14.5 19h19M14 24h20M14.5 29h19M16 34h16M24 5v38"/></g>'),
  eislauf: SV('<path d="M14 6h10v16l12 5c3 1 4 3 4 6v3H12zM8 42h34M17 36v6M33 36v6"/>'),
  pokal: SV('<path d="M14 8h20v10a10 10 0 0 1-20 0zM14 12H8v3a6 6 0 0 0 6 6M34 12h6v3a6 6 0 0 1-6 6M24 28v8M16 40h16M19 36h10v4H19z"/>'),
  mond: SV('<path d="M36 30A15 15 0 1 1 18 10a12 12 0 0 0 18 20z"/>'),
  sonnenaufgang: SV('<path d="M31 24a6 6 0 0 1 12 0M37 13v3M29 16l2 2M45 16l-2 2M4 42h40M4 42l14-18 9 11 5-6 12 13"/>')
};
const ico = (k) => ICONS[k] || esc(k);
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "’");
function unlockErin(root, all) {
  const e = $(".erin", root); if (!e) return;
  e.hidden = false;
  if (all) { e.querySelectorAll(".erin-item").forEach((x) => { x.hidden = false; }); $(".erin-next", e).hidden = true; const w = $(".wunsch", root); if (w) w.hidden = false; }
}
function anrufEnde(r) {
  r.classList.remove("im-gespraech"); r.classList.add("beendet");
  $(".anruf-sub", r).textContent = r.dataset.text || ""; $(".anruf-schluss", r).hidden = false;
}
function capSay(g, t) {
  const f = $(".cap-flo", g), p = $(".cap-bubble", g);
  f.hidden = false; p.textContent = t; p.classList.remove("pop"); void p.offsetWidth; p.classList.add("pop");
}
function capSlider(g, b) {
  const tr = $(".cap-track", g), th = $(".cap-thumb", g); let p = 0.5, sx = 0, sp = 0, on = false; g._f = 0;
  const set = (v) => { p = Math.max(0, Math.min(1, v)); th.style.left = `calc((100% - 44px) * ${p})`; };
  set(0.5);
  tr.addEventListener("pointerdown", (e) => { on = true; sx = e.clientX; sp = p; tr.setPointerCapture(e.pointerId); });
  tr.addEventListener("pointermove", (e) => {
    if (!on) return;
    set(sp - (e.clientX - sx) / tr.clientWidth);
    if (p >= 0.97) { on = false; setTimeout(() => capStage(g, b, "ergebnis"), 400); }
  });
  const up = () => { if (!on) return; on = false; g._f++; capSay(g, b.slider.falsch); if (g._f >= 3) $(".cap-hilfe", g).hidden = false; };
  tr.addEventListener("pointerup", up); tr.addEventListener("pointercancel", up);
}
function capBild(g, b) {
  const n = b.bilder.length, i = g._b, last = i === n - 1, r = b.bewertung;
  g._r = g._r || [];
  $(".cap-box", g).innerHTML = `<p class="cap-z">${esc(b.zaehler)} ${i + 1} vo ${n}</p><img class="cap-gross" src="${esc(b.bilder[i])}" alt=""><p class="cap-frage">${esc(r.frage)}</p><div class="cap-stars" role="radiogroup" aria-label="${esc(r.frage)}">${[1, 2, 3, 4, 5].map((k) => `<button type="button" class="cap-star" data-act="cap-star" data-v="${k}" role="radio" aria-checked="false" aria-label="${k}">★</button>`).join("")}</div><div class="cap-skala"><span>${esc(r.tief)}</span><span>${esc(r.hoch)}</span></div><button type="button" class="cap-ok cap-nextbtn" data-act="cap-next" hidden>${esc(b.naechstes)}</button><div class="cap-fin" hidden></div>`;
}
function capFin(g, b) {
  const avg = g._r.reduce((x, y) => x + y, 0) / g._r.length;
  const txt = b.bewertung.auswertung.replace("{n}", avg.toFixed(1).replace(".", ","));
  const f = $(".cap-fin", g);
  f.innerHTML = `<p class="cap-wertung">${esc(txt)}</p><p class="cap-schluss">${nl(b.schluss)}</p>`; f.hidden = false;
}
function capStage(g, b, st) {
  const box = $(".cap-box", g); $(".cap-flo", g).hidden = true;
  if (st === "check") {
    g._try = 0; g._q = 0;
    box.innerHTML = `<p class="cap-intro">${esc(b.intro)}</p><div class="cap-field"><button type="button" class="cap-check" data-act="cap-check" aria-label="${esc(b.checkLabel)}"></button><span class="cap-lbl">${esc(b.checkLabel)}</span></div>`;
  } else if (st === "grid") {
    const f = b.fragen[g._q];
    box.innerHTML = `<p class="cap-frage">${esc(f.frage)}</p><div class="cap-grid">${b.bilder.map((s, i) => `<button type="button" class="cap-cell" data-act="cap-cell" data-i="${i}"><img src="${esc(s)}" alt=""></button>`).join("")}</div><div class="cap-btns"><button type="button" class="cap-ok" data-act="cap-ok">${esc(b.bestaetige)}</button><button type="button" class="cap-skip" data-act="cap-skip">${esc(b.ueberspringe)}</button></div>`;
  } else if (st === "slide") {
    box.innerHTML = `<p class="cap-frage">${esc(b.slider.aufforderung)}</p><div class="cap-track"><i class="cap-thumb"></i></div><div class="cap-btns"><button type="button" class="cap-ok cap-hilfe" data-act="cap-hilfe" hidden>${esc(b.hilfe.knopf)}</button></div>`;
    capSlider(g, b);
  } else if (st === "ergebnis") {
    box.innerHTML = `<p class="cap-nein">${esc(b.ergebnis.titel)}</p><p class="cap-sub">${esc(b.ergebnis.unter)}</p><div class="cap-btns"><button type="button" class="cap-ok" data-act="cap-weiter">${esc(b.ergebnis.knopf)}</button></div>`;
  } else { g._b = 0; g._r = []; capBild(g, b); }
}
function dobKarten() {
  const L = [];
  for (let m = 0; m < 5; m++) for (let c = 0; c < 5; c++) { const l = []; for (let x = 0; x < 5; x++) l.push(x * 5 + ((m * x + c) % 5)); l.push(25 + m); L.push(l); }
  for (let c = 0; c < 5; c++) { const l = []; for (let y = 0; y < 5; y++) l.push(c * 5 + y); l.push(30); L.push(l); }
  L.push([25, 26, 27, 28, 29, 30]);
  return L;
}
function dobLayout() {
  const a0 = Math.random() * 360, rr = (a, b) => a + Math.random() * (b - a);
  const it = [{ x: 0, y: 0, r: rr(0.24, 0.31), rot: rr(-110, 110) }];
  for (let k = 0; k < 5; k++) { const a = (a0 + k * 72 + rr(-6, 6)) * Math.PI / 180, d = rr(0.64, 0.67); it.push({ x: Math.cos(a) * d, y: Math.sin(a) * d, r: rr(0.21, 0.27), rot: rr(-110, 110) }); }
  return it;
}
const dobZeit = (ms, k = 1) => { const f = k === 2 ? 100 : 10, t = Math.round(ms / (1000 / f)) / f, m = Math.floor(t / 60); return m + ":" + (t - m * 60).toFixed(k).padStart(k + 3, "0"); };
const dobBest = () => { try { const v = localStorage.getItem(KEY + "-dobble"); return v ? +v : null; } catch (e) { return null; } };
const dobSave = (ms) => { try { localStorage.setItem(KEY + "-dobble", String(Math.round(ms))); } catch (e) {} };
function dobCard(ids, lay, b, demo) {
  return `<div class="dob-card${demo ? " dob-demo" : ""}">${ids.map((id, i) => { const p = lay[i], s = b.symbole[id]; return `<${demo ? "span" : "button type=\"button\" data-act=\"dob-pick\" data-id=\"" + id + "\""} class="dob-sym" style="left:${(50 + p.x * 50).toFixed(2)}%;top:${(50 + p.y * 50).toFixed(2)}%;width:${(p.r * 108).toFixed(2)}%;height:${(p.r * 108).toFixed(2)}%"${demo ? "" : ` aria-label="${esc(s.name)}"`}><img src="${esc(s.bild)}" alt="" draggable="false" style="transform:rotate(${p.rot.toFixed(0)}deg)"></${demo ? "span" : "button"}>`; }).join("")}</div>`;
}
function dobStart(b) {
  const best = dobBest(), ids = mix([...Array(b.symbole.length).keys()]).slice(0, 6);
  return `<div class="dob-start">${dobCard(ids, dobLayout(), b, true)}<p class="dob-greet">${esc(b.intro || "")}</p>${best !== null ? `<p class="dob-rec">${esc(b.rekordText)}: <b>${dobZeit(best, 2)}</b></p>` : ""}<button type="button" class="dob-btn" data-act="dob-start">${esc(b.startKnopf)}</button></div>`;
}
function dobRunde(g, b) {
  const d = g._d, r = d.r[d.i], n = d.r.length; clearInterval(d.iv);
  $(".dob-box", g).innerHTML = `<div class="dob-kopf"><span>${esc(b.rundeText)} ${d.i + 1} vo ${n}</span><span class="dob-zeit">0:00.0</span></div><div class="dob-prog">${d.r.map((_, k) => `<i class="${k < d.i ? "f" : k === d.i ? "a" : ""}"></i>`).join("")}</div><div class="dob-karten neu">${dobCard(r.A, r.la, b)}${dobCard(r.B, r.lb, b)}</div>`;
  d.lock = false; d.t0 = performance.now() + 450;
  const zt = $(".dob-zeit", g), sum = d.t.reduce((s, x) => s + x, 0);
  d.iv = setInterval(() => { zt.textContent = dobZeit(sum + Math.max(0, performance.now() - d.t0)); }, 100);
}
function dobEnde(g, b) {
  const d = g._d, tot = d.t.reduce((s, x) => s + x, 0), alt = dobBest(), neu = alt === null || tot < alt;
  if (neu) dobSave(tot);
  const best = neu ? tot : alt;
  const konf = neu ? `<div class="dob-konf">${Array.from({ length: 24 }, (_, i) => `<i style="left:${Math.round(prnd(i, 11) * 96)}%;background:${["#e6b73c", "#c8423b", "#3aa6a0", "#7fb069", "#ec9aa8"][i % 5]};animation-delay:${(prnd(i, 12) * 1.2).toFixed(2)}s"></i>`).join("")}</div>` : "";
  g._res = `<div class="dob-erg">${konf}<p class="dob-ueb">${esc(b.ergebnisTitel)}</p><p class="dob-gross">${dobZeit(tot, 2)}</p><p class="dob-sub">${esc(b.gesamtzeit)}</p>${neu ? `<p class="dob-neu">🏆 ${esc(alt === null ? b.ersterRekord : b.neuerRekord)}</p>` : `<p class="dob-rec">${esc(b.rekordText)}: <b>${dobZeit(best, 2)}</b></p>`}<div class="dob-chips">${d.t.map((x, i) => `<span>${i + 1}: ${dobZeit(x)}</span>`).join("")}</div><button type="button" class="dob-btn" data-act="dob-start">${esc(b.nochmal)}</button><button type="button" class="dob-btn alt" data-act="dob-info">${esc(b.infoKnopf)}</button></div>`;
  $(".dob-box", g).innerHTML = g._res;
}
function countUp(root) {
  root.querySelectorAll("[data-n]").forEach((e) => {
    const n = +e.dataset.n;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { e.textContent = fmt(n); return; }
    const t0 = performance.now();
    (function step(t) { const p = Math.min(1, (t - t0) / 1000); e.textContent = fmt(Math.round(n * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); })(t0);
  });
}
const prnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const mix = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
const duoFrage = (b, i) => `<p class="duo-z">Frag ${i + 1} vo ${b.fragen.length}</p><p class="duo-f">${esc(b.fragen[i].frage)}</p><div class="duo-opts">${b.namen.map((n) => `<button type="button" class="duo-opt" data-act="duo-pick" data-n="${esc(n)}">${esc(n)}</button>`).join("")}</div><p class="duo-res" aria-live="polite"></p><p class="duo-leg" hidden>${esc(b.legende || "")}</p><button type="button" class="duo-next" data-act="duo-next" hidden>${esc(i === b.fragen.length - 1 ? (b.ende || "Zur Uswertig") : (b.weiter || "Wiiter"))}</button>`;
const duoAuswertung = (b, antw) => {
  const n = b.fragen.length, g = b.fragen.filter((f, i) => antw[i] === f.antwort).length;
  const st = [...b.auswertung.stufen].sort((x, y) => y.ab - x.ab).find((x) => g >= x.ab);
  const diff = b.fragen.map((f, i) => ({ f, a: antw[i] })).filter((x) => x.a !== x.f.antwort);
  return `<p class="duo-ueb">${esc(b.auswertung.titel)}</p><p class="duo-zahl">${g} <small>vo ${n} gliich</small></p><p class="duo-txt">${esc(st ? st.text : "")}</p>${diff.length ? `<p class="duo-lt">${esc(b.auswertung.listenTitel)}</p><ul class="duo-liste">${diff.map((x) => `<li>${esc(x.f.frage)}<b>${esc(b.namen[0])}: ${esc(x.f.antwort)} · Du: ${esc(x.a)}</b></li>`).join("")}</ul>` : ""}`;
};
const R = {
  memory: (b) => `<div class="mem"><p class="siegel-intro">${esc(b.intro || "")}</p><p class="mem-count">${esc(b.zaehler || "Züg")}: <span>0</span></p><div class="mem-grid" style="--c:${(b.paare || []).length > 6 ? 4 : 3}">${mix((b.paare || []).flatMap((p, i) => [{ p, i }, { p, i }])).map((c) => `<button type="button" class="mem-card" data-act="mem-flip" data-pair="${c.i}" aria-label="Charte"><span class="mem-in"><span class="mem-back">✦\uFE0E</span><span class="mem-front"><img src="${esc(c.p.src)}" alt="${esc(c.p.name)}" loading="lazy" ${miss}></span></span></button>`).join("")}</div><p class="mem-cap" aria-live="polite"></p><p class="mem-win" hidden>${esc(b.schluss || "")}</p></div>`,
  wegmarken: (b) => `<div class="weg"><p class="siegel-intro">${esc(b.titel || "")}</p>${(b.hinweise || []).map((h, i) => `<button type="button" class="weg-btn" data-act="weg" ${i ? "disabled" : ""}><span class="weg-mark"></span><span>${esc(b.knopf || "Wegmarkierig")} ${i + 1}</span></button><p class="weg-hint" hidden>${esc(h)}</p>`).join("")}<figure class="polaroid verdeckt weg-foto" style="--r:-1.5deg"><img src="${esc(b.src)}" alt="" loading="lazy" ${miss}><figcaption></figcaption></figure></div>`,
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
    <div class="winter-date-count">${esc(b.label || "WÄHL EUSES WINTER-DATE")}</div>
    <div class="winter-date-grid">${(b.dates || []).map(d => `<button type="button" class="winter-date-card" data-date-choice="${esc(d.id)}"><span class="winter-date-icon">${ico(d.icon)}</span><span class="winter-date-kicker">${esc(b.kicker || "ERLEBNIS")} ${esc(d.nummer)}</span><strong>${esc(d.titel)}</strong><span class="winter-date-name">${esc(d.name)}</span><span class="winter-date-more">Entdecke</span></button>`).join("")}</div>
    <div class="winter-date-detail" hidden aria-live="polite"></div>
    <button type="button" class="winter-date-confirm" data-act="date-confirm" hidden>Das isch mis Date! ❤️</button>
    <div class="winter-date-result" hidden aria-live="polite"><div class="winter-ticket-stamp">✦ DEIN DATE ✦</div><p class="winter-date-final">${esc(b.bestaetigung || "")}</p><p class="winter-date-selected"></p></div>
  </div>`,
  siegel: (b) => `<div class="siegel-list"><p class="siegel-intro">${esc(b.intro || "Es git so viel, was ich a dir liebe … ❤️")}</p><p class="siegel-count" aria-live="polite">0 vo ${b.punkte.length} entdeckt</p>${b.punkte.map((p, i) => `<article class="siegel-item"><button type="button" class="siegel-btn" data-act="siegel" aria-expanded="false"><span class="seal"><i>${i + 1}</i></span><span class="siegel-hint">Tippe zum Öffne</span></button><div class="siegel-card" hidden><h3>${esc(p.titel)}</h3><p>${esc(p.text)}</p></div></article>`).join("")}</div>`,
  briefbogen: (b) => `<div class="bogen"><p class="siegel-intro">${esc(b.intro || "Es git so viel, was ich a dir liebe … ❤️")}</p>${b.punkte.map((p, i) => `<div class="bogen-item"><span class="bogen-nr">${i + 1}</span><h3>${esc(p.titel)}</h3><p>${esc(p.text)}</p></div>${i < b.punkte.length - 1 ? '<div class="bogen-herz">♥\uFE0E</div>' : ""}`).join("")}${b.signatur ? `<div class="sig">${esc(b.signatur)}</div>` : ""}</div>`,
  zeitstrahl: (b) => `<div class="zeit"><p class="siegel-intro">${esc(b.intro || "")}</p><div class="zeit-line">${(b.momente || []).map((m, i) => `<article class="zeit-item"><span class="zeit-punkt"></span><figure class="polaroid" style="--r:${i % 2 ? 1.6 : -1.6}deg"><img src="${esc(m.src)}" alt="${esc(m.titel || m.datum)}" loading="lazy" ${miss}><figcaption>${esc(m.datum)}${m.titel ? " · " + esc(m.titel) : ""}</figcaption></figure><p class="zeit-text">${esc(m.text)}</p></article>`).join("")}</div></div>`,
  awards: (b) => `<div class="awards" data-finale="${esc(b.knopfFinale || "")}"><p class="siegel-intro">${esc(b.intro || "")}</p>${(b.awards || []).map((a) => `<article class="award${a.gegen ? " gegen" : ""}${a.finale ? " finale" : ""}" hidden>${a.gegen && b.gegenVor ? `<p class="award-vor">${esc(b.gegenVor)}</p>` : ""}<div class="award-icon">${a.icon ? `<span class="emo">${esc(a.icon)}</span>` : ico(a.gegen ? "mond" : "pokal")}</div><h3>${esc(a.titel)}</h3>${a.zahl != null ? `<span class="award-zahl" data-n="${a.zahl}">0</span>` : ""}<p class="award-text">${esc(a.text)}</p><span class="award-gw">${esc(a.gegen ? (a.gewinner || "") : (b.gewinnerin || ""))}</span></article>`).join("")}<button type="button" class="award-next" data-act="award-next">${esc(b.knopf || "Nächsti Uszeichnig")}</button><p class="awards-schluss" hidden>${esc(b.schluss || "")}</p></div>`,
  liebesliste: (b) => {
    const punkte = shuffle(b.punkte || []);
    return `<div class="love-list" data-love-list><p class="love-intro">Es git so viel, was ich a dir liebe … ❤️</p><div class="love-progress-track" aria-hidden="true"><span class="love-progress-fill" style="width:${100 / punkte.length}%"></span></div><div class="love-items">${punkte.map((p, i) => `<article class="love-item${i === 0 ? " is-visible" : ""}"${i === 0 ? "" : " hidden"}><h3>${esc(p.titel)}</h3><p>${esc(p.text)}</p></article>`).join("")}</div><button class="love-next" data-act="love-next">Nächsti Sache entdecke</button><p class="love-finish" hidden>Und no viel meh … ❤️</p></div>`;
  },
  comic: (b) => `<div class="cmc" data-i="0"><p class="cmc-intro">${nl(b.intro || "")}</p><div class="cmc-stage"><figure class="cmc-page" data-act="cmc-zoom"><img src="${esc(b.seiten[0].bild)}" alt="${esc(b.seiten[0].titel || "")}"><span class="cmc-lupe" aria-hidden="true">⤢</span></figure></div><div class="cmc-nav"><button type="button" class="cmc-arrow" data-act="cmc-prev" aria-label="${esc(b.zurueck || "Zrugg")}" disabled>‹</button><p class="cmc-count"></p><button type="button" class="cmc-arrow" data-act="cmc-next" aria-label="${esc(b.weiter || "Witer")}">›</button></div><div class="cmc-dots">${b.seiten.map((_, k) => `<i></i>`).join("")}</div><p class="cmc-hint">${esc(b.hinweis || "")}</p><div class="cmc-end" hidden><p>${nl(b.schluss || "")}</p></div></div>`,
  quiz: (b) => `<div class="box chat-quiz" data-quiz-step="0"><p class="quiz-intro">${esc(b.intro || "")}</p><div class="quiz-progress"></div><div class="qz-thread"><div class="qz-typing" hidden aria-live="polite"><span class="qz-name">${esc(b.tipp || "")}</span><span class="qz-dots"><i></i><i></i><i></i></span></div><div class="qz-in" hidden><div class="qz-bubble quiz-question"></div><div class="qz-date"></div></div></div><div class="quiz-answers" hidden></div><button class="quiz-next" data-act="quiz-next" hidden>${esc(b.weiter || "Witer")}</button><div class="quiz-complete" hidden></div></div>`,
  duoder: (b) => `<div class="duo"><p class="siegel-intro">${esc(b.intro || "")}</p><div class="duo-box">${duoFrage(b, 0)}</div></div>`,
  schallplatte: (b) => { const [t1, t2] = String(b.etikett || "").split(" · "); return `<div class="rec" data-knopf="${esc(b.knopf || "Abspile")}" data-pause="${esc(b.pause || "Pause")}"><div class="rec-disc"><div class="rec-label"><b>${esc(t1)}</b><span>${esc(t2 || "")}</span></div></div><audio preload="metadata" playsinline src="${esc(b.src)}"></audio><button type="button" class="rec-btn" data-act="rec-toggle">${esc(b.knopf || "Abspile")}</button><input class="rec-seek" type="range" min="0" max="1000" value="0" aria-label="Position"><p class="rec-time">0:00</p><p class="rec-end" hidden>${nl(b.schluss || "")}</p></div>`; },
  anruf: (b) => `<div class="anruf" data-text="${esc(b.text || "")}" data-sub="${esc(b.sub || "")}"><div class="anruf-screen"><div class="anruf-av">${esc(String(b.name || "F").charAt(0))}</div><p class="anruf-name">${esc(b.name || "")}</p><p class="anruf-sub">${esc(b.sub || "")}</p><div class="anruf-btns"><div><button type="button" class="anruf-btn rot" data-act="anruf-nein" aria-label="${esc(b.ablehnen || "Ablehnen")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg></button><span>${esc(b.ablehnen || "Ablehnen")}</span></div><div><button type="button" class="anruf-btn gruen" data-act="anruf-ja" aria-label="${esc(b.knopf || "Annehmen")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg></button><span>${esc(b.knopf || "Annehmen")}</span></div></div></div><audio preload="auto" playsinline src="${esc(b.src)}"></audio><p class="anruf-schluss" hidden>${esc(b.abschluss || "")}</p></div>`,
  zahlen: (b) => {
    const tage = (d) => { const [y, m, dd] = d.split("-").map(Number); return Math.max(0, Math.round((Date.UTC(H.y, H.m - 1, H.d) - Date.UTC(y, m - 1, dd)) / 864e5)); };
    const zahlHtml = (k) => k.teile ? k.teile.map((t) => `<span class="zahl-teil"><span data-n="${t.n}">0</span><small>${esc(t.l)}</small></span>`).join("") : `<span data-n="${k.live ? tage(k.live) : k.zahl}">0</span>`;
    return `<div class="zahlen"><p class="siegel-intro">${esc(b.untertitel || "")}</p>${(b.karten || []).map((k) => `<article class="zahl-karte${k.gold ? " gold" : ""}"><span class="zahl-n${k.teile ? " mehr" : ""}">${zahlHtml(k)}</span><p class="zahl-t">${esc(k.text)}</p>${k.info ? `<p class="zahl-i">${esc(k.info)}</p>` : ""}${k.extra ? `<p class="zahl-x">${esc(k.extra)}</p>` : ""}</article>`).join("")}${b.schluss ? `<p class="zahl-schluss">${esc(b.schluss)}</p>` : ""}</div>`;
  },
  mixtape: (b) => `<div class="mix"><div class="mix-tape"><div class="mix-label"><b>${esc(b.titel || "")}</b><span>${esc(b.seiten || "")}</span></div><div class="mix-fenster"><i class="mix-spule"></i><i class="mix-spule"></i></div></div><div class="mix-zaehler">${(b.zaehler || []).map((z) => `<div class="mix-z"><span class="mix-n" data-n="${z.n}">0</span><small>${esc(z.l)}</small></div>`).join("")}</div><p class="mix-text">${nl(b.text || "")}</p><a class="mix-knopf" href="${esc(b.link || "#")}" target="_blank" rel="noopener">${esc(b.knopf || "Playlist öffne")}</a></div>`,
  skipbo: (b) => {
    const farbe = (z) => (z === "S" ? "j" : z <= 4 ? "b" : z <= 8 ? "g" : "r");
    const karte = (z, kl = "") => z === "" ? `<button type="button" class="sb-k leer ${kl}" data-act="sb-falsch" aria-label="Leerer Stapel"></button>` : `<button type="button" class="sb-k ${farbe(z)} ${kl}" data-act="sb-falsch"><i>${z === "S" ? "★" : z}</i>${z === "S" ? "<small>SKIP-BO</small>" : ""}</button>`;
    const n = (b.karten || []).length;
    return `<div class="sb" data-n="${n}" data-i="0"><p class="sb-intro">${esc(b.intro || "")}</p>
<div class="sb-reihe sb-aufbau">${karte(4, "mittel")}${karte(7, "mittel")}${karte(9, "mittel")}<div class="sb-slot" aria-label="Freier Stapel"><span></span></div></div>
<p class="sb-hinweis" hidden>${esc(b.hinweis || "")}</p>
<div class="sb-reihe sb-mitte"><button type="button" class="sb-stock" data-act="sb-stock" aria-label="Stock"><i>1</i><b>${n}</b></button><button type="button" class="sb-zieh" data-act="sb-falsch" aria-label="Ziehstapel"></button></div>
<div class="sb-faecher">${[3, 11, "S", 6, 8].map((z, k) => karte(z, "f" + k)).join("")}<svg class="sb-hand-svg" viewBox="0 0 140 96" aria-hidden="true"><path d="M30 96V70q0-14 14-14h52q14 0 14 14v26z" fill="#8b2f3c"/><rect x="30" y="60" width="80" height="12" rx="6" fill="#a0404c"/><ellipse cx="70" cy="50" rx="38" ry="26" fill="#f1c9a5" stroke="#c9987a" stroke-width="1.5"/><g fill="#f4d2b1" stroke="#c9987a" stroke-width="1.5"><rect x="34" y="14" width="17" height="40" rx="8.5"/><rect x="52" y="8" width="17" height="44" rx="8.5"/><rect x="70" y="8" width="17" height="44" rx="8.5"/><rect x="88" y="14" width="17" height="40" rx="8.5"/></g><path d="M30 60q-14-6-18-20 6-6 14 2l12 14z" fill="#f1c9a5" stroke="#c9987a" stroke-width="1.5"/></svg></div>
<div class="sb-lese" hidden><div class="sb-gross"><span class="sb-gz"></span><p class="sb-gt"></p><span class="sb-gz u"></span></div><button type="button" class="sb-ab" data-act="sb-ablegen">${esc(b.ablegen || "Ablege")}</button></div>
<div class="sb-konf" aria-hidden="true"></div>
<p class="sb-win" hidden>${esc(b.gewinn || "")}</p>
<div class="sb-brief" hidden><div class="brief">${nl([b.anrede || "", ...(b.karten || []).map((k) => k.text)].filter(Boolean).join("\n\n"))}<div class="sig">${esc(b.signatur || CONFIG.signatur)}</div></div></div></div>`;
  },
  finale: (b) => {
    let done = false; try { done = !H.test && localStorage.getItem(KEY + "-finale") === "1"; } catch (e) {}
    const reihen = [[0.24, 2], [0.34, 3], [0.45, 4], [0.56, 5], [0.67, 4], [0.79, 5]];
    let nr = 0, kugeln = "";
    reihen.forEach(([y, c]) => {
      const half = 0.46 * (y - 0.08) / 0.82 * 0.8;
      for (let i = 0; i < c; i++) {
        nr++; const x = 0.5 + (c === 1 ? 0 : (i / (c - 1) - 0.5) * 2 * half);
        const lit = H.test || seen.includes(nr);
        kugeln += `<span role="img" class="fin-o${lit ? " an" : " grau"}" data-n="${nr}" style="left:${(x * 100).toFixed(1)}%;top:${(y * 100).toFixed(1)}%;--d:${(Math.random() * 2).toFixed(2)}s" aria-label="Türli ${nr}">${FINICONS[(b.kugeln || [])[nr - 1]] ? `<svg viewBox="0 0 48 48" aria-hidden="true">${FINICONS[(b.kugeln || [])[nr - 1]]}</svg>` : esc((b.kugeln || [])[nr - 1] || "●")}</span>`;
      }
    });
    return `<div class="fin">
<div class="fin-s fin-start"${done ? " hidden" : ""}><div class="fin-pop" hidden><div class="fin-popbox"><p></p><button type="button" data-act="fin-los">${esc(b.los || "Los gahts")}</button></div></div><h2>${esc(b.titel || "")}</h2><p>${esc(b.frage || "")}</p><div class="fin-btns"><button type="button" data-act="fin-start" data-w="ja">${esc(b.ja || "Ja")}</button><button type="button" data-act="fin-start" data-w="nei">${esc(b.nei || "Nei")}</button></div></div>
<div class="fin-s fin-quiz" hidden><p class="fin-reakt">${esc(b.reaktion || "")}</p><div class="fin-kacheln">${"<button type=\"button\" class=\"fin-kachel\" data-act=\"fin-kachel\" disabled>?</button>".repeat((b.wort || "").length)}</div><div class="fin-wort" hidden>${"<span>_</span>".repeat((b.wort || "").length)}</div><p class="fin-ord" hidden>${esc(b.ordnen || "")}</p><p class="fin-q"></p><div class="fin-antw"></div><p class="fin-tipp" hidden></p></div>
<div class="fin-s fin-baum"${done ? "" : " hidden"}><h3>${esc(b.baumTitel || "")}</h3><div class="fin-baumbox"><svg viewBox="0 0 100 100" preserveAspectRatio="none" class="fin-tree" aria-hidden="true"><rect x="45" y="88" width="10" height="12" fill="#5a3b24"/><polygon points="50,8 18,50 82,50" fill="#2f6b45"/><polygon points="50,28 10,72 90,72" fill="#2a5f3e"/><polygon points="50,50 4,92 96,92" fill="#235235"/></svg>${kugeln}<button type="button" class="fin-stern blink" data-act="fin-stern" aria-label="Stern">★</button><div class="fin-schnee"></div></div><p class="fin-sterntext">${esc(b.stern || "")}</p><p class="fin-satz" hidden>${esc(b.sternText || "")}</p><button type="button" class="fin-gift" data-act="fin-gift" aria-label="Geschenk" hidden><svg viewBox="0 0 100 100" aria-hidden="true"><g class="gb"><rect x="14" y="44" width="72" height="46" rx="3" fill="#8b2f3c"/><rect x="45" y="44" width="10" height="46" fill="#f0cf80"/></g><g class="gl"><rect x="10" y="33" width="80" height="15" rx="3" fill="#a0404c"/><rect x="45" y="33" width="10" height="15" fill="#f0cf80"/></g><g class="gs"><path d="M50 33C38 13 22 19 32 31 38 35 46 34 50 33ZM50 33C62 13 78 19 68 31 62 35 54 34 50 33Z" fill="#f0cf80" stroke="#b8934a" stroke-width="2"/><circle cx="50" cy="33" r="5" fill="#f0cf80" stroke="#b8934a" stroke-width="2"/></g></svg></button><div class="fin-gifttext" hidden>${nl(b.geschenk || "")}${b.link ? `<a class="fin-link" href="${esc(b.link)}" target="_blank" rel="noopener">${esc(b.linkText || "Öffne")}</a>` : ""}</div></div></div>`;
  },
  captcha: (b) => `<div class="cap"><div class="cap-box"></div><div class="cap-flo" hidden><img class="cap-av" src="${esc(b.kopf)}" alt=""><p class="cap-bubble"></p></div></div>`,
  daneglas: (b) => {
    const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
    const cols = ["#fffaf0", "#f5e6c4", "#f2d994", "#ecc9bf", "#f6eddc"];
    const slips = (b.zettel || []).map((_, i) => `<i class="dg-slip" style="left:${6 + Math.round(rnd(i, 1) * 144)}px;bottom:${6 + (i % 7) * 22 + Math.round(rnd(i, 2) * 10)}px;--r:${Math.round(rnd(i, 3) * 70 - 35)}deg;background:${cols[i % cols.length]}"></i>`).join("");
    return `<div class="dg"><p class="siegel-intro">${esc(b.intro || "")}</p><div class="dg-jar"><div class="dg-slips">${slips}</div></div><div class="dg-stage"><div class="dg-card" hidden><p></p></div></div><p class="dg-z">0 vo ${(b.zettel || []).length} ${esc(b.zaehler || "zoge")}</p><button type="button" class="dg-btn" data-act="dg-zieh">${esc(b.knopf || "Zettel ziehe")}</button><p class="dg-end" hidden>${esc(b.ende || "")}</p></div>`;
  },
  unterwasser: (b) => {
    const bg = Array.from({ length: 9 }, (_, i) => `<i class="uw-bg" style="left:${Math.round(prnd(i, 1) * 94)}%;--s:${6 + Math.round(prnd(i, 2) * 12)}px;animation-duration:${9 + Math.round(prnd(i, 3) * 9)}s;animation-delay:-${Math.round(prnd(i, 4) * 12)}s"></i>`).join("");
    const bl = Array.from({ length: 16 }, (_, i) => `<i style="left:${Math.round(prnd(i, 5) * 92)}%;--s:${8 + Math.round(prnd(i, 6) * 14)}px;animation-delay:${(prnd(i, 7) * 1.6).toFixed(2)}s"></i>`).join("");
    return `<div class="uw">${bg}<p class="uw-intro">${nl(b.intro)}</p><figure class="uw-foto"><img src="${esc(b.foto)}" alt="" loading="lazy" ${miss}><figcaption>${esc(b.fotoText || "")}</figcaption></figure><h3 class="uw-t">${esc(b.uebergang || "")}</h3><p class="uw-text">${nl(b.geschenk)}</p><div class="uw-bild" data-act="uw-enthuelle" role="button" tabindex="0" aria-label="${esc(b.tipp || "")}"><img src="${esc(b.bild)}" alt="" ${miss}><span class="uw-tipp">${esc(b.tipp || "")}</span><div class="uw-blasen">${bl}</div></div><p class="uw-schluss" hidden>${nl(b.schluss)}</p><svg class="uw-deko" viewBox="0 0 400 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 90V74c60 8 120-4 200 4s140-4 200 2V90z" fill="#d9c9a6" opacity=".9"/><g fill="none" stroke-linecap="round" stroke-width="5"><path d="M38 80c-14-18 12-28 0-46s10-18 6-30" stroke="#2f8f7f" opacity=".75"/><path d="M62 82c10-16-10-26 2-42" stroke="#3aa593" opacity=".7"/><path d="M338 80c14-18-12-28 0-46s-10-18-6-30" stroke="#2f8f7f" opacity=".75"/><path d="M362 82c-10-16 10-26-2-42" stroke="#3aa593" opacity=".7"/><path d="M200 82V54M200 66l-12-14M200 60l12-12M188 52v-10M212 48v-10" stroke="#e08a74" opacity=".9"/></g></svg></div>`;
  },
  dobble: (b) => `<div class="dob"><div class="dob-box">${dobStart(b)}</div></div>`,
  code: (b) => `<div class="box codebox"><p class="code-kicker">${esc(b.titel || "Zugangscode")}</p><p class="code-hinweis">${esc(b.hinweis || "")}</p><p class="code-frage">${nl(b.frage)}</p><div class="code-opts">${mix(b.antworten || []).map((x) => `<button type="button" class="code-opt" data-act="code-pick">${esc(x)}</button>`).join("")}</div><p class="fb"></p></div>`,
  erinnerungen: (b) => `<div class="erin" hidden><p class="siegel-intro">${esc(b.intro || "")}</p>${(b.orte || []).map((o, i) => `<article class="erin-item" hidden><figure class="polaroid" style="--r:${i % 2 ? 1.5 : -1.5}deg">${o.foto ? `<img src="${esc(o.foto)}" alt="${esc(o.ort)}" loading="lazy" ${miss}>` : `<div class="erin-leer">${esc(b.leer || "")}</div>`}<figcaption>Platz ${o.platz} · ${esc(o.ort)}</figcaption>${o.foto ? `<span class="erin-stempel">${esc(b.stempel || "")}</span>` : ""}</figure><p class="erin-text">${esc(o.text)}</p></article>`).join("")}<button type="button" class="erin-next" data-act="erin-next">${esc(b.knopf || "Nächschti Erinnerig")}</button></div>`,
  wunschliste: (b) => `<div class="box wunsch" hidden><p class="siegel-intro">${esc(b.intro || "")}</p>${(b.orte || []).map((o) => `<label class="step"><input type="checkbox"> ${esc(o)}</label>`).join("")}<div class="btns"><button type="button" data-act="wunsch-ok">${esc(b.knopf || "Fertig")}</button></div><p class="fb"></p></div>`,
  rangliste: (b) => `<div class="box rangliste"><p>${nl(b.frage)}</p><div class="ranking-list">${(b.orte || []).map((ort, i) => `<label class="ranking-row"><span class="ranking-ort">${esc(ort)}</span><select aria-label="Platz für ${esc(ort)}" data-ranking><option value="">Platz …</option>${[1,2,3,4].map(n => `<option value="${n}">${n}. Platz</option>`).join("")}</select></label>`).join("")}</div><button data-act="rank-check">Absende</button><p class="fb" aria-live="polite"></p></div>`
};

function cmcShow(w, b, i) {
  const c = $(".cmc", w), n = b.seiten.length; i = Math.max(0, Math.min(n - 1, i)); c.dataset.i = String(i);
  const img = $(".cmc-page img", c); img.classList.remove("in"); img.src = b.seiten[i].bild; img.alt = b.seiten[i].titel || "";
  img.onload = () => img.classList.add("in"); if (img.complete) img.classList.add("in");
  const kap = b.seiten.filter((x) => !x.cover).length, nr = b.seiten.slice(0, i + 1).filter((x) => !x.cover).length;
  $(".cmc-count", c).textContent = b.seiten[i].cover ? (b.titelzeile || "") : `${b.kapitel || "Kapitel"} ${nr} vo ${kap}`;
  c.querySelectorAll(".cmc-dots i").forEach((d, k) => d.classList.toggle("on", k === i));
  c.querySelector('[data-act="cmc-prev"]').disabled = i === 0; c.querySelector('[data-act="cmc-next"]').disabled = i === n - 1;
  $(".cmc-end", c).hidden = i !== n - 1;
  const nx = b.seiten[i + 1]; if (nx) { const pre = new Image(); pre.src = nx.bild; }
}
function cmcZoom(src) {
  const z = document.createElement("div"); z.className = "cmc-zoom";
  z.innerHTML = `<button type="button" class="cmc-zoom-x" aria-label="Schliesse">✕</button><div class="cmc-zoom-sc"><img src="${esc(src)}" alt=""></div>`;
  const off = () => { z.remove(); document.removeEventListener("keydown", key); };
  const key = (e) => { if (e.key === "Escape") off(); };
  z.addEventListener("click", (e) => { if (e.target.closest(".cmc-zoom-x") || e.target === z) off(); });
  document.addEventListener("keydown", key); document.body.appendChild(z);
  const sc = $(".cmc-zoom-sc", z); sc.scrollLeft = (sc.scrollWidth - sc.clientWidth) / 2;
}
function renderQuizQuestion(w, b, step) {
  const q = b.fragen[step];
  w.dataset.quizStep = String(step);
  w.dataset.quizBusy = "1";
  $(".quiz-progress", w).textContent = `Frage ${step + 1} vo ${b.fragen.length}`;
  const typing = $(".qz-typing", w), incoming = $(".qz-in", w), answers = $(".quiz-answers", w);
  incoming.hidden = true; answers.hidden = true; $(".quiz-next", w).hidden = true;
  typing.hidden = false;
  clearTimeout(w._qzT);
  w._qzT = setTimeout(() => {
    typing.hidden = true;
    $(".quiz-question", w).textContent = q.frage;
    $(".qz-date", w).textContent = q.datum || "";
    answers.innerHTML = shuffle(q.antworten.map((text, index) => ({ text, index }))).map(a => `<button class="quiz-answer" data-quiz-answer="${a.index}">${esc(a.text)}</button>`).join("");
    incoming.hidden = false; answers.hidden = false;
    incoming.classList.remove("pop"); void incoming.offsetWidth; incoming.classList.add("pop");
    w.dataset.quizBusy = "";
  }, 900);
}

// ---- Modal ----
let cur = null, curN = 0, lastBtn = null;
function show(n, btn) {
  cur = TUERCHEN[n] || { titel: T.tuerli(n), inhalt: [{ typ: "text", text: T.leer }] };
  $("#mDatum").textContent = T.datum(n);
  $("#mTitel").textContent = cur.titel || T.tuerli(n);
  $("#mBody").innerHTML = cur.inhalt.map((b, i) => `<section data-b="${i}"${b.typ === "code" ? ' class="code-sec"' : ""}>${(R[b.typ] || (() => H.test ? `<p class="missing">Unbekannte Baustein: ${esc(b.typ)}</p>` : ""))(b)}</section>`).join("");
  curN = n; lastBtn = btn;
  if (cur.reset) { const st0 = loadA(); delete st0[n]; try { localStorage.setItem(AK, JSON.stringify(st0)); } catch (e) {} }
  const A = loadA()[n] || {};
  $("#overlay .paper").classList.toggle("geheim", cur.look === "geheim");
  $("#overlay .paper").classList.toggle("uwelt", cur.look === "uwelt");
  $("#overlay .paper").classList.toggle("comic", cur.look === "comic");
  const hasCode = cur.inhalt.some((x) => x.typ === "code");
  $("#mBody").classList.toggle("gesperrt", hasCode && !A.code);
  if (hasCode && A.code) $("#mBody .code-sec").classList.add("fertig");
  document.querySelectorAll("#mBody [data-b]").forEach((w) => { const qb = cur.inhalt[w.dataset.b]; if (qb.typ === "comic") cmcShow(w, qb, 0); if (qb.typ === "quiz") { w.dataset.quizStep = "0"; renderQuizQuestion(w, qb, 0); } });
  const dg = $("#mBody .duo"), db = cur.inhalt.find((x) => x.typ === "duoder");
  const cg = $("#mBody .cap"), cb = cur.inhalt.find((x) => x.typ === "captcha");
  if (cg && cb) capStage(cg, cb, "check");
  if (dg && db && A.duo) { dg._a = A.duo; dg._i = db.fragen.length; $(".duo-box", dg).innerHTML = duoAuswertung(db, A.duo); }
  if (A.geloest) {
    unlockErin($("#mBody"), true);
    const rb = $("#mBody .rangliste .fb"), rl = cur.inhalt.find((x) => x.typ === "rangliste");
    if (rb && rl) { rb.textContent = rl.loesung; rb.className = "fb ok big"; }
    document.querySelectorAll("#mBody .rangliste select, #mBody .rangliste > button").forEach((x) => { x.disabled = true; });
  }
  document.querySelectorAll("#mBody [data-b]").forEach((w) => {
    const b = cur.inhalt[w.dataset.b]; if (b.typ !== "aufgabe") return;
    const boxes = [...w.querySelectorAll("input")];
    boxes.forEach((c, i) => { c.checked = !!(A[w.dataset.b] || [])[i]; });
    if (boxes.length && boxes.every((c) => c.checked)) { $(".fb", w).textContent = b.fertig || "Gschafft!"; $(".fb", w).className = "fb ok"; }
  });
  $("#overlay").hidden = false;
  const bg = $("#mBody .bogen, #mBody .zeit");
  if (bg && "IntersectionObserver" in window) {
    bg.classList.add("io");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { root: $("#overlay"), threshold: 0.15 });
    bg.querySelectorAll(".bogen-item, .zeit-item").forEach((x) => io.observe(x));
  }
  const mx = $("#mBody .mix"); if (mx) setTimeout(() => countUp(mx), 400);
  const zg = $("#mBody .zahlen");
  if (zg) {
    if ("IntersectionObserver" in window) {
      zg.classList.add("io");
      const io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); countUp(e.target); io2.unobserve(e.target); } }), { root: $("#overlay"), threshold: 0.25 });
      zg.querySelectorAll(".zahl-karte").forEach((x) => io2.observe(x));
    } else countUp(zg);
  }
  document.body.classList.add("lock");
  $("#close").focus();
  $("#overlay").scrollTop = 0;
  if (!seen.includes(n)) { seen.push(n); save(); }
  if (btn) btn.classList.remove("opening"); update();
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
  if (a.startsWith("fin-")) return finAct(a, btn);
  if (a === "sb-stock" || a === "sb-ablegen" || a === "sb-falsch") return sbAct(a, btn);
  if (a === "siegel") {
    const it = btn.closest(".siegel-item"), card = $(".siegel-card", it), list = it.parentNode, open = card.hidden;
    card.hidden = !open; it.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open));
    if (open) { it.classList.add("gelesen"); $(".siegel-hint", it).textContent = $("h3", card).textContent; setTimeout(() => card.scrollIntoView({ behavior: "smooth", block: "nearest" }), 60); }
    $(".siegel-count", list).textContent = `${list.querySelectorAll(".gelesen").length} vo ${list.querySelectorAll(".siegel-item").length} entdeckt`;
    return;
  }
  const w = btn.closest("[data-b]"), b = cur.inhalt[w.dataset.b], fb = $(".fb", w);
  if (a === "cmc-prev" || a === "cmc-next") { const c = $(".cmc", w); cmcShow(w, b, Number(c.dataset.i) + (a === "cmc-next" ? 1 : -1)); return; }
  if (a === "cmc-zoom") { cmcZoom($(".cmc-page img", w).src); return; }
  if (a === "check") {
    const ok = (b.antworten || []).some((x) => norm(x) === norm($("input", w).value));
    fb.textContent = ok ? (b.loesung || "Richtig!") : T.falsch; fb.className = "fb " + (ok ? "ok" : "no");
  } else if (btn.matches("[data-quiz-answer]")) {
    if (w.dataset.quizBusy) return;
    const step = Number(w.dataset.quizStep || 0), q = b.fragen[step];
    const chosen = Number(btn.dataset.quizAnswer);
    if (chosen !== q.richtig) {
      btn.classList.remove("wrong"); void btn.offsetWidth; btn.classList.add("wrong");
      try { if (navigator.vibrate) navigator.vibrate(60); } catch (_) {}
    } else {
      w.querySelectorAll(".quiz-answer").forEach(x => { x.disabled = true; x.classList.toggle("correct", Number(x.dataset.quizAnswer) === q.richtig); x.classList.toggle("dim", Number(x.dataset.quizAnswer) !== q.richtig); });
      $(".quiz-next", w).hidden = false;
    }
  } else if (btn.matches("[data-date-choice]")) {
    const panel = btn.closest("[data-winter-date]");
    if (panel.dataset.confirmed === "true") return;
    panel.querySelectorAll("[data-date-choice]").forEach(x => x.classList.toggle("selected", x === btn));
    const date = b.dates.find(x => x.id === btn.dataset.dateChoice);
    const detail = $(".winter-date-detail", panel);
    detail.hidden = false;
    detail.innerHTML = `<div class="winter-detail-icon">${ico(date.icon)}</div><p class="winter-detail-kicker">${esc(b.detailLabel || "DIS USGWÄHLTE ERLEBNIS")}</p><h3>${esc(date.titel)}</h3><strong>${esc(date.name)}</strong><p>${esc(date.beschreibung)}</p>`;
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
    $(".winter-date-selected", result).textContent = date.name;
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
  } else if (a === "dob-start") {
    const g = btn.closest(".dob"), all = dobKarten(), idx = mix([...Array(all.length).keys()]).slice(0, 20);
    clearInterval(g._d && g._d.iv);
    const d = g._d = { r: [], i: 0, t: [], lock: false };
    for (let k = 0; k < 10; k++) { const A = all[idx[2 * k]], B = all[idx[2 * k + 1]]; d.r.push({ A: mix(A), B: mix(B), c: A.find((x) => B.includes(x)), la: dobLayout(), lb: dobLayout() }); }
    dobRunde(g, b);
  } else if (a === "dob-pick") {
    const g = btn.closest(".dob"), d = g._d, id = +btn.dataset.id;
    if (!d || d.lock) return;
    if (id === d.r[d.i].c) {
      d.lock = true; clearInterval(d.iv); d.t.push(Math.max(0, performance.now() - d.t0));
      g.querySelectorAll(`.dob-sym[data-id="${id}"]`).forEach((x) => x.classList.add("ok"));
      const pa = g.querySelector(".dob-prog i.a"); if (pa) pa.className = "f";
      setTimeout(() => { d.i++; if (d.i < d.r.length) dobRunde(g, b); else dobEnde(g, b); }, 650);
    } else { btn.classList.remove("falsch"); void btn.offsetWidth; btn.classList.add("falsch"); setTimeout(() => btn.classList.remove("falsch"), 450); }
  } else if (a === "dob-info") {
    const g = btn.closest(".dob");
    $(".dob-box", g).innerHTML = `<div class="dob-info"><p class="dob-ueb">${esc(b.infoTitel)}</p>${b.symbole.map((s) => `<div class="dob-it"><img src="${esc(s.bild)}" alt=""><div><b>${esc(s.name)}</b><span>${esc(s.text)}</span></div></div>`).join("")}<button type="button" class="dob-btn" data-act="dob-back">${esc(b.zurueck)}</button></div>`;
    $("#overlay").scrollTop = 0;
  } else if (a === "dob-back") {
    const g = btn.closest(".dob"); $(".dob-box", g).innerHTML = g._res || dobStart(b); $("#overlay").scrollTop = 0;
  } else if (a === "uw-enthuelle") {
    if (btn.classList.contains("auf")) return;
    btn.classList.add("auf");
    setTimeout(() => { const sc = $(".uw-schluss", btn.closest(".uw")); sc.hidden = false; sc.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 2900);
  } else if (a === "dg-zieh") {
    const g = btn.closest(".dg"); g._p = g._p || []; const n = b.zettel.length;
    const rest = b.zettel.map((_, i) => i).filter((i) => !g._p.includes(i));
    if (rest.length) {
      const i = rest[Math.floor(Math.random() * rest.length)]; g._p.push(i);
      const sl = g.querySelectorAll(".dg-slip:not(.raus)"), el = sl[Math.floor(Math.random() * sl.length)];
      if (el) { el.classList.add("raus"); setTimeout(() => el.remove(), 800); }
      const card = $(".dg-card", g); card.hidden = false; $("p", card).textContent = b.zettel[i];
      card.classList.remove("neu"); void card.offsetWidth; card.classList.add("neu");
      $(".dg-z", g).textContent = `${g._p.length} vo ${n} ${b.zaehler || "zoge"}`;
      if (g._p.length === n) { btn.hidden = true; $(".dg-end", g).hidden = false; }
    }
  } else if (a === "cap-check") {
    const g = btn.closest(".cap"); g._try = (g._try || 0) + 1;
    if (g._try < 3) {
      btn.style.left = "calc(100% - 42px)"; btn.style.top = g._try === 1 ? "6px" : "calc(100% - 36px)";
      capSay(g, b.dodge[g._try - 1]);
    } else {
      btn.style.left = "12px"; btn.style.top = "calc(50% - 15px)"; btn.classList.add("ok"); btn.disabled = true;
      capSay(g, b.dodge[2]); setTimeout(() => capStage(g, b, "slide"), 1200);
    }
  } else if (a === "cap-cell") {
    btn.classList.toggle("sel");
  } else if (a === "cap-ok") {
    const g = btn.closest(".cap"), f = b.fragen[g._q];
    const sel = [...g.querySelectorAll(".cap-cell.sel")].map((x) => +x.dataset.i);
    capSay(g, f.spinne !== undefined && sel.includes(f.spinne) ? f.treffer : f.falsch);
    g.querySelectorAll(".cap-cell").forEach((x) => x.classList.remove("sel")); btn.disabled = true;
    setTimeout(() => { g._q++; capStage(g, b, g._q < b.fragen.length ? "grid" : "slide"); }, 1800);
  } else if (a === "cap-skip") {
    capSay(btn.closest(".cap"), b.skipMsg || "");
  } else if (a === "cap-hilfe") {
    const g = btn.closest(".cap"); capSay(g, b.hilfe.msg); btn.disabled = true;
    setTimeout(() => capStage(g, b, "ergebnis"), 1500);
  } else if (a === "cap-weiter") {
    capStage(btn.closest(".cap"), b, "finale");
  } else if (a === "cap-star") {
    const g = btn.closest(".cap"), v = +btn.dataset.v, last = g._b === b.bilder.length - 1;
    g._r[g._b] = v;
    g.querySelectorAll(".cap-star").forEach((x) => { const on = +x.dataset.v <= v; x.classList.toggle("on", on); x.setAttribute("aria-checked", String(+x.dataset.v === v)); });
    if (last) capFin(g, b); else $(".cap-nextbtn", g).hidden = false;
  } else if (a === "cap-next") {
    const g = btn.closest(".cap"); g._b++; capBild(g, b); g.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (a === "anruf-ja") {
    const r = btn.closest(".anruf"), au = $("audio", r);
    r.classList.add("im-gespraech"); $(".anruf-sub", r).textContent = "0:00";
    const p = au.play();
    if (p && p.catch) p.catch(() => { r.classList.remove("im-gespraech"); $(".anruf-sub", r).textContent = r.dataset.sub; });
  } else if (a === "anruf-nein") {
    const r = btn.closest(".anruf");
    if (r.classList.contains("im-gespraech")) { $("audio", r).pause(); anrufEnde(r); }
    else { btn.classList.add("shake"); setTimeout(() => btn.classList.remove("shake"), 400); }
  } else if (a === "rec-toggle") {
    const au = $("audio", w);
    if (au.paused) { const p = au.play(); if (p && p.catch) p.catch(() => {}); } else au.pause();
  } else if (a === "duo-pick") {
    const g = btn.closest(".duo"), box = btn.closest(".duo-box"); g._i = g._i || 0; g._a = g._a || [];
    const f = b.fragen[g._i], gleich = btn.dataset.n === f.antwort;
    g._a[g._i] = btn.dataset.n;
    box.querySelectorAll(".duo-opt").forEach((x) => { x.disabled = true; if (x.dataset.n === f.antwort) x.classList.add("flo"); if (x === btn) x.classList.add("gewaehlt"); });
    const rs = $(".duo-res", box); rs.textContent = gleich ? b.gleich : b.nichtgleich; rs.className = "duo-res" + (gleich ? "" : " no");
    $(".duo-leg", box).hidden = false; $(".duo-next", box).hidden = false;
  } else if (a === "duo-next") {
    const g = btn.closest(".duo"), box = $(".duo-box", g); g._i = (g._i || 0) + 1;
    if (g._i < b.fragen.length) box.innerHTML = duoFrage(b, g._i);
    else {
      box.innerHTML = duoAuswertung(b, g._a);
      const st = loadA(); st[curN] = st[curN] || {}; st[curN].duo = g._a;
      try { localStorage.setItem(AK, JSON.stringify(st)); } catch (err) {}
    }
  } else if (a === "code-pick") {
    if (btn.textContent === b.richtig) {
      fb.textContent = b.ok || ""; fb.className = "fb ok big";
      w.querySelectorAll(".code-opt").forEach((x) => { x.disabled = true; });
      const st = loadA(); st[curN] = st[curN] || {}; st[curN].code = true;
      try { localStorage.setItem(AK, JSON.stringify(st)); } catch (err) {}
      setTimeout(() => { $("#mBody").classList.remove("gesperrt"); w.classList.add("fertig"); }, 1100);
    } else {
      fb.textContent = b.falsch || ""; fb.className = "fb no";
      btn.classList.add("shake"); setTimeout(() => btn.classList.remove("shake"), 400);
    }
  } else if (a === "erin-next") {
    const e = btn.closest(".erin"), nxt = [...e.querySelectorAll(".erin-item")].find((x) => x.hidden);
    if (nxt) { nxt.hidden = false; setTimeout(() => nxt.scrollIntoView({ behavior: "smooth", block: "nearest" }), 60); }
    if (![...e.querySelectorAll(".erin-item")].some((x) => x.hidden)) { btn.hidden = true; const wu = $("#mBody .wunsch"); if (wu) wu.hidden = false; }
  } else if (a === "wunsch-ok") {
    fb.textContent = b.danach || ""; fb.className = "fb ok big";
  } else if (a === "mem-flip") {
    const g = btn.closest(".mem");
    if (g._lock || btn.classList.contains("up")) return;
    btn.classList.add("up");
    const up = [...g.querySelectorAll(".mem-card.up:not(.done)")];
    if (up.length === 2) {
      g._lock = true; g._z = (g._z || 0) + 1; $(".mem-count span", g).textContent = g._z;
      if (up[0].dataset.pair === up[1].dataset.pair) {
        up.forEach((c) => c.classList.add("done"));
        const p = b.paare[+up[0].dataset.pair];
        $(".mem-cap", g).textContent = `${p.name} · ${p.ort}, ${p.datum}`;
        g._lock = false;
        if (g.querySelectorAll(".mem-card.done").length === g.querySelectorAll(".mem-card").length) $(".mem-win", g).hidden = false;
      } else setTimeout(() => { up.forEach((c) => c.classList.remove("up")); g._lock = false; }, 900);
    }
  } else if (a === "weg") {
    const wg = btn.closest(".weg"), bs = [...wg.querySelectorAll(".weg-btn")], i = bs.indexOf(btn);
    btn.disabled = true; btn.classList.add("offen"); btn.nextElementSibling.hidden = false;
    if (bs[i + 1]) bs[i + 1].disabled = false; else $(".weg-foto", wg).classList.add("auf");
  } else if (a === "award-next") {
    const list = btn.closest(".awards"), items = [...list.querySelectorAll(".award")];
    const i = items.findIndex((x) => x.hidden);
    if (i >= 0) {
      items[i].hidden = false; countUp(items[i]);
      setTimeout(() => items[i].scrollIntoView({ behavior: "smooth", block: "nearest" }), 60);
      if (i === items.length - 2 && list.dataset.finale) btn.textContent = list.dataset.finale;
      if (i === items.length - 1) { btn.hidden = true; $(".awards-schluss", list).hidden = false; }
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
      $(".quiz-answers", w).hidden = true;
      $(".quiz-next", w).hidden = true;
      $(".quiz-progress", w).hidden = true;
      const done = $(".quiz-complete", w);
      done.hidden = false;
      done.className = "quiz-complete";
      done.innerHTML = `<div class="qz-read">${esc(b.gelesen || "")}</div><p class="fb ok big">${nl(b.fertig || "Alles richtig! ♥")}</p>`;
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
    if (ok) {
      rows.forEach((x) => x.disabled = true); btn.disabled = true;
      unlockErin($("#mBody"), false);
      const st = loadA(); st[curN] = st[curN] || {}; st[curN].geloest = true;
      try { localStorage.setItem(AK, JSON.stringify(st)); } catch (err) {}
    }
  } else if (a === "hint") { fb.textContent = b.tipp || T.noTipp; fb.className = "fb"; }
  else if (a === "reveal") { fb.textContent = b.text; fb.className = "fb ok big"; btn.hidden = true; }
});
const mmss = (t) => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); };
["timeupdate", "loadedmetadata", "play", "pause", "ended"].forEach((ev) => $("#mBody").addEventListener(ev, (e) => {
  const au = e.target, r = au.closest && au.closest(".rec");
  if (!r || au.tagName !== "AUDIO") return;
  const an = !au.paused && !au.ended;
  r.classList.toggle("spielt", an);
  $(".rec-btn", r).textContent = an ? r.dataset.pause : r.dataset.knopf;
  if (au.duration) { $(".rec-seek", r).value = String(Math.round(au.currentTime / au.duration * 1000)); $(".rec-time", r).textContent = `${mmss(au.currentTime)} / ${mmss(au.duration)}`; }
  if (ev === "ended") $(".rec-end", r).hidden = false;
}, true));
$("#mBody").addEventListener("input", (e) => {
  if (!e.target.matches(".rec-seek")) return;
  const au = $("audio", e.target.closest(".rec")); if (au.duration) au.currentTime = (e.target.value / 1000) * au.duration;
});
["timeupdate", "ended"].forEach((ev) => $("#mBody").addEventListener(ev, (e) => {
  const au = e.target, r = au.closest && au.closest(".anruf");
  if (!r || au.tagName !== "AUDIO") return;
  if (ev === "timeupdate" && r.classList.contains("im-gespraech")) $(".anruf-sub", r).textContent = mmss(au.currentTime);
  if (ev === "ended") anrufEnde(r);
}, true));
$("#mBody").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    if (e.target.matches('[data-act="auf"]')) { e.preventDefault(); e.target.classList.add("auf"); }
    else if (e.target.matches('[data-act="uw-enthuelle"]')) { e.preventDefault(); e.target.click(); }
  }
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

(() => { let x0 = null, y0 = 0;
  $("#mBody").addEventListener("touchstart", (e) => { const st = e.target.closest(".cmc-stage"); if (!st) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  $("#mBody").addEventListener("touchend", (e) => {
    if (x0 === null) return; const st = e.target.closest(".cmc-stage"); const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (!st || Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    const btn = st.closest(".cmc").querySelector(dx < 0 ? '[data-act="cmc-next"]' : '[data-act="cmc-prev"]'); if (btn && !btn.disabled) btn.click();
  }, { passive: true });
})();

function sbAct(a, btn) {
  const sb = btn.closest(".sb"), b = cur.inhalt[btn.closest("[data-b]").dataset.b], n = +sb.dataset.n;
  let i = +sb.dataset.i;
  const q = (x) => sb.querySelector(x);
  if (a === "sb-falsch") {
    btn.classList.remove("wackel"); void btn.offsetWidth; btn.classList.add("wackel");
    const h = q(".sb-hinweis"); h.hidden = false; h.classList.remove("zeig"); void h.offsetWidth; h.classList.add("zeig"); clearTimeout(sb._ht); sb._ht = setTimeout(() => { h.hidden = true; h.classList.remove("zeig"); }, 2600);
    return;
  }
  if (a === "sb-stock") {
    if (i >= n || sb.classList.contains("win")) return;
    q(".sb-gz").textContent = i + 1; q(".sb-gz.u").textContent = i + 1; q(".sb-gt").innerHTML = nl(b.karten[i].text);
    q(".sb-lese").hidden = false; return;
  }
  q(".sb-lese").hidden = true;
  const slot = q(".sb-slot"); slot.classList.add("belegt"); slot.firstElementChild.textContent = i + 1;
  slot.classList.remove("pop"); void slot.offsetWidth; slot.classList.add("pop");
  i++; sb.dataset.i = i;
  const st = q(".sb-stock");
  if (i < n) { st.querySelector("i").textContent = i + 1; st.querySelector("b").textContent = n - i; return; }
  st.classList.add("leer"); st.querySelector("i").textContent = ""; st.querySelector("b").textContent = "0";
  sb.classList.add("win");
  const kf = q(".sb-konf"), cols = ["#b8934a", "#8b2f3c", "#4a7a54", "#f0cf80", "#fffaf0"];
  for (let k = 0; k < 46; k++) { const p = document.createElement("span"); p.textContent = k % 4 === 0 ? "♥" : ""; p.style.cssText = `left:${Math.random() * 100}%;background:${k % 4 === 0 ? "transparent" : cols[k % cols.length]};color:#c0392b;animation-delay:${Math.random() * 0.9}s;animation-duration:${1.8 + Math.random() * 1.4}s`; p.addEventListener("animationend", () => p.remove()); kf.appendChild(p); }
  setTimeout(() => { kf.innerHTML = ""; }, 5000);
  setTimeout(() => { slot.classList.add("weg"); const w = q(".sb-win"); w.hidden = false; }, 1100);
  setTimeout(() => { const br = q(".sb-brief"); br.hidden = false; br.scrollIntoView({ behavior: "smooth", block: "start" }); }, 3600);
}

const FINICONS = {"hallo": "<g class='k'><rect x='13' y='9' width='6' height='22' rx='3'/><rect x='20.500' y='6' width='6' height='25' rx='3'/><rect x='28' y='9' width='6' height='22' rx='3'/><rect x='35.500' y='14' width='6' height='17' rx='3'/><rect x='4' y='27' width='6' height='14' rx='3' transform='rotate(-38 7 34)'/><path d='M13 27H41.500V32Q41.500 42 31 42H24Q14 42 13 33Z'/></g><path d='M5 15q-2 4 0 8M1 13q-3 6 0 12'/>", "tier": "<path d='M24 24c-6 0-11 5-11 9 0 3 3 5 6 4 2-.8 3.500-1.500 5-1.500s3 .7 5 1.500c3 1 6-1 6-4 0-4-5-9-11-9z'/><ellipse cx='11' cy='20' rx='3.200' ry='4.200' transform='rotate(-15 11 20)'/><ellipse cx='19' cy='11' rx='3.200' ry='4.600'/><ellipse cx='29' cy='11' rx='3.200' ry='4.600'/><ellipse cx='37' cy='20' rx='3.200' ry='4.200' transform='rotate(15 37 20)'/>", "gutschein": "<path d='M5 13H43V20A4 4 0 0 0 43 28V35H5V28A4 4 0 0 0 5 20Z'/><path d='M31 16V32' stroke-dasharray='2.500 3'/><path d='M13 22h10M13 27h7'/>", "schloss": "<rect x='10' y='22' width='28' height='19' rx='4'/><path d='M16 22v-6a8 8 0 0 1 16 0v6'/><circle cx='24' cy='30.500' r='2.600'/><path d='M24 33v4'/>", "telefon": "<path d='M12 8l5-1.500 4.500 9.500-4 3a24 24 0 0 0 10 10l3-4 9.500 4.500L39 36c-.8 3-3 5-6 5C20 41 7 28 7 15c0-3 2-5.500 5-7z'/>", "muetze": "<path d='M11 34C12 17 21 9 33 10c1 8 3 16 5 24z'/><rect x='8' y='34' width='34' height='7' rx='3.500'/><circle cx='34' cy='9' r='4'/>", "herz": "<path d='M24 40C9 29 6 19 11.500 13.500 16 9.500 21.500 12 24 16.500 26.500 12 32 9.500 36.500 13.500 42 19 39 29 24 40z'/>", "flocke": "<g id='fl-a'><path d='M24 6V42M24 12l-4-4M24 12l4-4M24 36l-4 4M24 36l4 4'/></g><use href='#fl-a' transform='rotate(60 24 24)'/><use href='#fl-a' transform='rotate(120 24 24)'/>", "chat": "<path d='M9 10H39a4 4 0 0 1 4 4V28a4 4 0 0 1-4 4H23l-9 8V32H9a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z'/><circle cx='15' cy='21' r='1.300'/><circle cx='24' cy='21' r='1.300'/><circle cx='33' cy='21' r='1.300'/>", "kamera": "<rect x='5' y='15' width='38' height='25' rx='4'/><path d='M16 15l3-5h10l3 5'/><circle cx='24' cy='27.500' r='7.500'/><circle cx='24' cy='27.500' r='3'/>", "buch": "<path d='M24 13C18 8 10 8 5 10v27c5-2 13-2 19 2 6-4 14-4 19-2V10c-5-2-13-2-19 3zM24 13v26'/>", "handschlag": "<rect x='2' y='15' width='7' height='19' rx='2'/><rect x='39' y='15' width='7' height='19' rx='2'/><path d='M9 17L18 14H26L30 16L39 17V31L35 33L29 38Q27 40 25 38L22 36Q19 38 16.500 36L9 31Z'/><path d='M18 14L29 23M30 21L24 27M26 25L21 30'/>", "platte": "<circle cx='24' cy='24' r='18'/><circle cx='24' cy='24' r='6'/><circle cx='24' cy='24' r='1.200'/><path d='M12 24a12 12 0 0 1 12-12M36 24a12 12 0 0 1-12 12' opacity='.7'/>", "haende": "<path d='M24 5C21 8 17.500 13 17.500 20V35H30.500V20C30.500 13 27 8 24 5Z'/><path d='M24 9V35M17.500 26L13 28M30.500 26L35 28'/><rect x='14' y='35' width='20' height='7' rx='2.500'/><path d='M8 12L5 9M40 12L43 9'/>", "balken": "<rect x='7' y='27' width='9' height='14'/><rect x='19.500' y='19' width='9' height='22'/><rect x='32' y='9' width='9' height='32'/><path d='M4 43H44'/>", "wut": "<circle cx='24' cy='24' r='18'/><path d='M12 15l9 4M36 15l-9 4'/><circle cx='17' cy='25' r='1.400'/><circle cx='31' cy='25' r='1.400'/><path d='M16 35q8-7 16 0'/>", "brief": "<rect x='5' y='11' width='38' height='27' rx='4'/><path d='M6 13l18 14L42 13'/>", "brille": "<g transform='translate(0 5) scale(.88)'><path d='M8 15H40Q43 15 43 18V27Q43 35 35.500 35H31L28 29.500H20L17 35H12.500Q5 35 5 27V18Q5 15 8 15Z'/><path d='M24 15V29'/></g><path d='M37.500 21H41V9Q41 6 44 6H46'/>", "brett": "<circle cx='24' cy='12' r='5.500'/><path d='M17.500 20H30.500M20.500 20Q20.500 29 16 34H32Q27.500 29 27.500 20'/><rect x='12' y='34' width='24' height='7' rx='2'/>", "kassette": "<rect x='4' y='11' width='40' height='26' rx='3.500'/><rect x='9' y='15' width='30' height='10' rx='2'/><path d='M15 37l3-7h12l3 7'/><circle cx='18' cy='20' r='2.600'/><circle cx='30' cy='20' r='2.600'/>", "schuh": "<path d='M12 7H23V19C23 23 26 24 30 25C37 27 41 29 41 33V37H9V7Z'/><path d='M9 41H41M23 12h-4M23 16h-4'/>", "pokal": "<path d='M15 7H33V20A9 9 0 0 1 15 20Z'/><path d='M15 11H8V15A7 7 0 0 0 15 22M33 11H40V15A7 7 0 0 1 33 22M24 29V35'/><rect x='15' y='35' width='18' height='6' rx='1.500'/>", "karten": "<g class='k'><rect x='13' y='9' width='20' height='29' rx='3' transform='rotate(-16 24 40)'/><rect x='13' y='9' width='20' height='29' rx='3' transform='rotate(16 24 40)'/><rect x='14' y='9' width='20' height='29' rx='3'/></g><path d='M24 31C18.500 27 17.500 23 19.500 21 21.500 19.500 23.500 21 24 22.500 24.500 21 26.500 19.500 28.500 21 30.500 23 29.500 27 24 31z' class='f'/>", "affe": "<g class='k'><circle cx='9.500' cy='24' r='5'/><circle cx='38.500' cy='24' r='5'/><circle cx='24' cy='23' r='14'/></g><path d='M24 21.500C20 17 12.500 21 14 28C15 34 20 38 24 38C28 38 33 34 34 28C35.500 21 28 17 24 21.500Z'/><circle cx='19.500' cy='24' r='1.200' class='f'/><circle cx='28.500' cy='24' r='1.200' class='f'/><circle cx='22' cy='29' r='.900' class='f'/><circle cx='26' cy='29' r='.900' class='f'/><path d='M20 33q4 3 8 0'/>", "glas": "<rect x='14' y='6' width='20' height='6' rx='2'/><path d='M15 12V14Q10 18 10 24V38Q10 42 14 42H34Q38 42 38 38V24Q38 18 33 14V12'/><path class='f' d='M24 37C16.500 31.500 15.500 27 18.500 24.500 21 23 23.500 24 24 26.500 24.500 24 27 23 29.500 24.500 32.500 27 31.500 31.500 24 37Z'/>", "wegweiser": "<path d='M24 5V43M17 43H31'/><path d='M24 9H37L42 14L37 19H24Z'/><path d='M24 24H11L6 29L11 34H24Z'/>"};
function finAct(a, btn) {
  const f = btn.closest(".fin"), b = cur.inhalt[btn.closest("[data-b]").dataset.b], q = (x) => f.querySelector(x);
  const fr = b.fragen || [], wort = b.wort || "";
  const frage = () => {
    const i = +f.dataset.i || 0, fq = fr[i];
    q(".fin-q").textContent = fq.frage;
    q(".fin-antw").innerHTML = shuffle(fq.antworten.map((t, k) => ({ t, k }))).map((x) => `<button type="button" class="fin-a" data-act="fin-ant" data-k="${x.k}">${esc(x.t)}</button>`).join("");
  };
  if (a === "fin-start") {
    const p = q(".fin-pop"); p.querySelector("p").textContent = btn.dataset.w === "ja" ? (b.popJa || "") : (b.popNei || ""); p.hidden = false; return;
  }
  if (a === "fin-los") {
    q(".fin-start").hidden = true; q(".fin-quiz").hidden = false; f.dataset.i = 0;
    let L; do { L = shuffle(wort.split("")); } while (L.join("") === wort);
    f._L = L; f._R = shuffle(L.map((_, k) => k)); f._pos = 0; frage(); return;
  }
  if (a === "fin-ant") {
    const i = +f.dataset.i || 0, fq = fr[i];
    if (+btn.dataset.k !== (fq.richtig || 0)) {
      btn.classList.remove("wackel"); void btn.offsetWidth; btn.classList.add("wackel", "falsch");
      const t = q(".fin-tipp"); t.textContent = fq.tipp || ""; t.hidden = !fq.tipp; clearTimeout(f._t); f._t = setTimeout(() => { t.hidden = true; }, 3000);
      return;
    }
    btn.classList.add("richtig"); f.querySelectorAll(".fin-a").forEach((x) => { x.disabled = true; });
    q(".fin-tipp").hidden = true;
    const kk = q(".fin-kacheln").children[f._R[i]]; if (kk) { kk.textContent = f._L[f._R[i]]; kk.classList.add("da"); }
    f.dataset.i = i + 1;
    setTimeout(() => {
      if (i + 1 < fr.length) return frage();
      q(".fin-q").hidden = true; q(".fin-antw").hidden = true; q(".fin-reakt").hidden = true;
      q(".fin-wort").hidden = false; q(".fin-ord").hidden = false;
      [...q(".fin-kacheln").children].forEach((x) => { x.disabled = false; x.classList.add("aktiv"); });
    }, 900);
    return;
  }
  if (a === "fin-kachel") {
    const k = [...btn.parentElement.children].indexOf(btn), pos = f._pos || 0;
    if (btn.disabled || btn.classList.contains("weg")) return;
    if (f._L[k] !== wort[pos]) { btn.classList.remove("wackel"); void btn.offsetWidth; btn.classList.add("wackel"); return; }
    const sl = q(".fin-wort").children[pos]; sl.textContent = wort[pos]; sl.classList.add("da");
    btn.classList.add("weg"); btn.disabled = true; f._pos = pos + 1;
    if (f._pos >= wort.length) {
      try { if (!H.test) localStorage.setItem(KEY + "-finale", "1"); } catch (e) {}
      setTimeout(() => { q(".fin-quiz").hidden = true; const bm = q(".fin-baum"); bm.hidden = false; bm.classList.add("neu"); bm.scrollIntoView({ block: "start" }); }, 1100);
    }
    return;
  }
  if (a === "fin-kugel") {
    const n = +btn.dataset.n;
    if (btn.classList.contains("an") || frei(n)) return show(n, null);
    const t = btn.closest(".fin-baum").querySelector(".fin-sterntext"); t.textContent = "Dis Türli wartet no …"; return;
  }
  if (a === "fin-stern") {
    const bm = q(".fin-baum"); if (bm.classList.contains("licht")) return;
    bm.classList.add("licht"); btn.classList.remove("blink");
    q(".fin-sterntext").hidden = true; q(".fin-satz").hidden = false;
    const sn = q(".fin-schnee");
    for (let k = 0; k < 40; k++) { const p = document.createElement("span"); p.textContent = "❄"; p.style.cssText = `left:${Math.random() * 100}%;font-size:${10 + Math.random() * 12}px;animation-delay:${Math.random() * 2}s;animation-duration:${3 + Math.random() * 3}s`; sn.appendChild(p); }
    setTimeout(() => { const g = q(".fin-gift"); g.hidden = false; g.classList.add("zeig"); }, 1800);
    return;
  }
  if (a === "fin-gift") {
    if (btn.classList.contains("offen")) return;
    btn.classList.add("offen"); btn.classList.remove("zeig");
    for (let k = 0; k < 16; k++) { const p = document.createElement("span"); p.className = "fin-funke"; p.textContent = k % 3 ? "✦" : "♥"; p.style.cssText = `--x:${Math.round((Math.random() - 0.5) * 220)}px;--y:${-60 - Math.round(Math.random() * 120)}px;animation-delay:${(0.3 + Math.random() * 0.4).toFixed(2)}s`; btn.appendChild(p); setTimeout(() => p.remove(), 2600); }
    setTimeout(() => { const g = q(".fin-gifttext"); g.hidden = false; g.classList.add("zeig"); g.scrollIntoView({ behavior: "smooth", block: "center" }); }, 1100);
  }
}
