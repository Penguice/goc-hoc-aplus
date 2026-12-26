// Interactive isometric scenes: <div class="scene wide" data-scene="dhcp"></div>, data in data-scenes.js (window.SCENES).
// Load order: data-scenes.js, scene.js, then abbr-data.js / abbr.js (scene.js exposes this page's scenes as SCENE_DECKS
// so that the abbreviation table covers them).
//
// scene = { title, hint, hud: [[key, label, start]], nodes: { id: [kind, col, row, label, sub, tip, {glyph, c}] },
//           links: ["a-b" (cable), "a~b" (wireless)], steps: [...] }
//   col/row are screen-like: one col = 88 units to the right, one row = 44 units down. Keep plates 2 cols or 3 rows apart.
// step  = { t: title, h: html, f: "ids to zoom on", s: {set at start}, m: [[path, text, kind]], e: {set after the moves}, d: {hud} ,
//           q: [english, vietnamese], a: "node id" }   // q/a = the learner answers by clicking the object
//   s/e values: "state|sub". State: on ok bad off gone, "-" clears it. "|sub" changes only the second line.
//   path "pc>sw>dhcp"; a leading "+" runs together with the previous move; kind: ok | bad | drop (is refused at the end).
// State is cumulative, so any step can be opened directly.
window.Scene = (function () {
  const U = 44, NS = "http://www.w3.org/2000/svg";
  const iso = (x, y, z = 0) => [(x - y) * U, (x + y) * U / 2 - z * U];
  const P = (...pts) => pts.map((p) => iso(...p).map((n) => n.toFixed(1)).join(",")).join(" ");
  const poly = (pts, c, sh = 0, extra = "") => `<polygon points="${P(...pts)}" class="sf sh${sh}" style="--c:var(--s-${c})" ${extra}/>`;
  // box centred on (0,0): x from -w/2, y from -d/2 (moved by ox, oy), standing on z
  function box(w, d, h, c, z = 0, ox = 0, oy = 0) {
    const a = ox - w / 2, b = ox + w / 2, e = oy - d / 2, f = oy + d / 2, t = z + h;
    return poly([[a, f, z], [b, f, z], [b, f, t], [a, f, t]], c, 1) + poly([[b, f, z], [b, e, z], [b, e, t], [b, f, t]], c, 2) +
      poly([[a, e, t], [b, e, t], [b, f, t], [a, f, t]], c, 0);
  }
  // rectangle on the front-left face of a box (y = f): x from..to, z from..to
  const onL = (x1, x2, z1, z2, f, c, extra) => poly([[x1, f, z1], [x2, f, z1], [x2, f, z2], [x1, f, z2]], c, 0, extra);
  const at = (x, y, z) => { const [a, b] = iso(x, y, z); return `cx="${a.toFixed(1)}" cy="${b.toFixed(1)}"`; };
  const topText = (t, z, size) => { const [a, b] = iso(0, 0, z); return `<text class="glyph" transform="matrix(.87,.435,-.87,.435,${a},${b})" text-anchor="middle" dominant-baseline="central" font-size="${size}">${t}</text>`; };
  const line = (pts, cls = "sl") => `<polyline points="${P(...pts)}" class="${cls}"/>`;
  function cyl(r, h, c, z = 0) {
    const rx = r * U * 1.414, ry = rx / 2, y0 = -z * U, y1 = y0 - h * U;
    return `<path class="sf sh1" style="--c:var(--s-${c})" d="M${-rx} ${y1} V${y0} A${rx} ${ry} 0 0 0 ${rx} ${y0} V${y1} Z"/><ellipse class="sf sh0" style="--c:var(--s-${c})" cx="0" cy="${y1}" rx="${rx}" ry="${ry}"/>`;
  }

  const Z = 0.16;   // top of the plate
  const K = {
    pc: () => box(1.15, .8, .08, "grey", Z, 0, .12) + onLKeys() + box(1.15, .06, .78, "dark", Z + .08, 0, -.3) + onL(-.5, .5, Z + .16, Z + .78, -.268, "screen") + onL(-.42, .1, Z + .58, Z + .66, -.266, "blue") + onL(-.42, .3, Z + .42, Z + .48, -.266, "line"),
    monitor: () => box(.5, .4, .05, "grey", Z) + box(.1, .1, .3, "grey", Z + .05) + box(1.3, .08, .85, "dark", Z + .28) + onL(-.58, .58, Z + .35, Z + 1.06, .042, "screen") + onL(-.48, .2, Z + .8, Z + .9, .044, "blue"),
    phone: () => box(.5, .09, .95, "dark", Z) + onL(-.2, .2, Z + .1, Z + .85, .047, "screen") + onL(-.14, .14, Z + .5, Z + .7, .049, "blue"),
    server: (o) => box(.85, .8, 1.35, o.c || "dark", Z) + [.2, .52, .84, 1.16].map((z) => onL(-.35, .35, Z + z - .1, Z + z + .1, .402, "steel") + `<circle ${at(.24, .404, Z + z)} r="2.4" class="led"/>`).join(""),
    nas: () => box(1.05, .7, .7, "grey", Z) + [-.33, 0, .33].map((x) => onL(x - .13, x + .13, Z + .12, Z + .58, .352, "dark") + `<circle ${at(x, .354, Z + .2)} r="2" class="led"/>`).join(""),
    router: () => line([[-.4, -.25, Z + .2], [-.4, -.25, Z + 1]], "ant") + line([[.4, -.25, Z + .2], [.4, -.25, Z + 1]], "ant") + box(1.15, .75, .24, "dark", Z) + [-.35, -.15, .05, .25].map((x) => `<circle ${at(x, .377, Z + .12)} r="2.4" class="led"/>`).join(""),
    switch: () => box(1.4, .7, .28, "blue", Z) + [-.5, -.28, -.06, .16, .38].map((x) => onL(x - .08, x + .08, Z + .08, Z + .2, .352, "dark")).join(""),
    firewall: () => box(1.3, .3, .95, "red", Z) + [.24, .48, .72].map((z) => line([[-.65, .152, Z + z], [.65, .152, Z + z]])).join("") + [[-.3, 0], [.25, 0], [-.05, .24], [.45, .24], [-.3, .48], [.25, .48], [-.05, .72], [.45, .72]].map(([x, z]) => line([[x, .152, Z + z], [x, .152, Z + z + .24]])).join(""),
    cloud: () => `<path class="sf cloud" d="M-46 -8 a20 20 0 0 1 4 -39 a29 29 0 0 1 54 -9 a23 23 0 0 1 33 20 a15 15 0 0 1 -2 28 Z"/><g class="sl2"><circle cx="0" cy="-30" r="13"/><ellipse cx="0" cy="-30" rx="5.5" ry="13"/><path d="M-13 -30 H13"/></g>`,
    disk: (o) => [0, .3, .6].map((z) => cyl(.42, .24, o.c || "grey", Z + z)).join(""),
    chip: (o) => [-.4, -.2, 0, .2, .4].map((x) => line([[x, .5, Z + .06], [x, .64, Z]], "pin") + line([[.5, x, Z + .06], [.64, x, Z]], "pin")).join("") + box(1.05, 1.05, .14, "dark", Z) + box(.72, .72, .1, "steel", Z + .14) + topText(o.glyph || "CPU", Z + .24, 17),
    ram: () => box(1.4, .08, .56, "green", Z) + [-.5, -.17, .17, .5].map((x) => onL(x - .12, x + .12, Z + .2, Z + .46, .042, "dark")).join("") + onL(-.66, .66, Z, Z + .08, .042, "yellow"),
    psu: () => box(1.05, .9, .6, "dark", Z) + `<ellipse ${at(0, 0, Z + .6)} rx="38" ry="19" class="sl2"/><ellipse ${at(0, 0, Z + .6)} rx="20" ry="10" class="sl2"/>`,
    gpu: () => box(1.45, .3, .6, "dark", Z + .06) + onL(-.6, .5, Z, Z + .08, .152, "yellow") + [-.35, .35].map((x) => { const [a, b] = iso(x, .154, Z + .37); return `<g transform="matrix(1,.5,0,1,${a},${b})"><circle r="11" class="sf sh1" style="--c:var(--s-steel)"/><circle r="3.5" class="hole"/><path class="sl2" d="M0 -10 V10 M-10 0 H10"/></g>`; }).join(""),
    fan: () => box(1, 1, .5, "steel", Z) + `<ellipse ${at(0, 0, Z + .5)} rx="38" ry="19" class="sf sh1" style="--c:var(--s-dark)"/><g class="spin-iso"><path class="blade" d="M0 0 C10 -26 26 -22 26 -8 Z M0 0 C-10 26 -26 22 -26 8 Z M0 0 C26 10 22 26 8 26 Z M0 0 C-26 -10 -22 -26 -8 -26 Z"/></g>`,
    printer: (o) => box(.7, .05, .5, "paper", Z + .5, 0, -.25) + box(1.15, .85, .52, o.c || "grey", Z) + onL(-.4, .4, Z + .2, Z + .28, .427, "dark") + poly([[-.32, .43, Z + .22], [.32, .43, Z + .22], [.32, .8, Z + .06], [-.32, .8, Z + .06]], "paper") + onL(.28, .48, Z + .36, Z + .46, .427, "blue"),
    outlet: () => box(.95, .12, .95, "paper", Z) + `<circle ${at(-.17, .062, Z + .5)} r="4.5" class="hole"/><circle ${at(.17, .062, Z + .5)} r="4.5" class="hole"/>`,
    battery: () => cyl(.42, .14, "steel", Z) + topText("+", Z + .14, 30),
    usb: () => box(.9, .4, .2, "blue", Z, -.1) + box(.3, .28, .12, "steel", Z + .04, .5),
    doc: (o) => box(.8, .07, 1, o.c || "paper", Z) + [.8, .64, .48, .32].map((z, i) => onL(-.28, i % 2 ? .1 : .28, Z + z - .03, Z + z + .03, .037, "line")).join(""),
    lock: () => { const [x, y] = iso(0, 0, Z + .5); return `<path class="shackle" d="M${x - 15} ${y} v-16 a15 15 0 0 1 30 0 v16"/>` + box(.8, .45, .58, "yellow", Z) + `<circle ${at(0, .227, Z + .3)} r="4.5" class="hole"/>`; },
    block: (o) => box(1.05, 1.05, .5, o.c || "sand", Z) + topText(o.glyph || "", Z + .5, (o.glyph || "").length > 3 ? 17 : 24),
    ap: () => cyl(.45, .16, "paper", Z) + `<g class="waves"><path d="M-14 -34 a20 20 0 0 1 28 0"/><path d="M-24 -44 a34 34 0 0 1 48 0"/><path d="M-34 -54 a48 48 0 0 1 68 0"/></g>`,
    wall: () => box(1.5, .3, 1.15, "sand", Z) + [.38, .76].map((z) => line([[-.75, .152, Z + z], [.75, .152, Z + z]])).join(""),
    oven: () => box(1.2, .75, .7, "grey", Z) + onL(-.5, .25, Z + .12, Z + .58, .377, "dark") + `<circle ${at(.43, .378, Z + .45)} r="4" class="hole"/>`,
    person: (o) => body(o.c || "blue"),
    thief: () => body("dark") + `<rect x="-11" y="-63" width="22" height="7" rx="3" class="mask"/><path class="hat" d="M-17 -67 h34 l-6 -3 l-3 -11 h-16 l-3 11 z"/>`,
    bug: () => `<g class="bug"><path d="M-22 -14 l-14 6 M-24 -26 h-15 M-20 -38 l-12 -9 M22 -14 l14 6 M24 -26 h15 M20 -38 l12 -9 M-7 -46 l-6 -11 M7 -46 l6 -11"/><ellipse cx="0" cy="-26" rx="23" ry="21"/><path d="M0 -46 V-5"/><circle cx="-8" cy="-36" r="3"/><circle cx="8" cy="-36" r="3"/></g>`
  };
  function onLKeys() { return [-.05, .12, .29].map((y) => line([[-.45, y, Z + .082], [.45, y, Z + .082]])).join(""); }
  const body = (c) => `<path class="sf sh1" style="--c:var(--s-${c})" d="M-19 -6 v-22 a19 17 0 0 1 38 0 v22 a19 8 0 0 1 -38 0 Z"/><circle class="sf skin" cx="0" cy="-57" r="14"/>`;

  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ruler = document.createElement("canvas").getContext("2d");

  function mount(el) {
    const S = window.SCENES && window.SCENES[el.dataset.scene];
    if (window.I18N) I18N.deep(S);
    if (!S) { el.textContent = "[missing scene: " + el.dataset.scene + "]"; return; }
    const ids = Object.keys(S.nodes), links = S.links || [], last = S.steps.length - 1;
    const solved = new Set();
    let vs = 1;                                             // phones: rows further apart, so labels do not cover the row below
    const pos = (n) => [n[1] * U * 2, n[2] * U * vs];
    let cur = 0, run = 0, auto = false, cam = null, k = 1, seen = false;

    el.innerHTML = `<div class="sc-head"><p class="sc-kick">▶ Hình động · ${S.steps.length} bước</p><span class="sc-play"><button type="button" data-b="replay" title="Xem lại bước này" aria-label="Xem lại bước này">↻</button><button type="button" data-b="auto"></button></span><p class="sc-title">${S.title}</p><p class="sc-hint">${S.hint || "Bấm <b>Tiếp</b> để đi từng bước. Bấm vào một vật để xem nó là gì."}</p></div>
      <div class="sc-main"><div class="sc-stage"><svg role="group" aria-label="${esc(S.title.replace(/<[^>]+>/g, ""))}"></svg></div>
      <div class="sc-nav"><button type="button" class="sc-back" data-b="back" aria-label="Bước trước">←</button><button type="button" class="sc-next" data-b="next"></button></div>
      <div class="sc-panel"><div class="sc-dots">${S.steps.map((s, i) => `<button type="button" data-i="${i}" aria-label="Bước ${i + 1}: ${esc(s.t)}">${i + 1}</button>`).join("")}</div>
      ${S.hud ? `<dl class="sc-hud">${S.hud.map(([key, l]) => `<div data-h="${key}"><dt>${l}</dt><dd></dd></div>`).join("")}</dl>` : ""}
      <div class="sc-text" aria-live="polite"></div><p class="sc-tip" hidden></p></div></div>`;
    const $ = (q) => el.querySelector(q), svg = $("svg"), stage = $(".sc-stage"), textBox = $(".sc-text"), tip = $(".sc-tip");

    const lk = links.map((l) => { const [a, b] = l.split(/[-~]/); return { id: l, a, b, air: l.includes("~") }; });
    const xs = ids.map((i) => pos(S.nodes[i])[0]), ys = ids.map((i) => pos(S.nodes[i])[1]);
    let grid = "";
    const gx = Math.min(...xs) - 500, gX = Math.max(...xs) + 500, gy = Math.min(...ys) - 400, gY = Math.max(...ys) + 400;
    for (let c = Math.floor((gx - 2 * gY) / 88) * 88; c < gX - 2 * gy; c += 88) grid += `M${c + 2 * gy} ${gy}L${c + 2 * gY} ${gY}`;
    for (let c = Math.floor((gx + 2 * gy) / 88) * 88; c < gX + 2 * gY; c += 88) grid += `M${c - 2 * gy} ${gy}L${c - 2 * gY} ${gY}`;
    svg.innerHTML = `<path class="sc-grid" d="${grid}"/>` +
      lk.map((l) => { const [x1, y1] = pos(S.nodes[l.a]), [x2, y2] = pos(S.nodes[l.b]); return `<line class="lk${l.air ? " air" : ""}" data-l="${l.id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }).join("") +
      [...ids].sort((a, b) => S.nodes[a][2] - S.nodes[b][2]).map((id) => {
        const n = S.nodes[id], [x, y] = pos(n), o = n[6] || {};
        return `<g class="nd" data-n="${id}" transform="translate(${x} ${y})" tabindex="0" role="button" aria-label="${esc(n[3])}"><g class="in"><g class="plate">${box(1.66, 1.66, .16, "plate")}</g>${K[n[0]](o)}</g></g>`;
      }).join("") +
      ids.map((id) => { const [x, y] = pos(S.nodes[id]); return `<g class="lb" data-t="${id}" transform="translate(${x} ${y + 40})"><text class="l1"></text><text class="l2"></text></g><g class="bg" data-g="${id}" transform="translate(${x + 40} ${y - 42})"><g class="bgi"><circle r="11"/><text dy=".36em"></text></g></g>`; }).join("") +
      `<g class="toks"></g>`;
    const nodeEl = {}, lbEl = {}, bgEl = {};
    ids.forEach((i) => { nodeEl[i] = svg.querySelector(`[data-n="${i}"]`); lbEl[i] = svg.querySelector(`[data-t="${i}"]`); bgEl[i] = svg.querySelector(`[data-g="${i}"]`); });
    const toks = $(".toks"), subNow = {};

    // ---------- state ----------
    function stateAt(i, withEnd) {
      const st = {}, sub = {}, hud = {};
      ids.forEach((id) => { sub[id] = S.nodes[id][4] || ""; });
      (S.hud || []).forEach(([key, , v]) => { hud[key] = v; });
      const put = (o) => Object.entries(o || {}).forEach(([id, v]) => { const [a, b] = v.split("|"); if (a) st[id] = a === "-" ? "" : a; if (b != null) sub[id] = b; });
      put(S.start);
      for (let j = 0; j <= i; j++) { put(S.steps[j].s); if (j < i || withEnd) { put(S.steps[j].e); Object.assign(hud, S.steps[j].d); } }
      return { st, sub, hud };
    }
    function paint(withEnd) {
      const { st, sub, hud } = stateAt(cur, withEnd), step = S.steps[cur];
      const f = step.f ? step.f.split(" ") : null, asking = step.q && !solved.has(cur);
      ids.forEach((id) => {
        const s = st[id] || "", dim = f && !f.includes(id);
        nodeEl[id].setAttribute("class", `nd ${s}${dim ? " dim" : ""}${asking && s !== "gone" ? " ask" : ""}`);
        nodeEl[id].setAttribute("tabindex", s === "gone" ? "-1" : "0");
        lbEl[id].setAttribute("class", `lb ${s}${dim ? " dim" : ""}`);
        subNow[id] = sub[id];
        bgEl[id].setAttribute("class", `bg ${s}${dim ? " dim" : ""}`);
        bgEl[id].querySelector("text").textContent = s === "ok" ? "✓" : s === "bad" ? "✕" : "";
      });
      lk.forEach((l) => {
        const s = st[l.id] || (st[l.a] === "gone" || st[l.b] === "gone" ? "gone" : "");
        svg.querySelector(`[data-l="${l.id}"]`).setAttribute("class", `lk${l.air ? " air" : ""} ${s}`);
      });
      (S.hud || []).forEach(([key]) => {
        const d = el.querySelector(`[data-h="${key}"]`), dd = d.lastElementChild, v = String(hud[key]);
        if (dd.textContent !== v) { dd.textContent = v; d.classList.remove("flash"); void d.offsetWidth; d.classList.add("flash"); }
      });
      labels();
    }

    // phones: the drawing takes the height its objects need, or what the words of this step leave; head + drawing + words + buttons = one screen
    const size = (v) => { const X = ids.map((id) => S.nodes[id][1] * U * 2), Y = ids.map((id) => S.nodes[id][2] * U), rows = Math.max(...Y) - Math.min(...Y), s = Math.min(1.75, (stage.clientWidth || 360) / (Math.max(...X) - Math.min(...X) + 168)); return { s, rows, h: (rows * v + 134) * s + 68 }; };
    function fitScene() {
      const H = (window.fitHeight || (() => 0))(), panel = $(".sc-panel"); panel.style.minHeight = textBox.style.maxHeight = ""; panel.classList.remove("roll");
      if (!H || !el.offsetWidth) { stage.style.height = ""; el.style.removeProperty("--own"); return place(); }
      const rest = el.offsetHeight - stage.offsetHeight, h = Math.round(Math.max(215, Math.min(size(1.5).h, H - rest)));
      if (h + rest > H + 1) { textBox.style.maxHeight = Math.max(80, textBox.offsetHeight - (h + rest - H)) + "px"; panel.classList.add("roll"); textBox.scrollTop = 0; }
      stage.style.height = h + "px"; el.style.setProperty("--own", "1"); panel.style.minHeight = Math.max(0, H - h - rest + panel.offsetHeight) + "px"; place();
    }
    function place() {
      const w = stage.clientWidth || 600, own = parseFloat(stage.style.height); let v = w < 520 ? 1.5 : 1;
      if (own && w < 520) v = Math.max(1.28, Math.min(1.5, ((own - 66) / size(1).s - 134) / (size(1).rows || 1)));   // a lower stage: rows closer together instead of a smaller drawing
      if (v === vs) return;
      vs = v;
      ids.forEach((id) => { const [x, y] = pos(S.nodes[id]); nodeEl[id].setAttribute("transform", `translate(${x} ${y})`); bgEl[id].setAttribute("transform", `translate(${x + 40} ${y - 42})`); });
      lk.forEach((l) => { const e = svg.querySelector(`[data-l="${l.id}"]`), a = pos(S.nodes[l.a]), b = pos(S.nodes[l.b]); ["x1", "y1", "x2", "y2"].forEach((n, i) => e.setAttribute(n, [...a, ...b][i])); });
    }
    // Labels keep a fixed size on screen: wrap them to the space between two neighbours and keep them inside the stage.
    function labels() {
      const cam = target(), w = stage.clientWidth || 600, k = cam[2] / w, narrow = w < 520, max = Math.max(66, 176 / k - 6);
      const low = narrow && parseFloat(stage.style.height) < size(1.5).h - 12, f1 = low ? 11.5 : narrow ? 12.5 : 13.5, f2 = low ? 10.5 : narrow ? 11.5 : 12; svg.classList.toggle("low", low);
      const wrap = (t, font) => {
        ruler.font = font;
        const rows = [];
        String(t).split(" ").forEach((x) => { const r = rows.length && rows[rows.length - 1] + " " + x; if (r && ruler.measureText(r).width <= max) rows[rows.length - 1] = r; else rows.push(x); });
        return rows.map((x) => [x, ruler.measureText(x).width]);
      };
      ids.forEach((id) => {
        const a = wrap(S.nodes[id][3], `600 ${f1}px "Be Vietnam Pro", sans-serif`), b = subNow[id] ? wrap(subNow[id], `400 ${f2}px "JetBrains Mono", Consolas, monospace`) : [];
        const [x, y] = pos(S.nodes[id]), half = Math.max(...[...a, ...b].map((r) => r[1])) / 2 * k + 5 * k;
        const nx = Math.max(cam[0] + half, Math.min(cam[0] + cam[2] - half, x));
        lbEl[id].setAttribute("transform", `translate(${(lbEl[id].classList.contains("dim") ? x : nx).toFixed(1)} ${y + 40})`);
        const put = (el, rows, from) => { el.innerHTML = rows.map(([t], i) => `<tspan x="0" y="${from + i * 1.2}em">${esc(t)}</tspan>`).join(""); };
        put(lbEl[id].firstElementChild, a, 1);
        put(lbEl[id].lastElementChild, b, (1 + a.length * 1.2) * f1 / f2);
      });
    }

    // ---------- camera: fit the step's objects, whatever the shape of the stage ----------
    function target() {
      const f = (S.steps[cur].f || ids.join(" ")).split(" "), w = stage.clientWidth || 600, h = stage.clientHeight || 400;
      let x1 = 1e9, x2 = -1e9, y1 = 1e9, y2 = -1e9;
      f.forEach((id) => { const [x, y] = pos(S.nodes[id]); x1 = Math.min(x1, x - 84); x2 = Math.max(x2, x + 84); y1 = Math.min(y1, y - 88); y2 = Math.max(y2, y + 46); });
      const label = w < 520 ? 52 : 40;                                     // px kept free under the lowest object for its two label lines
      let s = Math.min(w / (x2 - x1), (h - label - 14) / (y2 - y1), 1.75);
      const cx = (x1 + x2) / 2, top = (y1 + y2) / 2 - (h - label + 6) / 2 / s;
      return [cx - w / 2 / s, top, w / s, h / s];
    }
    function setCam(v) {
      cam = v; k = v[2] / (stage.clientWidth || 600);
      svg.setAttribute("viewBox", v.map((n) => n.toFixed(2)).join(" "));
      svg.style.setProperty("--k", k.toFixed(4));
    }
    const ease = (t) => (t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
    function tween(ms, fn, id) {
      return new Promise((done) => {
        if (reduced() || !ms || document.hidden) { fn(1); done(); return; }
        let t0;
        const tick = (t) => { if (id !== run) return done(); t0 = t0 || t; const p = Math.min(1, (t - t0) / ms); fn(p); if (p < 1) requestAnimationFrame(tick); else done(); };
        requestAnimationFrame(tick);
      });
    }
    const wait = (ms, id) => new Promise((r) => setTimeout(() => r(id === run), reduced() ? Math.min(ms, 300) : ms));

    // ---------- packets ----------
    async function fly([path, text, kind], id) {
      const stops = path.replace(/^\+/, "").split(">").map((n) => { const [x, y] = pos(S.nodes[n]); return [x, y - 34]; });
      const g = document.createElementNS(NS, "g");
      ruler.font = '600 12.5px "JetBrains Mono", Consolas, monospace';
      const w = ruler.measureText(text).width + 18;
      g.setAttribute("class", "tok " + (kind === "drop" ? "" : kind || ""));
      g.innerHTML = `<rect x="${-w / 2}" y="-12" width="${w}" height="24" rx="12"/><text dy=".35em" text-anchor="middle">${esc(text)}</text>`;
      toks.appendChild(g);
      const put = (x, y) => {   // keep the whole pill inside the stage
        const half = w / 2 * k + 4 * k;
        x = Math.max(cam[0] + half, Math.min(cam[0] + cam[2] - half, x));
        g.setAttribute("transform", `translate(${x} ${y}) scale(${k})`);
      };
      for (let i = 1; i < stops.length; i++) {
        const [a, b] = [stops[i - 1], stops[i]], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        await tween(Math.max(650, Math.min(1500, len * 5)), (p) => { const t = ease(p); put(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(Math.PI * t) * 16); }, id);
        if (id !== run) return;
        pulse(path.replace(/^\+/, "").split(">")[i]);
        if (i < stops.length - 1) await wait(120, id);
      }
      if (kind === "drop") { g.setAttribute("class", "tok bad"); g.querySelector("text").textContent = "✕ " + text; const r = g.querySelector("rect"); r.setAttribute("x", -w / 2 - 8); r.setAttribute("width", w + 16); }
      await wait(kind === "drop" || kind === "bad" ? 900 : 380, id);
      g.remove();
    }
    const pulse = (id) => { const n = nodeEl[id].querySelector(".in"); if (n.animate && !reduced()) n.animate([{ transform: "translateY(0)" }, { transform: "translateY(-7px)" }, { transform: "translateY(0)" }], { duration: 320, easing: "ease-out" }); };
    async function moves(list, id) {
      const groups = [];
      (list || []).forEach((m) => { if (m[0][0] === "+" && groups.length) groups[groups.length - 1].push(m); else groups.push([m]); });
      for (const g of groups) { await Promise.all(g.map((m) => fly(m, id))); if (id !== run) return; }
    }

    // ---------- text, buttons ----------
    function words(i, asking) {
      const step = S.steps[i];
      return `<p class="sc-step">Bước ${i + 1}/${last + 1}</p><h4>${step.t}</h4>` +
        (step.q ? `<p class="sc-q${asking ? "" : " did"}"><span class="en-t">${step.q[0]}</span><span class="vi-t">${step.q[1]}</span></p>` : "") +
        (asking ? `<p class="sc-do">👆 Bấm vào vật bạn chọn trong hình. <button type="button" class="sc-show">Xem đáp án</button></p>` : `<div class="sc-body">${step.h}</div>`);
    }
    function write() {
      const asking = S.steps[cur].q && !solved.has(cur); textBox.innerHTML = words(cur, asking); el.classList.toggle("asking", !!asking);
      tip.hidden = true;
      el.querySelectorAll(".sc-dots button").forEach((b, i) => { b.setAttribute("aria-current", i === cur ? "step" : "false"); b.classList.toggle("done", i < cur); });
      $("[data-b=back]").disabled = !cur;
      const nx = $("[data-b=next]");
      nx.innerHTML = cur < last ? `<span>Tiếp: ${S.steps[cur + 1].t}</span><i>→</i>` : `<span>Xem lại từ đầu</span><i>↻</i>`;
      const au = $("[data-b=auto]"); au.textContent = (window.fitHeight || (() => 0))() ? (auto ? "⏸" : "▶") : auto ? "⏸ Dừng" : "▶ Tự chạy"; au.setAttribute("aria-label", auto ? "Dừng" : "Tự chạy"); au.setAttribute("aria-pressed", String(auto));
      fitScene();
    }
    function say(id, extra) { const n = S.nodes[id]; tip.innerHTML = `${extra || "🔎"} <b>${n[3]}</b>: ${n[5]}`; tip.hidden = false; }

    async function play(jump) {
      const id = ++run, step = S.steps[cur];
      toks.innerHTML = "";
      write(); paint(jump);
      const from = cam, to = target();
      if (!from || jump) setCam(to); else if (from.some((v, i) => Math.abs(v - to[i]) > 1)) await tween(550, (p) => setCam(from.map((v, i) => v + (to[i] - v) * ease(p))), id);
      if (id !== run || jump) return;
      if (step.q && !solved.has(cur)) { if (auto) { auto = false; write(); } return; }
      await finish(id);
    }
    async function finish(id) {
      const step = S.steps[cur];
      await moves(step.m, id);
      if (id !== run) return;
      paint(true);
      if (!auto) return;
      if (cur === last) { auto = false; write(); return; }
      if (await wait(1200 + step.h.replace(/<[^>]+>/g, "").length * 42, id)) { cur++; play(); }
    }
    function answer(ok) {
      const step = S.steps[cur], id = ++run;
      solved.add(cur); write(); paint(false);
      const d = document.createElement("p"); d.className = "sc-verdict"; d.innerHTML = `${ok ? "✅ Đúng" : "💡 Đáp án"}: <b>${S.nodes[step.a][3]}</b>`;
      textBox.querySelector(".sc-body").prepend(d); fitScene();
      pulse(step.a); finish(id);
    }
    function pick(id) {
      const step = S.steps[cur];
      if (nodeEl[id].classList.contains("gone")) return;
      if (step.q && !solved.has(cur)) {
        if (id === step.a) return answer(true);
        const n = nodeEl[id].querySelector(".in");
        if (n.animate && !reduced()) n.animate([0, -6, 6, -4, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 360 });
        return say(id, "❌ Chưa phải.");
      }
      say(id); pulse(id);
    }
    function go(i, jump) { cur = Math.max(0, Math.min(last, i)); play(jump); }

    el.addEventListener("click", (e) => {
      const n = e.target.closest("[data-n]"); if (n) return pick(n.dataset.n);
      if (e.target.closest(".sc-show")) return answer(false);
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.i) { auto = false; return go(+b.dataset.i); }
      if (b.dataset.b === "next") { auto = false; if (cur < last) go(cur + 1); else { solved.clear(); go(0); } }
      if (b.dataset.b === "back") { auto = false; go(cur - 1); }
      if (b.dataset.b === "replay") play();
      if (b.dataset.b === "auto") { auto = !auto; if (auto && cur === last) { solved.clear(); cur = 0; } if (auto) play(); else { run++; toks.innerHTML = ""; write(); paint(true); setCam(target()); } }
    });
    svg.addEventListener("keydown", (e) => { const n = e.target.closest("[data-n]"); if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(n.dataset.n); } });

    write(); paint(false); setCam(target());
    let was = ""; new ResizeObserver(() => { const now = stage.clientWidth + "x" + (el.style.getPropertyValue("--own") || stage.clientHeight); if (now === was) return; was = now; requestAnimationFrame(() => { fitScene(); setCam(target()); labels(); }); }).observe(stage);
    new ResizeObserver(() => { const H = (window.fitHeight || (() => 0))(); if (H && el.offsetHeight > H + 1 && !$(".roll")) requestAnimationFrame(() => { fitScene(); setCam(target()); labels(); }); }).observe(el);   // words that grew after a translation or an abbreviation mark
    if (document.fonts) document.fonts.ready.then(() => { fitScene(); setCam(target()); labels(); });
    tip.addEventListener("click", () => { tip.hidden = true; });
    // the first step starts moving only when the scene is on screen
    new IntersectionObserver((list, ob) => { if (!seen && list.some((x) => x.isIntersecting)) { seen = true; ob.disconnect(); play(); } }, { threshold: .4 }).observe(stage);
    el.scene = { go, answer, steps: S.steps, get cur() { return cur; } };   // used by the layout check
  }

  function init() {
    const els = [...document.querySelectorAll(".scene[data-scene]")];
    window.SCENE_DECKS = els.map((e) => (window.SCENES || {})[e.dataset.scene]);
    els.forEach(mount);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  return { mount, kinds: Object.keys(K), icon: (k, o) => (K[k] ? K[k](o || {}) : "") };   // icon: used by demo.js
})();
