// Turns the lesson's tables, photos and drawings into "explorers": a row of tiles, a stage, and the content of ONE item at a time.
// Real hardware (HW_MODELS in data-map.js) gets a 3D model that can be rotated; everything else gets a live picture from demo.js. The original table stays in the page (button "Bảng", and when printing).
// Needs m3d.js + models-*.js + data-map.js + scene.js (icons) + demo.js + demo-c1/c2.js. app.js calls Explore.section(el) for every lesson section.
window.Explore = (function () {
  const norm = (s) => s.replace(/\s+/g, " ").trim().toLowerCase();
  const from = document.querySelector('main a[href*="lessons/00"]');      // a reference page summarises the lesson it links to
  const lesson = (location.pathname.match(/(\d{4})-[^/]*\.html$/) || (from && /reference/.test(location.pathname) && from.getAttribute("href").match(/(\d{4})-/)) || [])[1];
  const CMD = /^(cd|ipconfig|ping|tracert|pathping|netstat|nslookup|net |chkdsk|format|diskpart|md\b|robocopy|hostname|winver|gpupdate|sfc|ls|pwd|mv|cp|rm|chmod|chown|grep|find|fsck|mount|sudo|su|apt|dnf|ip|curl|dig|traceroute|man|cat|top|ps|df|du|nano|copy|dir|shutdown|xcopy|whoami|gpresult)\b/i;
  const FILES = { "hide extensions": ".docx", "log-in script": ".bat", "altered system or personal files": ".locked" };
  const TONES = ["sand", "sky", "mint", "yel", "pink", "lil"];
  function modelFor(name, i) {
    const n = norm(name), M = window.MODEL_MAP;
    const id = (lesson && M[lesson + ":" + n]) || M[n] || M[n.replace(/\s*\(.*\)$/, "")];
    if (id && M3D.has(id.split("#")[0])) return id;
    if (/^\//.test(n)) return M3D.folderTag(name.replace(/^\/Users\/.*Library$/, "~/Library"));
    if (/^\.\w+$/.test(n)) return M3D.fileTag(name);
    if (/^(ntfs|refs|fat32|exfat|ext4|xfs|apfs)$/.test(n)) return M3D.diskTag(name);
    if (FILES[n]) return M3D.fileTag(FILES[n]);
    if (CMD.test(n)) return M3D.termTag(name.split(/\s*[·,]\s*/)[0].slice(0, 18));
    if (/\.(msc|exe|cpl)$/.test(n)) return M3D.winTag(name);
    // "A · B" or "A / B": try the halves before falling back to a block with the row's own words
    for (const h of n.split(/\s*[·/,]\s*|\s+vs\s+/)) if (h && h !== n && M[h] && M3D.has(M[h].split("#")[0])) return M[h];
    return "tag:" + name.replace(/\s*\(.*\)$/, "").replace(/\|/g, "/") + "|" + TONES[i % TONES.length];
  }
  // what the stage shows for an item: "3d" real hardware, "demo" live picture, "photo", or "none"
  function look(it, name) {
    const hw = HW_MODELS.has(it.id) || HW_MODELS.has(it.id.split("#")[0]); it.demo = Demo.find(name, lesson, it.id, hw); it.pic = it.demo ? "demo" : hw ? "3d" : it.photo ? "photo" : "none"; return it;
  }
  const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // cell text → short lines, one idea per line (split after a sentence, or before a 🧠 hook)
  function lines(td) {
    const out = [document.createElement("li")], cut = () => { if (out[out.length - 1].textContent.trim()) out.push(document.createElement("li")); };
    td.childNodes.forEach((n) => {
      if (n.nodeName === "BR") return cut();
      if (n.nodeType !== 3) { out[out.length - 1].appendChild(n.cloneNode(true)); return; }
      n.nodeValue.split(/(?<=[^\d\s.][.;!?])\s+(?=["“(]?[A-ZĐÀ-Ỹ"“🧠])|\s+(?=🧠)|\s+·\s+(?=[^·]{12,})/u).forEach((p, i) => { if (i) cut(); out[out.length - 1].appendChild(document.createTextNode(p)); });
    });
    return out.filter((l) => l.textContent.trim()).map((l) => { if (/^\s*🧠/.test(l.textContent)) l.className = "hook"; l.innerHTML = l.innerHTML.replace(/^\s*[;·]\s*/, ""); return l; });
  }
  const plain = (n) => n.textContent.replace(/\s+/g, " ").trim();

  function rowsOf(table) {
    const heads = [...table.querySelectorAll("thead th")].map(plain), mid = [...table.querySelectorAll("tbody tr")].filter((r) => r.cells.length > 2), short = mid.filter((r) => plain(r.cells[1]).length <= 24).length > mid.length * .7;
    return [...table.querySelectorAll("tbody tr")].filter((r) => r.cells.length > 1).map((r, i) => {
      const c = [...r.cells], name = plain(c[0]), vi = c[0].dataset.vi || name, id = modelFor(vi, i);
      const sub = c.length > 2 && short ? plain(c[1]).slice(0, 26) : "";
      return look({ name, vi, sub, id, ghi: r.classList.contains("ghi"), cells: c.slice(1).map((td, k) => ({ head: heads[k + 1] || "", li: lines(td) })), text: plain(c[c.length - 1]).length >= 25 ? plain(c[c.length - 1]) : c.slice(1).map((td, k) => (heads[k + 1] ? heads[k + 1] + ": " : "") + plain(td)).filter((t) => !/: ?$/.test(t)).join(" · ") }, vi);
    });
  }
  function photoOf(fig) {
    const img = fig.querySelector("img"), cap = fig.querySelector("figcaption"); if (!img) return null;
    const file = img.getAttribute("src").split("/").pop().replace(/\.\w+$/, ""), strong = cap && cap.querySelector("strong"), credit = cap && cap.querySelector(".credit");
    const note = cap ? cap.cloneNode(true) : document.createElement("div"); note.querySelectorAll("strong,.credit").forEach((x, i) => { if (i === 0 || x.className === "credit") x.remove(); });
    return look({ name: strong ? plain(strong) : img.alt.split(" — ")[0], id: PHOTO_MODEL[file] || "tag:", note, photo: { src: img.getAttribute("src"), alt: img.alt, credit: credit ? credit.innerHTML : "" } }, "");
  }

  // ---------- the explorer ----------
  function build(items, title, original) {
    const box = el(`<div class="ex wide"><div class="ex-head"><h3></h3><div class="ex-tools"></div></div>
      <div class="ex-tiles" role="group" aria-label="Chọn một mục"></div>
      <div class="ex-main"><div class="ex-stage"><div class="ex-view"></div><div class="dm" hidden></div><div class="ex-photo" hidden></div><div class="ex-bar"></div></div><div class="ex-info" aria-live="polite"></div></div></div>`);
    const $ = (q) => box.querySelector(q), tools = $(".ex-tools"), tiles = $(".ex-tiles"), info = $(".ex-info"), bar = $(".ex-bar"), photo = $(".ex-photo"), dm = $(".dm");
    $("h3").innerHTML = title || (items.length > 1 ? (items.some((x) => x.pic === "3d") ? "Bấm từng hình để xem" : "Bấm từng mục để xem") : ""); if (!title) $(".ex-head").classList.add("bare");
    const seen = new Set(); let cur = 0, part = -1, model = null, apart = false, quiz = null, live = null, onScreen = false, view3 = null;
    const view = new Proxy({}, { get: (_, k) => { if (!view3) view3 = M3D.view($(".ex-view"), { onPick: (i) => pickPart(i) }); return typeof view3[k] === "function" ? view3[k].bind(view3) : view3[k]; } });   // WebGL only when an item needs it
    items.forEach((it, i) => {
      const b = el(`<button type="button" class="tile${it.ghi ? " ghi" : ""}${it.pic === "3d" ? "" : " txt"}" data-i="${i}">${it.pic === "3d" ? '<canvas width="10" height="10"></canvas>' : ""}<b></b><small></small></button>`);
      b.querySelector("b").innerHTML = esc(it.name).replace(/(\S)\/(?=\S)/g, "$1/<wbr>"); b.querySelector("small").textContent = it.sub || ""; if (!it.sub) b.querySelector("small").remove();
      b.dataset.tip = (it.cells ? it.text : it.note ? plain(it.note) : "").slice(0, 150);
      b.dataset.m = it.id; b.dataset.pic = it.pic; tiles.appendChild(b);
      if (it.pic !== "3d") return;
      const [id, p] = it.id.split("#"), ic = M3D.icon(b.querySelector("canvas"), id);
      if (p) { const k = M3D.get(id).parts.findIndex((x) => ((x[3] && x[3].vi) || x[0]) === p); if (k >= 0) ic.sel = k; }
      b.addEventListener("pointerenter", () => ic.setHover(true)); b.addEventListener("pointerleave", () => ic.setHover(false));
    });
    if (items.length < 2) tiles.hidden = true;
    tiles.classList.toggle("few", items.length <= 6); tiles.classList.toggle("words", !items.some((x) => x.pic === "3d"));
    const btn = (cls, label, title, fn) => { const b = el(`<button type="button" class="${cls}" title="${title}">${label}</button>`); b.addEventListener("click", fn); return b; };
    const bApart = btn("chip", "⧉ Tháo rời", "Tách các bộ phận ra", () => { apart = !apart; view.explode(apart); bApart.textContent = apart ? "⧉ Lắp lại" : "⧉ Tháo rời"; bApart.setAttribute("aria-pressed", apart); });
    const bQuiz = btn("chip", "🎯 Đố bộ phận", "Bấm đúng bộ phận theo mô tả", () => partQuiz());
    const bPhoto = btn("chip", "📷 Ảnh thật", "So với ảnh chụp", () => { photo.hidden = !photo.hidden; bPhoto.textContent = photo.hidden ? "📷 Ảnh thật" : "🧊 Mô hình 3D"; });
    const lab = (t) => { const [i, ...r] = (window.I18N ? I18N.tr(t) : t).split(" "); return `${i} <span>${r.join(" ")}</span>`; }, fit = window.fitHeight || (() => 0);   // icon + words: phones hide the words next to a title
    const bPlay = btn("chip", lab("▶ Xem lại"), "Chạy lại từ đầu", () => live && live.replay());
    const bIn = btn("chip sq zoom", "+", "Phóng to", () => view.zoom(1.25)), bOut = btn("chip sq zoom", "−", "Thu nhỏ", () => view.zoom(.8)), bReset = btn("chip sq", "↻", "Về góc nhìn đầu", () => { view.reset(); pickPart(-1); });
    bar.append(bPlay, bApart, bQuiz, bPhoto, bIn, bOut, bReset);
    if (items.length >= 3 && items.filter((x) => x.cells).length >= 3) tools.append(btn("chip", lab("🎯 Đố tôi"), "Đọc mô tả, chọn đúng hình", () => tileQuiz()));
    if (original) { original.classList.add("ex-orig"); const bT = btn("chip", lab("☰ Bảng"), "Xem dạng bảng chữ", () => { const on = box.classList.toggle("as-table"); bT.innerHTML = lab(on ? "🧊 Hình" : "☰ Bảng"); }); tools.append(bT); box.append(original); }
    if (fit()) tools.prepend(bPlay);
    // phones: the picture takes the height that the words leave, so the whole box is on one screen. Too much for that: first a slightly
    // smaller live picture, then tighter words, at last the words scroll inside their own part while the picture stays in view.
    function fitBox() {
      const H = fit(), v = $(".ex-view"), st = $(".ex-stage"), is3 = !v.hidden; dm.style.zoom = v.style.height = info.style.maxHeight = ""; box.classList.remove("tight", "roll"); if (!H || !box.offsetHeight) return;
      const low = () => bar.hidden ? 0 : bar.offsetHeight, room = () => H - 4 - (box.offsetHeight - st.offsetHeight) - low(), need = () => (is3 ? 175 : dm.hidden ? 0 : dm.offsetHeight * (dm.currentCSSZoom || 1));
      for (const [z, t] of is3 ? [["", 0], ["", 1]] : [["", 0], [.94, 0], [.94, 1], [.88, 1], [.82, 1]]) { if (t || need() > room()) { box.classList.toggle("tight", !!t); if (!is3) dm.style.zoom = z; } if (need() <= room()) break; }
      if (is3) v.style.height = Math.max(175, Math.min(300, room())) + "px";
      if (!is3 && box.offsetHeight - H > info.offsetHeight - 120) dm.style.zoom = .74;
      const over = Math.round(box.offsetHeight - H); if (over > 0) { const h = info.offsetHeight; box.classList.add("roll"); info.style.maxHeight = Math.max(120, h - over) + "px"; info.scrollTop = 0; }
    }
    let wide = 0; new ResizeObserver(() => { if (box.offsetWidth !== wide) { wide = box.offsetWidth; requestAnimationFrame(fitBox); } else if (fit() && box.offsetHeight > fit() + 1 && !box.classList.contains("roll")) requestAnimationFrame(fitBox); }).observe(box);   // also when words grew after a translation

    function abbr(name) {
      const D = window.ABBR || {}, keys = [name, ...name.split(/\s*[·/,]\s*/)].filter((k, i, a) => D[k] && a.indexOf(k) === i);
      return keys.slice(0, 3).map((k) => { const e = Array.isArray(D[k][0]) ? D[k][0] : D[k]; return `<p class="ex-ab">${keys.length > 1 ? `<b>${esc(k)}</b> ` : ""}<i>${esc(e[0])}</i>${document.documentElement.lang === "en" ? "" : " · " + esc(e[1])}</p>`; }).join("");
    }
    function show(i, scroll) {
      quiz = null; box.classList.remove("quizzing"); cur = i; part = -1; seen.add(i);
      const it = items[i], [id, p] = it.id.split("#"); photo.hidden = true; bPhoto.textContent = "📷 Ảnh thật";
      const is3 = it.pic === "3d"; if (live) live.stop(); live = null; box.classList.toggle("no-pic", it.pic === "none"); $(".ex-view").hidden = !is3; dm.hidden = it.pic !== "demo";
      [bIn, bOut, bReset].forEach((b) => { b.hidden = !is3; }); bPlay.hidden = !it.demo;
      if (is3) { model = view.load(id); apart = !!(M3D.get(id) || {}).open; if (apart) view.explode(true); } else { model = { parts: [] }; apart = false; }
      if (it.demo) { live = Demo.mount(dm, it.demo); if (onScreen) live.replay(); }
      bApart.hidden = !model.apart; bApart.textContent = apart ? "⧉ Lắp lại" : "⧉ Tháo rời"; bQuiz.hidden = model.parts.length < 3; bPhoto.hidden = !it.photo || it.pic === "photo"; bar.hidden = [...bar.children].every((b) => b.hidden || (fit() && b.matches(".sq")));
      if (it.photo) photo.innerHTML = `<img src="${it.photo.src}" alt="${esc(it.photo.alt)}"><span class="credit">${it.photo.credit}</span>`; if (it.pic === "photo") photo.hidden = false;
      tiles.querySelectorAll(".tile").forEach((b, k) => { b.setAttribute("aria-pressed", k === i); b.classList.toggle("seen", seen.has(k)); b.classList.remove("yes", "no", "out"); });
      if (scroll) { const b = tiles.children[i]; if (b && tiles.scrollWidth > tiles.clientWidth) tiles.scrollTo({ left: b.offsetLeft - tiles.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" }); }
      info.innerHTML = "";
      info.append(el(`<div class="ex-t"><h4>${esc(it.name)}</h4>${it.ghi ? '<span class="ex-ghi">📝 Chép vào sổ</span>' : ""}</div>`));
      const ab = abbr(it.name); if (ab) info.append(...el(`<div>${ab}</div>`).children);
      if (it.cells) it.cells.forEach((c) => { if (!c.li.length) return; if (c.head) info.append(el(`<p class="ex-h">${esc(c.head)}</p>`)); const ul = el('<ul class="ex-li"></ul>'); c.li.forEach((l) => ul.append(l.cloneNode(true))); info.append(ul); });
      if (it.note && plain(it.note)) { const n = el('<p class="ex-note"></p>'); n.innerHTML = it.note.innerHTML; info.append(n); }
      if (model.parts.length > 1) {
        const list = el('<div class="ex-parts"><p class="ex-h">Bộ phận: bấm vào hình hoặc vào tên</p><div class="ex-chips"></div><div class="ex-part" hidden></div></div>');
        model.parts.forEach((q, n) => { const b = el(`<button type="button" class="pchip" data-p="${q.i}"><i>${n + 1}</i></button>`); b.append(q.name); list.querySelector(".ex-chips").append(b); });
        info.append(list);
      }
      if (items.length > 1) info.append(el(`<div class="ex-step"><button type="button" class="chip" data-go="-1" ${i ? "" : "disabled"} aria-label="Mục trước">←</button><span>${seen.size}/${items.length} đã xem</span><button type="button" class="chip" data-go="1" ${i < items.length - 1 ? "" : "disabled"}>${i < items.length - 1 ? esc(items[i + 1].name) + " →" : "Hết"}</button></div>`));
      if (p && is3) { const pi = M3D.get(id).parts.findIndex((x) => ((x[3] && x[3].vi) || x[0]) === p), q = model.parts.find((x) => x.i === pi); if (q) { part = q.i; view.select(part); info.querySelectorAll(".pchip").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.p === part)); } }
      fitBox();
    }
    function pickPart(i) {
      if (quiz && quiz.kind === "part") return partAnswer(i);
      part = i === part && i >= 0 ? -1 : i; view.select(part);
      const pr = info.querySelector(".ex-part"); if (!pr) return;
      info.querySelectorAll(".pchip").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.p === part));
      const q = model.parts.find((x) => x.i === part); pr.hidden = !q; if (q) { pr.innerHTML = `<b>${esc(q.name)}</b><p>${esc(q.desc)}</p>`; }
    }

    // ---------- games ----------
    const mask = (t, name) => { let s = t; [name, ...name.split(/\s*[·/,()]\s*/), ...name.split(/[\s·/,()]+/).filter((w) => /^[\x21-\x7e]{3,}$/.test(w) && !/^(the|and|not|for|cho|hai|khe|dây|chip)$/i.test(w))].filter((w) => w.length > 2).forEach((w) => { s = s.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "▢▢▢"); }); return s; };
    const endGame = (n, wrong, again) => {
      const ok = n - wrong.length; quiz = null;
      info.innerHTML = `<div class="ex-end"><p class="big">${ok}/${n}</p><p>${ok === n ? "Trọn vẹn! 🎉" : ok >= n * .8 ? "Rất tốt." : "Xem lại mấy mục này rồi chơi lại nhé."}</p>${wrong.length ? `<p class="ex-h">Cần xem lại</p><div class="ex-chips">${wrong.map((w) => `<button type="button" class="pchip" data-w="${w[0]}">${esc(w[1])}</button>`).join("")}</div>` : ""}<div class="ex-step"><button type="button" class="chip" data-x="again">Chơi lại</button><button type="button" class="chip" data-x="exit">Xong</button></div></div>`;
      info.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.x === "again") { info.onclick = null; again(); } else if (b.dataset.x === "exit") { info.onclick = null; show(cur); } else if (b.dataset.w != null) { info.onclick = null; if (b.dataset.w >= 0 && again === tileQuiz) show(+b.dataset.w, true); else { show(cur); pickPart(+b.dataset.w); } } };
    };
    function tileQuiz() {
      const pool = shuffle(items.map((it, i) => ({ it, i })).filter((x) => x.it.cells)).slice(0, 10);
      quiz = { kind: "tile", pool, n: 0, wrong: [], miss: false }; box.classList.add("quizzing"); seen.clear(); tiles.scrollTo({ left: 0 }); askTile();
    }
    function askTile() {
      const q = quiz; if (q.n >= q.pool.length) { box.classList.remove("quizzing"); tiles.querySelectorAll(".tile").forEach((b) => b.classList.remove("yes", "no", "out")); return endGame(q.pool.length, q.wrong, tileQuiz); }
      q.miss = false; const { it } = q.pool[q.n];
      tiles.querySelectorAll(".tile").forEach((b) => { b.classList.remove("yes", "no"); b.removeAttribute("aria-pressed"); });
      info.innerHTML = `<div class="ex-ask"><p class="ex-h">🎯 Câu ${q.n + 1}/${q.pool.length} · Bấm vào hình đúng ở hàng trên</p><p class="ask-t">${esc(mask(it.text, it.name)).slice(0, 320)}</p><p class="ask-f"></p><div class="ex-step"><button type="button" class="chip" data-q="skip">Xem đáp án</button><button type="button" class="chip" data-q="exit">Thoát</button></div></div>`; fitBox();
    }
    function tileAnswer(i) {
      const q = quiz, r = q.pool[q.n], f = info.querySelector(".ask-f"), t = tiles.children[i]; if (q.lock) return;
      if (i === r.i) { t.classList.add("yes"); f.className = "ask-f ok"; f.textContent = (q.miss ? "Đúng rồi: " : "✅ Chính xác: ") + r.it.name; q.lock = true; setTimeout(() => { if (quiz !== q) return; q.lock = false; q.n++; askTile(); }, 1100); }
      else { t.classList.add("no"); if (!q.miss) { q.miss = true; q.wrong.push([r.i, r.it.name]); } f.className = "ask-f bad"; f.textContent = `❌ Đó là ${items[i].name}. Thử lại.`; }
    }
    function partQuiz() {
      photo.hidden = true; if (model.apart && !apart) bApart.click();
      quiz = { kind: "part", pool: shuffle(model.parts), n: 0, wrong: [], miss: false }; view.quiz(true); askPart();
    }
    function askPart() {
      const q = quiz; if (q.n >= q.pool.length) { view.quiz(false); return endGame(q.pool.length, q.wrong, partQuiz); }
      q.miss = false; view.select(-1);
      info.innerHTML = `<div class="ex-ask"><p class="ex-h">🎯 Câu ${q.n + 1}/${q.pool.length} · Bấm vào bộ phận trên mô hình</p><p class="ask-t">${esc(mask(q.pool[q.n].desc, q.pool[q.n].name))}</p><p class="ask-f"></p><div class="ex-step"><button type="button" class="chip" data-q="skip">Xem đáp án</button><button type="button" class="chip" data-q="exit">Thoát</button></div></div>`; fitBox();
    }
    function partAnswer(i) {
      const q = quiz; if (i < 0 || q.lock) return; const r = q.pool[q.n], f = info.querySelector(".ask-f"), g = model.parts.find((x) => x.i === i); if (!g) return;
      if (i === r.i) { view.select(i); f.className = "ask-f ok"; f.textContent = "✅ " + r.name; q.lock = true; setTimeout(() => { if (quiz !== q) return; q.lock = false; q.n++; askPart(); }, 1300); }
      else { if (!q.miss) { q.miss = true; q.wrong.push([r.i, r.name]); } f.className = "ask-f bad"; f.textContent = `❌ Đó là ${g.name}. Thử lại.`; }
    }

    tiles.addEventListener("click", (e) => { const b = e.target.closest(".tile"); if (!b) return; tip.hidden = true; const i = +b.dataset.i; if (quiz && quiz.kind === "tile") return tileAnswer(i); if (quiz) view.quiz(false); info.onclick = null; show(i, true); });
    info.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.p != null) return pickPart(+b.dataset.p);
      if (b.dataset.go) return show(cur + +b.dataset.go, true);
      if (b.dataset.q === "exit") { if (quiz.kind === "part") view.quiz(false); return show(cur); }
      if (b.dataset.q === "skip") { const q = quiz; if (!q.miss) { q.miss = true; q.wrong.push(q.kind === "part" ? [q.pool[q.n].i, q.pool[q.n].name] : [q.pool[q.n].i, q.pool[q.n].it.name]); } if (q.kind === "part") partAnswer(q.pool[q.n].i); else tileAnswer(q.pool[q.n].i); }
    });
    show(0);
    new IntersectionObserver((l, ob) => { if (l.some((x) => x.isIntersecting)) { ob.disconnect(); onScreen = true; if (live) live.replay(); } }, { threshold: .15 }).observe($(".ex-main"));
    box.explorer = { show, items, find: (n) => items.findIndex((x) => norm(x.name) === norm(n) || (x.vi && norm(x.vi) === norm(n))), partQuiz, tileQuiz, view, get live() { return live; } };
    return box;
  }

  // small tooltip with the first words of the content while the mouse is over a tile
  const tip = el('<div class="tile-tip" hidden></div>'); document.body.append(tip);
  document.addEventListener("pointerover", (e) => {
    const b = e.pointerType === "mouse" && e.target.closest && e.target.closest(".tile"); if (!b || !b.dataset.tip || b.closest(".quizzing") || b.getAttribute("aria-pressed") === "true") { tip.hidden = true; return; }
    tip.textContent = b.dataset.tip + (b.dataset.tip.length >= 150 ? "…" : ""); tip.hidden = false;
    const r = b.getBoundingClientRect(), w = Math.min(280, innerWidth - 20); tip.style.width = w + "px"; tip.style.left = Math.max(10, Math.min(innerWidth - w - 10, r.left + r.width / 2 - w / 2)) + "px"; tip.style.top = r.bottom + 8 + "px";
  });
  addEventListener("scroll", () => { tip.hidden = true; }, { passive: true });

  // ---------- one lesson section: tables + photos + drawings → explorers ----------
  function section(sec) {
    const base = (id) => id.split("#")[0], kids = [...sec.children], made = [];
    const titleBefore = (n) => { let p = n.previousElementSibling; while (p && !/^H[23]$/.test(p.tagName) && !p.matches(".ex,table,.gallery,.fig-row")) p = p.previousElementSibling; if (p && p.tagName === "H3") { const h = p.innerHTML; p.remove(); return h; } return ""; };
    kids.filter((n) => n.matches("table") && n.querySelector("tbody tr")).forEach((t) => {
      const items = rowsOf(t); if (!items.length) return;
      const title = titleBefore(t), mark = document.createComment(""); t.before(mark);
      const box = { items, title, table: t, mark }; made.push(box);
    });
    const extra = [];
    kids.filter((n) => n.matches(".gallery, .fig-row, figure.photo")).forEach((g) => {
      const list = [];
      g.querySelectorAll("figure.photo").forEach((f) => { const p = photoOf(f); if (p) list.push(p); });
      if (g.matches("figure.photo")) { const p = photoOf(g); if (p) list.push(p); }
      g.querySelectorAll(".fig[data-fig]").forEach((f) => { const id = FIG_MODEL[f.dataset.fig] || f.dataset.fig; if (M3D.has(id)) { const n = document.createElement("div"); n.textContent = f.dataset.caption || ""; list.push(look({ name: M3D.get(id).t, id, note: n }, "")); } });
      const rest = list.filter((x) => {     // same object already in a table of this section: attach the photo there
        for (const b of made) { const r = b.items.find((q) => base(q.id) === base(x.id) && !q.photo); if (r) { if (x.photo) r.photo = x.photo; if (x.note && plain(x.note) && x.photo) r.note = x.note; return false; } }
        return true;
      });
      if (!list.length) return;
      if (rest.length) { const last = extra[extra.length - 1]; const t = titleBefore(g); if (last && !t) { last.items.push(...rest); g.remove(); } else { const mark = document.createComment(""); g.before(mark); extra.push({ items: rest, title: t || (rest.length === 1 ? rest[0].name : ""), mark }); g.remove(); } } else g.remove();
    });
    [...made, ...extra].forEach((b) => b.mark.replaceWith(build(b.items, b.title, b.table)));
    return made.length + extra.length;
  }
  return { section, build, modelFor };
})();
