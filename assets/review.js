// Automatic review. Every question the learner gets wrong anywhere on the site becomes a card by itself and comes back after
// 1, 3, 7 and 16 days until it sticks. Nothing has to be copied or sent. Also computes the study plan (reference/lo-trinh-30-ngay.html).
// Data: aplus:results (read), aplus:review (written) — both only on the learner's devices, see store.js.
// card = { b: box 0–4, t: last event (ISO), w: times wrong, r: times right, k: "q" question | "d" typed card, l: page id, q, a, c: what was chosen }
window.Review = (function () {
  const KEY = "aplus:review", DAYS = [0, 1, 3, 7, 16], EN = document.documentElement.lang === "en", T = (vi, en) => (EN ? en : vi);
  const up = /\/(lessons|reference|tests)\//.test(location.pathname) ? "../" : "", S = window.SITE;   // load after data-site.js
  const hid = Store.hid;
  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const cards = () => Store.get(KEY) || {}, results = () => Store.get("aplus:results") || {};
  const day = (iso) => (iso || "").slice(0, 10);

  // ---------- results → cards ----------
  function ingest() {
    const C = cards(); let changed = false;
    Object.entries(results()).forEach(([l, rec]) => (rec.attempts || []).forEach((a) => {
      const t = a.updatedAt || a.startedAt; if (!t) return;
      const hit = (q, ok, k, ans, chosen, obj) => {
        const id = hid(q), c = C[id];
        if (c && t <= c.t) return;
        if (ok) { if (c && day(t) !== day(c.t)) { c.b = Math.min(4, c.b + 1); c.r = (c.r || 0) + 1; c.t = t; changed = true; } return; }
        C[id] = { ...(c || {}), b: 0, t, w: ((c && c.w) || 0) + 1, r: (c && c.r) || 0, k: (c && c.k) || k, l: (c && c.l) || l, q: (c && c.q) || q, a: ans, c: chosen, ...(obj ? { o: obj } : {}) }; changed = true;
      };
      Object.values(a.quizzes || {}).forEach((z) => z.answers.forEach((x) => { if (x.q && x.correct) hit(x.q, x.ok, "q", x.correct, x.chosen, x.obj); }));
      Object.values(a.drills || {}).forEach((d) => (d.misses || []).forEach((m) => { if (m.q && m.answer) hit(m.q, false, "d", m.answer, m.given); }));
    }));
    if (changed) Store.set(KEY, C);
    return C;
  }
  const dueAt = (c) => Date.parse(c.t) + DAYS[c.b] * 864e5 - (c.b ? 6 * 36e5 : 0);      // a few hours early is fine: "tomorrow" means the next study session
  const due = () => Object.entries(cards()).filter(([, c]) => dueAt(c) <= Date.now()).sort(([, a], [, b]) => a.b - b.b || (b.w || 0) - (a.w || 0) || (a.t < b.t ? 1 : -1));
  function stats() { const all = Object.values(cards()); return { all: all.length, due: all.filter((c) => dueAt(c) <= Date.now()).length, weak: all.filter((c) => c.b < 2).length, grow: all.filter((c) => c.b >= 2 && c.b < 4).length, firm: all.filter((c) => c.b === 4).length }; }
  function grade(id, ok) { const C = cards(), c = C[id]; if (!c) return; c.b = ok ? Math.min(4, c.b + 1) : 0; c[ok ? "r" : "w"] = (c[ok ? "r" : "w"] || 0) + 1; c.t = new Date().toISOString(); Store.set(KEY, C); }

  // ---------- where a card came from ----------
  const TEST = { "c1-2-networking": ["bank-c1-networking", "BANK_C1_NETWORKING"], "c1-3-hardware": ["bank-c1-hardware", "BANK_C1_HARDWARE"], "c1-1-4-mobile-cloud": ["bank-c1-mobile-cloud", "BANK_C1_MOBILE_CLOUD"], "c1-5-troubleshoot": ["bank-c1-troubleshoot", "BANK_C1_TROUBLESHOOT"], "c2-1-os": ["bank-c2-os", "BANK_C2_OS"], "c2-2-security": ["bank-c2-security", "BANK_C2_SECURITY"], "c2-3-software-troubleshooting": ["bank-c2-swt", "BANK_C2_SWT"], "c2-4-operational-procedures": ["bank-c2-ops", "BANK_C2_OPS"] };
  const page = (l) => !l ? null : S.lessons.find((x) => x.href.includes("/" + l) || x.n === l) || S.tests.find((x) => x.href.includes("/" + l + ".")) || null;
  const nameOf = (l) => { const p = page(l); return p ? (p.n ? T("Bài ", "Lesson ") + +p.n + " · " : "") + p.t : T("Thẻ ôn", "Review card"); };
  const tr = (h) => (window.I18N ? I18N.tr(h) : h);
  const loaded = {};
  const script = (f) => loaded[f] || (loaded[f] = new Promise((ok) => { const s = document.createElement("script"); s.src = up + "assets/" + f + ".js?v=5"; s.onload = s.onerror = ok; document.head.append(s); }));
  // the original question with all its options and explanation, when the page it came from can be read
  async function source(c) {
    const id = hid(c.q);
    try {
      const lesson = S.lessons.find((x) => x.href.includes("/" + c.l));
      if (lesson) {
        const doc = await (loaded[c.l] || (loaded[c.l] = fetch(up + lesson.href).then((r) => r.text()).then((t) => new DOMParser().parseFromString(t, "text/html"))));
        for (const m of doc.querySelectorAll(".mcq")) {
          const q = m.querySelector(".q"), e = q && (q.querySelector(".en-t") || q); if (!e || !(hid(e.textContent.trim().replace(/^P?\d+\.\s*/, "")) === id || hid(q.textContent.trim().replace(/^P?\d+\.\s*/, "")) === id)) continue;
          const li = [...m.querySelectorAll(".opts > li")], why = m.querySelector(".why"), v = q.querySelector(".vi-t"), pic = m.querySelector("img,.fig");
          return { q: e.textContent.trim().replace(/^P?\d+\.\s*/, ""), vi: v ? v.textContent : "", opts: li.map((x) => x.textContent.trim()), right: +m.dataset.answer, why: why ? tr(why.innerHTML) : "", pic: pic ? pic.outerHTML : "" };
        }
      }
      const files = TEST[c.l] ? [TEST[c.l]] : /^de-thi-thu-core1/.test(c.l) ? Object.entries(TEST).filter(([k]) => k[1] === "1").map((x) => x[1]) : /^de-thi-thu-core2/.test(c.l) ? Object.entries(TEST).filter(([k]) => k[1] === "2").map((x) => x[1]) : [];
      for (const [f, v] of files) { await script(f); const b = (window[v] || []).find((x) => hid(x.q) === id); if (b) return { q: b.q, vi: b.vi, opts: b.opts, right: 0, why: esc(tr(b.why || "")), pic: b.img ? `<img src="${up}assets/img/${esc(b.img)}" alt="">` : b.fig ? `<div class="fig" data-fig="${esc(b.fig)}" data-hide-label></div>` : "" }; }
    } catch {}
    return null;
  }
  const deck = () => { if (deck.m) return deck.m; deck.m = new Map(); (window.WEAK_CARDS || []).forEach((c) => deck.m.set(hid(c.q), c)); return deck.m; };

  // ---------- the review page ----------
  function mount(root) {
    ingest();
    const home = () => {
      const s = stats(), byPage = {}; Object.values(cards()).filter((c) => c.b < 2).forEach((c) => { byPage[c.l] = (byPage[c.l] || 0) + 1; });
      const top = Object.entries(byPage).filter(([l]) => page(l)).sort((a, b) => b[1] - a[1]).slice(0, 6), max = top.length ? top[0][1] : 1;
      root.innerHTML = s.all ? `<div class="rv-top"><div class="rv-num"><b>${Math.min(12, s.due)}</b><span>${s.due ? T(`thẻ cho hôm nay${s.due > 12 ? `, trong ${s.due} thẻ đang chờ. Mỗi ngày một lượt là đủ.` : ""}`, `cards for today${s.due > 12 ? `, out of ${s.due} waiting. One round a day is enough.` : ""}`) : T("Hôm nay không còn thẻ nào đến hạn.", "Nothing is due today.")}</span></div>
        <div class="rv-bar" role="img" aria-label="${T("Mức nhớ", "How well they stick")}"><i class="a" style="flex:${s.weak}"></i><i class="b" style="flex:${s.grow}"></i><i class="c" style="flex:${s.firm}"></i></div>
        <p class="rv-key"><span class="a">${s.weak} ${T("còn yếu", "still weak")}</span><span class="b">${s.grow} ${T("đang nhớ dần", "getting there")}</span><span class="c">${s.firm} ${T("đã chắc", "solid")}</span></p>
        <div class="rv-go"><button type="button" class="btn3 go" data-n="12" ${s.due ? "" : "disabled"}>${T("Ôn 12 thẻ", "Review 12 cards")} · 10′</button><button type="button" class="btn3" data-n="30" ${s.due > 12 ? "" : "disabled"}>${T("Ôn 30 thẻ", "Review 30 cards")}</button><button type="button" class="btn3" data-n="0">${T("Luyện bộ thẻ tổng hợp", "Practice the mixed deck")}</button></div></div>
        ${top.length ? `<h2>${T("Phần đang yếu nhất", "Weakest areas")}</h2><div class="rv-weak">${top.map(([l, n]) => `<a href="${up}${page(l).href}"><span>${esc(nameOf(l))}</span><i style="width:${Math.round(100 * n / max)}%"></i><b>${n}</b></a>`).join("")}</div>` : ""}`
        : `<div class="rv-top"><p class="rv-empty">${T("Chưa có câu sai nào trên thiết bị này. Làm quiz hoặc bài kiểm tra, câu nào sai sẽ tự vào đây.", "No missed questions on this device yet. Take a quiz or a test: anything you miss lands here by itself.")}</p><div class="rv-go"><button type="button" class="btn3 go" data-n="0">${T("Luyện bộ thẻ tổng hợp", "Practice the mixed deck")}</button></div></div>`;
      root.querySelectorAll("[data-n]").forEach((b) => b.addEventListener("click", () => run(+b.dataset.n)));
    };
    function run(n) {
      let queue = n ? shuffle(due().slice(0, n)).map(([id, c]) => ({ id, c })) : shuffle([...deck().entries()]).slice(0, 15).map(([id, d]) => ({ id, c: { k: "d", q: d.q, a: d.a[0], l: "" }, free: true }));
      const total = queue.length, first = new Set(); let right = 0, done = 0;
      const step = async () => {
        if (!queue.length) { root.innerHTML = `<div class="rv-card rv-end"><p class="big">${right}/${total}</p><p>${T("Đã lưu. Câu sai sẽ quay lại ở lần ôn tới, câu đúng hẹn xa dần.", "Saved. Missed cards come back next time; the others wait longer and longer.")}</p><button type="button" class="btn3 go">${T("Xong", "Done")}</button></div>`; root.querySelector("button").addEventListener("click", home); return; }
        const it = queue.shift(), { id, c } = it, d = deck().get(id), src = !d && c.k === "q" ? await source(c) : null;
        const q = d ? d.q : src ? src.q : c.q, vi = d ? d.vi : src ? src.vi : "", pic = d && d.img ? `<img src="${up}assets/img/${esc(d.img)}" alt="">` : src ? src.pic : "";
        root.innerHTML = `<div class="rv-card"><div class="bar2"><i style="width:${100 * done / total}%"></i></div><p class="rv-from">${done + 1}/${total}${c.l && page(c.l) ? " · " + esc(nameOf(c.l)) : ""}${c.w > 1 ? ` · ${T("sai", "missed")} ${c.w}×` : ""}</p>
          <div class="rv-q">${pic}<span class="en-t">${esc(q)}</span>${vi ? `<span class="vi-t">${esc(vi)}</span>` : ""}</div><div class="rv-a"></div><div class="rv-why" hidden></div></div>`;
        const A = root.querySelector(".rv-a"), W = root.querySelector(".rv-why"); if (window.Figures) root.querySelectorAll(".fig[data-fig]").forEach(Figures.mount);
        root.scrollIntoView({ block: "nearest" });
        const finish = (ok, note) => {
          const again = first.has(id); if (!again) { first.add(id); if (ok) right++; done++; if (!it.free) grade(id, ok); }
          if (!ok) queue.splice(Math.min(3, queue.length), 0, it);
          W.hidden = false; W.className = "rv-why " + (ok ? "ok" : "bad"); W.innerHTML = `<p><b>${ok ? "✅ " + T("Đúng", "Correct") : "❌ " + T("Đáp án", "Answer")}: ${esc(d ? d.a[0] : src ? src.opts[src.right] : c.a)}</b></p>${note ? `<div>${note}</div>` : ""}<button type="button" class="btn3 go">${T("Tiếp", "Next")} →</button>`;
          const b = W.querySelector("button"); b.addEventListener("click", step); b.focus({ preventScroll: true });
        };
        if (src && src.opts.length > 1) {
          const opts = shuffle(src.opts.map((t, i) => ({ t, ok: i === src.right })));
          opts.forEach((o) => { const b = el(`<button type="button" class="opt">${esc(o.t)}</button>`); b.addEventListener("click", () => { A.querySelectorAll("button").forEach((x, i) => { x.disabled = true; if (opts[i].ok) x.classList.add("right"); }); if (!o.ok) b.classList.add("wrong"); finish(o.ok, src.why); }); A.append(b); });
        } else {
          const ans = d ? d.a : [c.a], f = el(`<form class="rv-type"><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${T("Câu trả lời", "Answer")}" placeholder="${T("Gõ bằng tiếng Anh, Enter để kiểm tra", "Type the English term, Enter to check")}"><button class="btn3 go">${T("Kiểm tra", "Check")}</button><button type="button" class="btn3" data-x>${T("Không nhớ", "Don't know")}</button></form>`);
          const end = (ok) => { f.querySelectorAll("input,button").forEach((x) => { x.disabled = true; }); finish(ok, d ? esc(tr(d.note || "")) : c.c && !it.free ? T("Lần trước bạn trả lời: ", "Last time you answered: ") + esc(c.c) : ""); };
          f.addEventListener("submit", (e) => { e.preventDefault(); const v = f.querySelector("input").value.trim(); end(!!v && Drill.check(v, ans)); }); f.querySelector("[data-x]").addEventListener("click", () => end(false)); A.append(f); f.querySelector("input").focus({ preventScroll: true });
        }
      };
      step();
    }
    home(); document.addEventListener("aplus:news", () => { if (!root.querySelector(".rv-card")) { ingest(); home(); } });
  }

  // ---------- study plan ----------
  const GOAL = 85;
  const range = (s) => { const out = []; String(s).split(",").forEach((p) => { const [a, b] = p.trim().split(/[–-]/), [x, y] = a.split(".").map(Number), z = b ? +b.split(".")[1] : y; for (let i = y; i <= z; i++) out.push(x + "." + i); }); return out; };
  function scores() {
    const R = results(), past = (Store.get("aplus:plan") || {}).past || {}, out = {};
    const sum = (a) => { const z = Object.values(a.quizzes || {}), t = z.reduce((s, x) => s + x.total, 0), d = z.reduce((s, x) => s + x.answers.length, 0), r = z.reduce((s, x) => s + x.answers.filter((y) => y.ok).length, 0); return t && d === t ? { p: Math.round(100 * r / t), r, t, at: a.updatedAt || a.startedAt } : null; };
    Object.entries(past).forEach(([k, v]) => { out[k] = Array.isArray(v) ? { p: Math.round(100 * v[0] / v[1]), r: v[0], t: v[1], at: v[2] || "", best: Math.round(100 * v[0] / v[1]) } : { p: null, at: "" }; });
    Object.entries(R).forEach(([id, rec]) => { const k = /^\d{4}/.test(id) ? id.slice(0, 4) : id; (rec.attempts || []).map(sum).filter(Boolean).forEach((s) => { const o = out[k], best = Math.max(s.p, (o && o.best) || 0); out[k] = !o || (s.at || "") >= (o.at || "") ? { ...s, best } : { ...o, best }; }); });
    return out;
  }
  function objectives() {       // latest full chapter test or mock exam: right/total for each objective
    const by = {}; Object.entries(results()).forEach(([id, rec]) => { const core = /^(c1|.*core1)/.test(id) ? 1 : /^(c2|.*core2)/.test(id) ? 2 : 0; if (!core) return; const a = (rec.attempts || []).filter((x) => Object.values(x.quizzes || {}).some((z) => z.answers.length)).pop(); if (!a) return; Object.values(a.quizzes).forEach((z) => z.answers.forEach((x) => { if (!x.obj) return; const k = core + "|" + x.obj, o = by[k] || (by[k] = [0, 0]); o[1]++; if (x.ok) o[0]++; })); });
    return Object.entries(by).map(([k, [r, t]]) => { const [core, o] = k.split("|"), l = S.lessons.find((x) => x.core === +core && range(x.o).includes(o)); return { core: +core, o, r, t, p: Math.round(100 * r / t), l }; }).filter((x) => x.t >= 3).sort((a, b) => a.p - b.p || b.t - a.t);
  }
  const did = (id) => { const r = results()[id]; return !!(r && r.attempts && r.attempts.some((a) => Object.keys(a.quizzes || {}).length + Object.keys(a.orders || {}).length + Object.keys(a.drills || {}).length)); };
  function tasks() {
    ingest(); const s = stats(), sc = scores(), out = [], ch = (c) => S.tests.filter((t) => new RegExp("/c" + c + "-").test(t.href)), id = (t) => t.href.split("/").pop().replace(".html", "");
    if (s.due) out.push({ i: "🔁", t: T(`Ôn ${Math.min(12, s.due)} thẻ đến hạn`, `Review ${Math.min(12, s.due)} due cards`), d: T(`Khoảng 10 phút. Còn ${s.due} thẻ chờ, ôn dần mỗi ngày.`, `About 10 minutes. ${s.due} cards are waiting, a round a day.`), h: "reference/on-diem-yeu.html" });
    const L = S.lessons.find((l) => !sc[l.n]); if (L) out.push({ i: "📘", t: T(`Học Bài ${+L.n}: ${L.t}`, `Take Lesson ${+L.n}: ${L.t}`), d: T("Bài đầu tiên bạn chưa làm quiz.", "The first lesson whose quiz you have not done."), h: L.href });
    for (const c of [2, 1]) {
      if (S.lessons.some((l) => l.core === c && !sc[l.n])) continue;
      const miss = ch(c).find((t) => !sc[id(t)]), low = ch(c).filter((t) => sc[id(t)] && sc[id(t)].p < GOAL).sort((a, b) => sc[id(a)].p - sc[id(b)].p)[0], mock = "de-thi-thu-core" + c, pbq = "pbq-core" + c;
      if (miss) out.push({ i: "📝", t: miss.t, d: T("Bài kiểm tra chương bạn chưa làm.", "A chapter test you have not taken."), h: miss.href });
      else if (!sc[mock]) out.push({ i: "🎯", t: T(`Đề thi thử Core ${c}`, `Core ${c} mock exam`), d: T("Đã xong mọi chương, đây là lúc đo sức: 90 câu, 90 phút.", "All chapters done, time to measure yourself: 90 questions, 90 minutes."), h: `tests/${mock}.html` });
      else if (sc[mock].p < GOAL) out.push({ i: "🎯", t: T(`Làm lại đề thi thử Core ${c}`, `Retake the Core ${c} mock exam`), d: T(`Lần gần nhất ${sc[mock].p}%, mục tiêu ${GOAL}%.`, `Last time ${sc[mock].p}%, the goal is ${GOAL}%.`), h: `tests/${mock}.html` });
      if (low) out.push({ i: "🛠️", t: T(`Vá chương yếu: ${low.t}`, `Fix a weak chapter: ${low.t}`), d: T(`Lần gần nhất ${sc[id(low)].p}%, mục tiêu ${GOAL}%.`, `Last time ${sc[id(low)].p}%, the goal is ${GOAL}%.`), h: low.href });
      if (!miss && !did(pbq)) out.push({ i: "🧩", t: T(`Luyện PBQ Core ${c}`, `Core ${c} PBQ practice`), d: T("Câu kéo thả, sắp xếp: hay nằm ngay đầu đề thật.", "Drag-and-drop tasks: they often open the real exam."), h: `tests/${pbq}.html` });
    }
    if (!did("pbq-mo-phong")) out.push({ i: "🖥️", t: T("PBQ mô phỏng: làm 2 bài", "Simulated PBQs: do two"), d: T("Tình huống có thiết bị bấm được.", "Scenarios with devices you can click."), h: "tests/pbq-mo-phong.html" });
    if (!did("thuc-hanh-lenh")) out.push({ i: "⌨️", t: T("Gõ lệnh trong terminal", "Type commands in the terminal"), d: T("32 tình huống Windows và Linux.", "32 Windows and Linux tasks."), h: "tests/thuc-hanh-lenh.html" });
    if (!out.length) out.push({ i: "🏁", t: T("Bạn đã sẵn sàng đặt lịch thi", "You are ready to book the exam"), d: T("Mọi chương và đề thi thử đều đạt mục tiêu.", "Every chapter and mock exam meets the goal."), h: "reference/objectives.html" });
    return out;
  }
  function plan(root) {
    const draw = () => {
      const sc = scores(), P = Store.get("aplus:plan") || {}, ex = P.exam || {}, tk = tasks().slice(0, 4), ob = objectives().filter((x) => x.p < GOAL).slice(0, 8);
      const left = (d) => { if (!d) return ""; const n = Math.ceil((Date.parse(d + "T00:00") - Date.now()) / 864e5); return n > 0 ? T(`còn ${n} ngày`, `${n} days left`) : n === 0 ? T("hôm nay!", "today!") : T("đã qua", "past"); };
      const lesson = (l) => { const s = sc[l.n], st = (Store.get("aplus:steps") || {})[l.n]; return `<a class="pl ${s ? "ok" : st ? "part" : ""}" href="${up}${l.href}"><i>${s ? "✓" : +l.n}</i><span>${esc(l.t)}</span><b>${s ? (s.p == null ? T("đã học", "done") : s.p + "%") : st ? `${st.seen.length}/${st.of}` : ""}</b></a>`; };
      const test = (t) => { const s = sc[t.href.split("/").pop().replace(".html", "")]; return `<a class="pl test ${s ? (s.p >= GOAL ? "ok" : "low") : ""}" href="${up}${t.href}"><i>📝</i><span>${esc(t.t)}</span><b>${s ? s.p + "%" : "—"}</b></a>`; };
      const core = (c) => { const ls = S.lessons.filter((l) => l.core === c), ts = S.tests.filter((t) => new RegExp("/(c" + c + "-|de-thi-thu-core" + c + ")").test(t.href)), n = ls.filter((l) => sc[l.n]).length; return `<section class="pcore"><h2>Core ${c}</h2><div class="pprog"><i style="width:${100 * n / ls.length}%"></i></div><p class="pnote">${n}/${ls.length} ${T("bài đã xong", "lessons done")}</p><label class="pdate">${T("Ngày thi", "Exam date")} <input type="date" data-c="${c}" value="${esc(ex[c] || "")}"> <b>${left(ex[c])}</b></label><div class="plist">${ls.map(lesson).join("")}${ts.map(test).join("")}</div></section>`; };
      root.innerHTML = `<h2>${T("Việc nên làm tiếp", "What to do next")}</h2><div class="ptasks">${tk.map((t, i) => `<a class="ptask${i ? "" : " first"}" href="${up}${t.h}"><i>${t.i}</i><span><b>${esc(t.t)}</b><small>${esc(t.d)}</small></span><em>→</em></a>`).join("")}</div>
        ${ob.length ? `<h2>${T("Mục tiêu đề cương dưới " + GOAL + "%", "Objectives below " + GOAL + "%")}</h2><div class="rv-weak">${ob.map((x) => `<a href="${up}${x.l ? x.l.href : "reference/objectives.html"}"><span>Core ${x.core} · ${x.o}${x.l ? " · " + esc(x.l.t) : ""}</span><i style="width:${x.p}%"></i><b>${x.r}/${x.t}</b></a>`).join("")}</div>` : ""}
        <div class="pcores">${core(1)}${core(2)}</div>`;
      root.querySelectorAll("input[type=date]").forEach((i) => i.addEventListener("change", () => { const P = Store.get("aplus:plan") || {}; P.exam = { ...(P.exam || {}), [i.dataset.c]: i.value }; P.t = new Date().toISOString(); Store.set("aplus:plan", P); draw(); }));
    };
    draw(); document.addEventListener("aplus:news", draw);
  }

  return { hid, ingest, due, stats, mount, plan, tasks, scores, objectives };
})();
