// Result tracking + export for a lesson page.
// quiz.js, drill.js, order.js and test.js report into window.Results while the learner works; this module
//   - saves each attempt in this browser's localStorage (key "aplus:results"), one attempt per page load,
//   - renders an export panel into every <div class="results-export"></div> (one is created before .ask if absent):
//     copy-to-clipboard text for pasting to Claude, and a .txt download.
// Load it BEFORE quiz.js / drill.js / order.js / test.js. reference/ket-qua.html reads the same storage for all lessons.
window.Results = (function () {
  const KEY = "aplus:results";
  const file = location.pathname.split("/").pop().replace(/\.html$/, "");
  const num = (file.match(/^(\d{4})/) || [])[1];
  const lessonId = file;
  const href = location.pathname.split("/").slice(-2).join("/");  // e.g. "lessons/0005-….html" or "tests/c1-2-networking.html"
  const lessonName = (num ? "Bài " + num.slice(2) + " · " : "") + ((window.I18N && I18N.title0) || document.title).split(" — ")[0].replace(/^Bài \d+ · /, "");
  const startedAt = new Date().toISOString();
  const state = { quizzes: {}, drills: {}, orders: {} };

  // ---------- storage ----------
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } };
  function save() {
    const all = load();
    const rec = all[lessonId] || (all[lessonId] = { name: lessonName, attempts: [] });
    rec.name = lessonName; rec.href = href;
    const i = rec.attempts.findIndex((a) => a.startedAt === startedAt);
    const attempt = { startedAt, updatedAt: new Date().toISOString(), ...JSON.parse(JSON.stringify(state)) };
    if (i >= 0) rec.attempts[i] = attempt; else rec.attempts.push(attempt);
    rec.attempts = rec.attempts.slice(-20);
    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch {}
    if (window.Store) Store.touch();
  }
  const attemptNo = () => {
    const rec = load()[lessonId];
    const i = rec ? rec.attempts.findIndex((a) => a.startedAt === startedAt) : -1;
    return i >= 0 ? i + 1 : (rec ? rec.attempts.length + 1 : 1);
  };

  // ---------- reporting API ----------
  const src = (s) => (window.I18N ? I18N.src(s) : s);   // always saved in the original language, whichever one is on screen
  function quizAnswer(quizKey, total, rec) {
    rec = { ...rec, q: src(rec.q), chosen: src(rec.chosen), correct: src(rec.correct) };
    const q = state.quizzes[quizKey] || (state.quizzes[quizKey] = { total, answers: [] });
    q.answers.push(rec);
    changed();
  }
  function drill(key, label, data) { state.drills[key] = { label, ...data }; changed(); }
  function order(key, label, data) { state.orders[key] = { label: src(label), ...data }; changed(); }
  function changed() { save(); render(); }

  // ---------- formatting (shared with reference/ket-qua.html) ----------
  const short = (s, n = 120) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
  const when = (iso) => new Date(iso).toLocaleString(document.documentElement.lang === "en" ? "en-US" : "vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

  function summarize(a) {
    const qs = Object.values(a.quizzes || {});
    const total = qs.reduce((s, q) => s + q.total, 0);
    const done = qs.reduce((s, q) => s + q.answers.length, 0);
    const right = qs.reduce((s, q) => s + q.answers.filter((x) => x.ok).length, 0);
    return { total, done, right };
  }

  function format(name, a, n) {
    const L = [];
    const { total, done, right } = summarize(a);
    L.push(`=== KẾT QUẢ A+ · ${name} ===`);
    L.push(`Thời gian: ${when(a.updatedAt || a.startedAt)}${n ? ` (lần làm thứ ${n})` : ""}`);
    if (total) {
      const answers = Object.values(a.quizzes).flatMap((q) => q.answers);
      const isTest = answers.some((x) => x.obj);
      L.push(`${isTest ? "BÀI KIỂM TRA" : "QUIZ"}: ${right}/${done} đúng` + (done ? ` (${Math.round(100 * right / done)}%)` : "") + (done < total ? ` — mới làm ${done}/${total} câu` : ""));
      if (isTest) {  // per-objective tally, e.g. "2.1 2/3 · 2.4 1/3 …"
        const by = {};
        answers.forEach((x) => { const o = by[x.obj] || (by[x.obj] = [0, 0]); o[1]++; if (x.ok) o[0]++; });
        L.push("Theo objective: " + Object.keys(by).sort((p, q) => parseFloat(p) - parseFloat(q)).map((k) => `${k} ${by[k][0]}/${by[k][1]}`).join(" · "));
      }
      const wrong = answers.filter((x) => !x.ok);
      if (wrong.length) {
        L.push("Câu sai:");
        wrong.forEach((w) => { L.push(`  • Q${w.n}${w.obj ? " [" + w.obj + "]" : ""}. ${short(w.q)}`); L.push(`    Chọn: ${w.chosen} | Đúng: ${w.correct}`); });
      }
    }
    const drills = Object.values(a.drills || {});
    if (drills.length) {
      L.push("LUYỆN NHỚ:");
      drills.forEach((d) => {
        L.push(`  • ${d.label} — ${d.mode}: ` + (d.done ? `xong ${d.total} thẻ` : `thuộc ${d.learned}/${d.total} (chưa xong)`) + (d.misses.length ? `, sai lần đầu ${d.misses.length} thẻ:` : ", không sai thẻ nào"));
        d.misses.forEach((m) => L.push(`      - ${short(m.q, 90)} → gõ "${m.given}", đáp án ${m.answer}`));
      });
    }
    const orders = Object.values(a.orders || {});
    if (orders.length) {
      L.push("SẮP XẾP THỨ TỰ:");
      orders.forEach((o) => L.push(`  • ${o.label}: ` + (o.perfect ? "đúng hoàn toàn" : o.completed ? "đã xong nhưng chưa lần nào đúng hoàn toàn" : "chưa xong") + ` · ${o.tries} lần làm · chọn nhầm tổng ${o.mistakes} lần`));
    }
    if (L.length === 2) L.push("(Chưa làm phần nào.)");
    return (window.I18N && I18N.EN ? L.map(I18N.tr) : L).join("\n");
  }
  const text = () => format(lessonName, { startedAt, updatedAt: new Date().toISOString(), ...state }, attemptNo());

  // ---------- export helpers ----------
  async function copy(t, btn) {
    let ok = false;
    try { await navigator.clipboard.writeText(t); ok = true; } catch {
      const ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand("copy"); } catch {}
      ta.remove();
    }
    if (btn) { const o = btn.textContent; btn.textContent = ok ? "✓ Đã sao chép" : "Không sao chép được — copy trong ô bên dưới"; setTimeout(() => (btn.textContent = o), 2500); }
    return ok;
  }
  function download(t, filename) {
    const url = URL.createObjectURL(new Blob(["﻿" + t], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const stamp = () => new Date().toISOString().slice(0, 16).replace(/[-:T]/g, "");

  // ---------- panel ----------
  let panels = [];
  function mountPanels() {
    if (document.body.hasAttribute("data-no-panel")) return;  // e.g. reference/ket-qua.html only reuses format()/copy()
    let els = [...document.querySelectorAll(".results-export")];
    if (!els.length) {
      const el = document.createElement("div"); el.className = "results-export";
      const ask = document.querySelector(".ask");
      (ask ? ask.parentNode.insertBefore(el, ask) : document.querySelector("main").appendChild(el));
      els = [el];
    }
    panels = els.map((el) => {
      el.classList.add("widget");
      el.innerHTML = `
        <p class="rx-title">💾 Kết quả tự lưu</p>
        <p class="rx-sum"></p><p class="rx-where"></p>
        <div class="rx-actions">
          <button type="button" class="btn ghost rx-copy">📋 Sao chép</button>
          <button type="button" class="btn ghost rx-dl">⬇ Tải file .txt</button>
          <a class="rx-all" href="${/\/(lessons|tests)\//.test(location.pathname) ? "../" : ""}reference/on-diem-yeu.html">Ôn câu sai →</a>
        </div>
        <details><summary>Xem chi tiết</summary><textarea class="rx-text" readonly rows="10"></textarea></details>`;
      el.querySelector(".rx-copy").addEventListener("click", (e) => copy(text(), e.currentTarget));
      el.querySelector(".rx-dl").addEventListener("click", () => download(text(), `aplus-${lessonId.slice(0, 4)}-${stamp()}.txt`));
      return el;
    });
    render();
  }
  function render() {
    const { total, done, right } = summarize(state);
    const drills = Object.values(state.drills);
    const misses = drills.reduce((s, d) => s + d.misses.length, 0);
    const parts = [];
    if (total) parts.push(`Quiz ${right}/${done}` + (done < total ? ` (đã làm ${done}/${total})` : ""));
    if (drills.length) parts.push(`${drills.length} bộ thẻ, sai ${misses} thẻ`);
    const sum = parts.length ? parts.join(" · ") + ". Câu sai đã tự vào phần Ôn điểm yếu." : "Làm quiz và luyện nhớ ở trên — kết quả sẽ hiện ở đây.";
    const t = text();
    const where = !window.Store || Store.state === "browser" ? "Lưu trong trình duyệt này, không ai khác xem được." : Store.state === "off" ? "Đang lưu trong trình duyệt. Chưa chép được vào máy: kiểm tra máy chủ aplus-static." : "Đã lưu vào máy tính này. Muốn Claude xem thì chỉ cần nhắn “xem kết quả”.";
    panels.forEach((el) => { el.querySelector(".rx-where").textContent = where; el.querySelector(".rx-sum").textContent = sum; el.querySelector(".rx-text").value = t; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountPanels); else mountPanels();

  document.addEventListener("aplus:store", () => { if (panels.length) render(); });

  return { quizAnswer, drill, order, format, summarize, copy, download, KEY };
})();
