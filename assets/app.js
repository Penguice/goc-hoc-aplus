// Course shell: top bar, menu, search, theme button on every page; lesson pages become a step-by-step course (one section at a time,
// text folded away, tables and photos turned into 3D explorers by explore.js). The lesson HTML itself stays an ordinary document.
// Load LAST on the page (after quiz, drill, notebook, abbr scripts). Needs data-site.js.
(function () {
  const path = location.pathname, dir = (path.match(/\/(lessons|reference|tests)\/[^/]*$/) || [])[1], up = dir ? "../" : "";
  const num = dir === "lessons" && (path.match(/(\d{4})-[^/]*\.html$/) || [])[1];
  const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || "{}"); } catch { return {}; } };
  const STEPS = "aplus:steps";
  const EN = document.documentElement.lang === "en"; if (window.I18N) I18N.deep(window.SITE);
  const S = window.SITE;

  // ---------- progress (reads the saved results, never changes them) ----------
  function lessonState(n) {
    const st = read(STEPS)[n], rec = Object.entries(read("aplus:results")).find(([k]) => k.startsWith(n + "-"));
    let best = null;
    if (rec) (rec[1].attempts || []).forEach((a) => { const q = Object.values(a.quizzes || {}), t = q.reduce((s, x) => s + x.total, 0), d = q.reduce((s, x) => s + x.answers.length, 0), r = q.reduce((s, x) => s + x.answers.filter((y) => y.ok).length, 0); if (t && d === t) best = Math.max(best || 0, Math.round(100 * r / t)); });
    const past = ((read("aplus:plan") || {}).past || {})[n]; if (past && best == null) best = Array.isArray(past) ? Math.round(100 * past[0] / past[1]) : 0;
    return { seen: st ? st.seen.length : 0, of: st ? st.of : 0, best, done: best != null };
  }

  // ---------- top bar, menu, search ----------
  function shell() {
    const top = el(`<header class="top"><button type="button" class="ic" data-a="menu" aria-label="Mở menu">☰</button>
      <a class="logo" href="${up}index.html"><span class="mark">A+</span><span>Góc học <u>A+</u></span></a>
      <button type="button" class="find" data-a="find"><span>🔍</span><em>Tìm: RAID, cổng 443, chmod…</em><kbd>Ctrl K</kbd></button>
      <div class="langs" role="group" aria-label="Ngôn ngữ / Language"><button type="button" data-l="vi" aria-pressed="${!EN}">VI</button><button type="button" data-l="en" aria-pressed="${EN}">EN</button></div>
      <button type="button" class="ic" data-a="theme" aria-label="Đổi nền sáng hoặc tối">◐</button></header>`);
    document.body.prepend(top); document.body.classList.add("has-top");
    const li = (h, t, x = "", cur) => `<li><a href="${up}${h}"${cur ? ' aria-current="page"' : ""}>${x}<span>${t}</span></a></li>`;
    const here = path.split("/").slice(-2).join("/"), L = (c) => S.lessons.filter((l) => l.core === c).map((l) => { const s = lessonState(l.n); return li(l.href, l.t, `<i class="n${s.done ? " ok" : s.seen ? " part" : ""}">${s.done ? "✓" : +l.n}</i>`, l.href === here); }).join("");
    const nav = el(`<div class="drawer" hidden><nav aria-label="Menu"><button type="button" class="ic" data-a="close" aria-label="Đóng">✕</button>
      <h2>Core 1 · Phần cứng, mạng</h2><ul>${L(1)}</ul><h2>Core 2 · Hệ điều hành, bảo mật</h2><ul>${L(2)}</ul>
      <h2>Luyện thi</h2><ul>${S.tests.map((t) => li(t.href, t.t, "", t.href === here)).join("")}</ul>
      <h2>Tra cứu</h2><ul>${S.tools.concat(S.refs).map((t) => li(t.href, t.t, "", t.href === here)).join("")}</ul></nav></div>`);
    const dlg = el(`<dialog class="finder"><input type="search" placeholder="Gõ từ cần tìm…" aria-label="Tìm trong khoá học"><ul></ul><p class="hint">↑ ↓ để chọn · Enter để mở · Esc để đóng</p></dialog>`);
    document.body.append(nav, dlg);
    const inp = dlg.querySelector("input"), res = dlg.querySelector("ul");
    const open = () => { if (!window.SEARCH_INDEX) { const s = document.createElement("script"); s.src = up + (EN ? "assets/en/index.js?v=" : "assets/data-index.js?v=") + S.v; s.onload = list; document.head.append(s); } dlg.showModal(); inp.value = ""; list(); inp.focus(); };
    const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
    function list() {
      const q = fold(inp.value.trim()), out = [];
      if (q) {
        const D = window.ABBR || {}, rank = (t) => { const f = fold(t); return f === q ? 0 : f.startsWith(q) ? 1 : f.includes(q) ? 2 : 9; };
        (window.SEARCH_INDEX || []).forEach(([t, n, h, d]) => { const r = Math.min(rank(t), q.length > 2 && fold(d).includes(q) ? 4 : 9); if (r < 9) { const l = S.lessons.find((x) => x.n === n); out.push([r, t, `Bài ${+n} · ${l.t}`, l.href + "#h" + h + ":" + encodeURIComponent(t), d]); } });
        S.lessons.concat(S.tests, S.tools, S.refs).forEach((x) => { const r = rank(x.t); if (r < 9) out.push([r + .5, x.t, x.n ? "Bài " + +x.n : "", x.href, ""]); });
        if (D[inp.value.trim().toUpperCase()]) { const e = D[inp.value.trim().toUpperCase()], a = Array.isArray(e[0]) ? e[0] : e; out.push([1.2, inp.value.trim().toUpperCase(), EN ? "Abbreviation" : a[1], "reference/tu-viet-tat.html", a[0]]); }
      } else S.lessons.slice(0, 0);
      out.sort((a, b) => a[0] - b[0]);
      res.innerHTML = out.slice(0, 12).map((o, i) => `<li><a href="${up}${o[3]}"${i ? "" : ' class="on"'}><b>${esc(o[1])}</b><small>${esc(o[2])}</small>${o[4] ? `<span>${esc(o[4].slice(0, 90))}</span>` : ""}</a></li>`).join("") || (q ? "<li class='none'>Không thấy. Thử từ tiếng Anh, ví dụ “firewall”.</li>" : "");
    }
    inp.addEventListener("input", list);
    dlg.addEventListener("keydown", (e) => { const a = [...res.querySelectorAll("a")], i = a.findIndex((x) => x.classList.contains("on")); if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); const j = Math.max(0, Math.min(a.length - 1, i + (e.key === "ArrowDown" ? 1 : -1))); a.forEach((x, k) => x.classList.toggle("on", k === j)); a[j] && a[j].scrollIntoView({ block: "nearest" }); } if (e.key === "Enter" && a[i]) { e.preventDefault(); a[i].click(); } });
    dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("a")) dlg.close(); });
    const menu = (on) => { nav.hidden = !on; document.body.classList.toggle("lock", on); if (on) { const c = nav.querySelector("[aria-current]"); if (c) c.scrollIntoView({ block: "center" }); nav.querySelector("button").focus(); } };
    top.querySelector(".langs").addEventListener("click", (e) => { const l = e.target.dataset.l; if (l && (l === "en") !== EN) window.setLang(l); });
    document.addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (b) ({ menu: () => menu(true), close: () => menu(false), find: open, theme: () => window.toggleTheme() })[b.dataset.a](); if (e.target === nav) menu(false); });
    addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (!dlg.open) open(); } if (e.key === "Escape" && !nav.hidden) menu(false); });
  }

  // ---------- quiz: one question on screen at a time ----------
  function pager(quiz) {
    const items = [...quiz.querySelectorAll(":scope > .mcq")]; if (items.length < 2) return;
    let i = 0; quiz.classList.add("paged");
    const dots = el(`<div class="qdots">${items.map((_, k) => `<button type="button" data-k="${k}" aria-label="Câu ${k + 1}">${k + 1}</button>`).join("")}</div>`);
    const nav = el('<div class="qnav"><button type="button" class="btn3" data-d="-1">← Câu trước</button><button type="button" class="btn3 go" data-d="1">Câu tiếp →</button></div>');
    quiz.prepend(dots); items[items.length - 1].after(nav);
    const paint = () => {
      items.forEach((m, k) => { m.hidden = k !== i; const b = dots.children[k], a = m.classList.contains("answered"); b.className = (k === i ? "cur " : "") + (a ? (m.querySelector(".opt.wrong") ? "bad" : "ok") : ""); });
      nav.children[0].disabled = !i; nav.children[1].disabled = i === items.length - 1; nav.children[1].classList.toggle("ready", items[i].classList.contains("answered"));
    };
    dots.addEventListener("click", (e) => { if (e.target.dataset.k) { i = +e.target.dataset.k; paint(); } });
    nav.addEventListener("click", (e) => { if (e.target.dataset.d) { i += +e.target.dataset.d; paint(); quiz.scrollIntoView({ block: "start", behavior: "smooth" }); } });
    quiz.addEventListener("click", () => setTimeout(paint, 0)); paint();
  }

  // ---------- chapter tests and mock exams: one question on screen, numbered buttons, flag — like the exam room ----------
  function exam() {
    const root = document.getElementById("test"); if (!root) return;
    const setup = () => {
      const list = root.querySelector(".test-list"); if (!list || list.dataset.pg) return; list.dataset.pg = 1;
      const qs = [...list.children]; let i = 0, all = false; qs.forEach((q, k) => { q.value = k + 1; });
      const pal = el(`<div class="qdots tpal">${qs.map((_, k) => `<button type="button" data-k="${k}" aria-label="Câu ${k + 1}">${k + 1}</button>`).join("")}</div>`);
      const nav = el('<div class="qnav"><button type="button" class="btn3" data-d="-1">← Câu trước</button><button type="button" class="btn3" data-d="0" title="Đánh dấu để xem lại">⚑ Đánh dấu</button><button type="button" class="btn3 go ready" data-d="1">Câu tiếp →</button></div>');
      const sw = el('<button type="button" class="chip" style="margin:.8rem 0">☰ Hiện tất cả câu</button>');
      list.before(pal); list.after(nav, sw);
      const paint = () => {
        const done = root.classList.contains("test-done"), one = !all;
        list.classList.toggle("pg", one); nav.hidden = !one;
        qs.forEach((q, k) => { q.classList.toggle("cur", k === i); const b = pal.children[k]; b.className = [k === i && one ? "cur" : "", done ? (q.classList.contains("is-right") ? "ok" : "bad") : q.querySelector("input:checked") ? "got" : "", q.dataset.flag ? "flag" : ""].join(" "); });
        if (pal.scrollWidth > pal.clientWidth) { const c = pal.children[i]; pal.scrollLeft = c.offsetLeft - pal.offsetLeft - pal.clientWidth / 2 + 16; }
        nav.children[0].disabled = !i; nav.children[2].disabled = i === qs.length - 1; nav.children[1].setAttribute("aria-pressed", !!qs[i].dataset.flag); sw.textContent = all ? "▢ Từng câu một" : "☰ Hiện tất cả câu";
      };
      const top = () => { if (window.fitHeight && fitHeight()) { const y = scrollY + pal.getBoundingClientRect().top - 96; if (Math.abs(scrollY - y) > 4) scrollTo({ top: y }); return; } if (pal.getBoundingClientRect().top < 60) scrollTo({ top: scrollY + pal.getBoundingClientRect().top - 120 }); };
      pal.addEventListener("click", (e) => { if (!e.target.dataset.k) return; i = +e.target.dataset.k; paint(); if (all) qs[i].scrollIntoView({ block: "center" }); });
      nav.addEventListener("click", (e) => { const d = e.target.dataset.d; if (d == null) return; if (d === "0") { if (qs[i].dataset.flag) delete qs[i].dataset.flag; else qs[i].dataset.flag = 1; } else { i += +d; top(); } paint(); });
      sw.addEventListener("click", () => { all = !all; paint(); }); list.addEventListener("change", paint);
      new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ["class"] }); paint();
    };
    new MutationObserver(setup).observe(root, { childList: true }); setup();
  }

  // ---------- text that used to fill the page: short notes to open, long text folded ----------
  function insight(c) {
    const s = c.querySelector("strong"), first = c.textContent.trim(), lead = s && first.startsWith(s.textContent.trim());
    const t = lead ? s.textContent.replace(/[:：.]\s*$/, "") : first.slice(0, 60).replace(/\s+\S*$/, "") + "…";
    const icon = /bẫy|nhầm|khác bản|cẩn thận|trap|mix|watch out/i.test(t) ? "🪤" : /mẹo|móc|nhớ|tip|remember/i.test(t) ? "🧠" : "💡";
    const d = el(`<details class="insight"><summary><i>${icon}</i><b></b></summary><div></div></details>`);
    d.querySelector("b").textContent = t; if (lead) s.remove();
    d.lastElementChild.append(...c.childNodes); const p = d.lastElementChild.querySelector("p"); if (p) p.innerHTML = p.innerHTML.replace(/^\s*[:.]\s*/, "");
    return d;
  }
  function tidy(sec, open) {
    const notes = [], text = [];
    [...sec.children].forEach((n) => {
      if (n.matches("h2,.scene,.ex,.widget,.lang-toggle,.notebook,.order,.results-export,script,style,.insights,.more")) return;
      if (n.nextElementSibling && n.matches("p") && n.nextElementSibling.matches(".widget,.order,.lang-toggle,[id]:not(.ex)")) return;
      if (n.id && !n.matches("p,table")) return;
      if (n.matches(".callout")) notes.push(insight(n)), n.remove(); else text.push(n);
    });
    if (notes.length) { const g = el('<div class="insights"></div>'); g.append(...notes); sec.append(g); }
    if (text.length) { const d = el(`<details class="more"${open ? " open" : ""}><summary>📖 Đọc lời giải thích</summary><div></div></details>`); d.lastElementChild.append(...text); sec.append(d); }
  }

  // ---------- lesson: sections become steps ----------
  function lesson() {
    const main = document.querySelector("main.page"), info = S.lessons.find((l) => l.n === num), h1 = main.querySelector("h1"), kick = main.querySelector(".kicker");
    if (!info || !h1) return;
    const mins = ((kick && kick.textContent) || "").match(/~?\s*(\d+)\s*(?:phút|min)/), obj = ((kick && kick.textContent) || "").match(/Objectives?\s*([\d.–\-, ]+)/i);
    const abbrList = main.querySelector(".abbr-list"), ask = main.querySelector(".ask"), foot = main.querySelector(".nav-foot"), res = main.querySelector(".results-export"), book = main.querySelector(".notebook");
    const steps = []; let cur = null, h = -1;
    const lead = [], add = (name, type, hIndex) => { const s = el(`<section class="step" data-type="${type}" hidden></section>`); s.dataset.h = hIndex; cur = { el: s, name, type }; steps.push(cur); return cur; };
    [...main.children].forEach((n) => {
      if ([abbrList, ask, foot, res].includes(n) || n.matches("script")) return;
      if (n === book) { const keep = cur; add("Ghi vào sổ", "note", -1).el.append(n); cur = keep; return; }
      if (n.tagName === "H2") {
        h++; const num0 = n.querySelector(".num"); if (num0) num0.remove();
        const t = n.textContent.trim(), v = n.dataset.vi || t, type = /Khởi động/i.test(v) ? "warm" : /Luyện nhớ/i.test(v) ? "drill" : /Tình huống|kiểu đề/i.test(v) ? "quiz" : /^Nguồn chính/i.test(v) ? "src" : "learn";
        const short = { warm: "Khởi động", drill: "Luyện nhớ", quiz: "Tình huống", src: "Nguồn" }[type] || t.replace(/\s*\([^)]*\)\s*$/, "").split(/[:：]/)[0].trim();
        add(short, type, h);
      }
      if (cur) cur.el.append(n); else lead.push(n);
    });
    // last step: results + sources + abbreviations + next lesson
    const src = steps.find((s) => s.type === "src"); if (src) steps.splice(steps.indexOf(src), 1);
    const end = add("Kết quả", "end", -1); end.el.append(el("<h2>Xong bài! Gửi kết quả</h2>"));
    if (res) end.el.append(res); if (ask) end.el.append(ask);
    const i0 = S.lessons.indexOf(info), nx = S.lessons[i0 + 1];
    if (nx) end.el.append(el(`<a class="nextcard card3" href="../${nx.href}"><canvas data-m3="${nx.m}"></canvas><span><small>Bài tiếp theo</small><b>${esc(nx.t)}</b></span><i>→</i></a>`));
    if (src) { const d = el('<details class="more"><summary>🔗 Nguồn chính nên xem</summary><div></div></details>'); src.el.querySelector("h2").remove(); d.lastElementChild.append(...src.el.childNodes); end.el.append(d); }
    if (abbrList) { abbrList.open = false; end.el.append(abbrList); }
    if (foot) end.el.append(foot);

    const head = el(`<header class="lhead"><p class="crumb"><a href="../index.html">Core ${info.core}</a> / Bài ${+num} <span>trên ${S.lessons.length}</span></p><div class="lh"><div></div><canvas class="lh-3d" data-m3="${info.m}"></canvas></div></header>`);
    const box = head.querySelector(".lh > div"); box.append(h1);
    box.append(el(`<div class="pills">${mins ? `<span class="pill y">⏱ ${mins[1]} phút</span>` : ""}${obj ? `<span class="pill g">🎯 Mục ${esc(obj[1].trim())}</span>` : ""}<span class="pill p">▦ ${steps.length} chặng</span></div>`));
    const lede = lead.find((n) => n.matches(".lede")); if (lede) box.append(lede);
    const other = lead.filter((n) => n !== lede && !n.matches(".home-link,.kicker,h1,.meta,.ghi-legend"));
    const track = el(`<nav class="track" aria-label="Các chặng của bài">${steps.map((s, i) => `<button type="button" data-s="${i}"><i>${{ warm: "🔥", note: "📝", drill: "⌨️", quiz: "🎯", end: "🏁" }[s.type] || i}</i><span>${esc(s.name)}</span></button>`).join("")}</nav>`);
    const bar = el('<div class="bar"><button type="button" class="btn3" data-d="-1">← <span>Trước</span></button><button type="button" class="btn3 go" data-d="1"><span></span><i>→</i></button></div>');
    main.replaceChildren(head, track, ...steps.map((s) => s.el)); document.body.append(bar); document.body.classList.add("is-lesson");
    if (other.length) { const d = el('<details class="more"><summary>📖 Cách học bài này</summary><div></div></details>'); d.lastElementChild.append(...other); steps[0].el.append(d); }

    const ready = new Set();
    function prepare(s) {          // explorers are built when a step is opened for the first time
      if (ready.has(s)) return; ready.add(s);
      if (s.type === "learn") { const n = Explore.section(s.el); tidy(s.el, !n && !s.el.querySelector(".scene")); } else if (s.type !== "end" && s.type !== "note") tidy(s.el, true);
      s.el.querySelectorAll(".quiz").forEach(pager); icons(s.el);
    }
    let at = -1;
    function go(i, keep, term) {
      i = Math.max(0, Math.min(steps.length - 1, i)); const first = at < 0; at = i;
      steps.forEach((s, k) => { s.el.hidden = k !== i; }); prepare(steps[i]);
      head.classList.toggle("small", i > 0);
      const all = read(STEPS), rec = all[num] || { seen: [], of: 0 }; if (!rec.seen.includes(i)) rec.seen.push(i); rec.of = steps.length; all[num] = rec; try { localStorage.setItem(STEPS, JSON.stringify(all)); } catch {} if (window.Store) Store.touch();
      track.querySelectorAll("button").forEach((b, k) => { b.setAttribute("aria-current", k === i ? "step" : "false"); b.classList.toggle("done", rec.seen.includes(k) && k !== i); });
      const c = track.children[i]; track.scrollTo({ left: c.offsetLeft - track.clientWidth / 2 + c.offsetWidth / 2, behavior: first ? "auto" : "smooth" });
      bar.children[0].disabled = !i; bar.children[1].hidden = i === steps.length - 1; if (steps[i + 1]) bar.children[1].firstElementChild.textContent = "Tiếp: " + steps[i + 1].name;
      if (!keep) { history[first ? "replaceState" : "pushState"](null, "", "#s" + i); if (!first) {
        const box = window.fitHeight && fitHeight() ? [...steps[i].el.children].filter((n) => n.tagName !== "H2" && n.offsetParent).slice(0, 3).find((n, k) => n.matches(k ? ".quiz,.drill" : ".scene,.ex,.quiz,.drill")) : null;   // phones: a learning box right after the title fills the screen at once
        if (box) box.scrollIntoView({ block: "start", behavior: "auto" }); else scrollTo({ top: Math.max(0, track.offsetTop - 70), behavior: "auto" });
      } }
      if (term) for (const x of steps[i].el.querySelectorAll(".ex")) { const k = x.explorer.find(term); if (k >= 0) { x.explorer.show(k, true); requestAnimationFrame(() => x.scrollIntoView({ block: "start" })); break; } }
    }
    function fromHash(first) {
      const m = decodeURIComponent(location.hash).match(/^#(s|h)(\d+)(?::(.+))?$/); if (!m) return first && go(0, true);
      const i = m[1] === "s" ? +m[2] : steps.findIndex((s) => s.el.dataset.h === m[2]); go(i < 0 ? 0 : i, true, m[3]);
    }
    track.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) go(+b.dataset.s); });
    bar.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) go(at + +b.dataset.d); });
    addEventListener("popstate", () => fromHash(false)); addEventListener("hashchange", () => fromHash(false));
    fromHash(true);
    window.Lesson = { go, steps, get at() { return at; } };
  }

  // ---------- reference pages: every table becomes an explorer, all on one page ----------
  function reference() {
    const main = document.querySelector("main.page"); if (!main || !main.querySelector("table td.port") || document.body.hasAttribute("data-plain")) return;
    let sec = null; const list = [];
    [...main.children].forEach((n) => { if (n.matches(".abbr-list,.nav-foot,.ask,.results-export,script")) { sec = null; return; } if (n.tagName === "H2") { sec = el('<section class="refsec"></section>'); n.before(sec); list.push([sec, n.textContent.trim()]); } if (sec) sec.append(n); });
    if (!list.length) { const s = el('<section class="refsec"></section>'); const t = main.querySelector("table"); t.before(s); [...main.children].forEach((n) => { if (n.compareDocumentPosition(s) & 2 && !n.matches(".abbr-list,.nav-foot,.ask")) s.append(n); }); list.push([s, ""]); }
    list.forEach(([s], i) => { s.id = "r" + i; Explore.section(s); });
    if (list.length > 1) { const j = el(`<nav class="track plain">${list.map(([, t], i) => `<a href="#r${i}">${esc(t.replace(/\s*\([^)]*\)\s*$/, "").split(":")[0])}</a>`).join("")}</nav>`); list[0][0].before(j); }
  }
  const icons = (root) => root.querySelectorAll("canvas[data-m3]").forEach((c) => { if (c.dataset.on || !window.M3D) return; c.dataset.on = 1; const v = M3D.icon(c, c.dataset.m3), h = c.closest(".card3") || c; h.addEventListener("pointerenter", () => v.setHover(true)); h.addEventListener("pointerleave", () => v.setHover(false)); });

  // ---------- home page ----------
  function home() {
    paintHome(); document.addEventListener("aplus:news", paintHome);
    hero();
  }
  function paintHome() {
    let done = 0, next = null;
    document.querySelectorAll("[data-lesson]").forEach((c) => {
      const s = lessonState(c.dataset.lesson); if (s.done) done++; else if (!next) next = c;
      const p = s.done ? 100 : s.of ? Math.round(100 * s.seen / s.of) : 0; c.style.setProperty("--p", p + "%"); c.classList.toggle("done", s.done);
      const b = c.querySelector(".st"); if (b) b.textContent = s.done ? (s.best ? `✓ ${s.best}%` : "✓") : s.seen ? `${s.seen}/${s.of} chặng` : "";
    });
    const go = document.querySelector("[data-continue]"); if (go) { const c = next || document.querySelector("[data-lesson]"); go.href = next ? c.href || c.querySelector("a").href : "tests/de-thi-thu-core2.html"; go.querySelector("span").textContent = next ? "Học tiếp: " + c.querySelector("b").textContent : "Làm đề thi thử Core 2"; }
    const n = document.querySelector("[data-done]"); if (n) n.textContent = done + "/" + S.lessons.length;
    const box = document.querySelector("[data-next]");
    if (box && window.Review) { const t = Review.tasks().slice(0, 3); box.innerHTML = t.map((x, i) => `<a class="ptask${i ? "" : " first"}" href="${x.h}"><i>${x.i}</i><span><b>${esc(x.t)}</b><small>${esc(x.d)}</small></span><em>→</em></a>`).join(""); if (go) { go.href = t[0].h; go.querySelector("span").textContent = t[0].t; } }
  }
  function hero() {
    const hv = document.querySelector("[data-hero3d]");
    if (!hv) return;
    const names = hv.dataset.hero3d.split(","), cap = document.querySelector("[data-herocap]"), part = document.querySelector("[data-heropart]"), chips = document.querySelector("[data-herochips]");
    let i = 0, parts = [];
    const show = (k) => {   // name and job of the chosen part; -1 = none
      v.select(k); const p = parts.find((x) => x.i === k);
      part.innerHTML = p ? `<b>${esc(p.name)}</b><p>${esc(p.desc)}</p>` : '<p class="hint">Bấm vào một bộ phận để xem nó làm gì</p>';
      chips.querySelectorAll(".pchip").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.p === k));
    };
    const v = M3D.view(hv, { onPick: show });
    const pick = (k) => {
      i = (k + names.length) % names.length; parts = v.load(names[i]).parts; const d = M3D.get(names[i]); if ((d || {}).open) v.explode(true);
      cap.textContent = d.t; v.state.capId = names[i];
      chips.innerHTML = parts.map((p, n) => `<button type="button" class="pchip" data-p="${p.i}"><i>${n + 1}</i>${esc(p.name)}</button>`).join("");
      part.innerHTML = '<p class="hint">Bấm vào một bộ phận để xem nó làm gì</p>';
    };
    pick(0);
    chips.addEventListener("click", (e) => { const b = e.target.closest(".pchip"); if (b) show(+b.dataset.p); });
    document.querySelectorAll("[data-hero]").forEach((b) => b.addEventListener("click", () => { if (b.dataset.hero === "apart") v.explode(v.state.exTo ? 0 : 1); else pick(i + +b.dataset.hero); }));
  }

  // phones: the keyboard covers the lower half; frames with a command line shrink to the part that is still visible
  function keyboard() {
    const vv = window.visualViewport, root = document.documentElement; if (!vv || !document.querySelector(".framed")) return;
    const fit = () => {
      const a = document.activeElement, f = a && a.matches("input:not([type=radio]):not([type=checkbox])") && a.closest(".framed"), open = f && innerHeight - vv.height > 120;
      root.classList.toggle("kb", !!open); if (!open) return root.style.removeProperty("--vis");
      root.style.setProperty("--vis", Math.round(vv.height) + "px"); f.scrollIntoView({ block: "start" }); const p = a.closest(".sim-pane"); if (p) a.scrollIntoView({ block: "nearest" });
    };
    vv.addEventListener("resize", fit); document.addEventListener("focusout", () => setTimeout(fit, 60));
  }

  function init() {
    shell();
    if (num) lesson(); else if (dir === "reference") reference(); else if (document.querySelector("[data-home]")) home();
    if (dir === "tests") { exam(); keyboard(); }
    if (!num) document.querySelectorAll(".quiz").forEach(pager);
    icons(document);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
