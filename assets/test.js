// End-of-domain test: a start screen, then N random questions drawn from a bank, spread across objectives, exam-style
// (no feedback until "Nộp bài"), then shows score, per-objective breakdown and a full review.
// Usage:
//   <div class="lang-toggle"></div>
//   <div id="test"></div>
//   <script src="../assets/results.js"></script>      <!-- optional: saves + exports the result -->
//   <script src="../assets/bank-....js"></script>       <!-- defines the bank array -->
//   <script src="../assets/test.js"></script>
//   <script>Test.mount(document.getElementById("test"), { bank: BANK, count: 20, minutes: 25, target: 85,
//     objectives: { "2.1": "Ports & protocols", ... } });</script>
// Bank item: { obj: "2.1", q: "English question", vi: "Tiếng Việt", opts: ["correct", "wrong", ...], why: "giải thích" }
// — the FIRST option is always the correct one; options are shuffled when displayed.
// Picture questions add  img: "toner-probe.jpg", credit: "Author · License", src: "https://commons…"  (photo in assets/img/)
// or  fig: "lc"  (SVG from figures.js, drawn with data-hide-label). The Commons link (its filename can name the answer)
// only appears after submitting.
// Chapter test: add  all: true  to ask every question in the bank (order and options shuffled; minutes default = 1 per question).
// Practice exam: add  quota: { "1": 12, "2": 21, ... }  (questions per domain = the part of obj before the dot)
// and  domains: { "1": "Mobile Devices", ... }  — the draw follows the exam weighting and the result adds a per-domain table.
window.Test = (function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  // Round-robin across shuffled objective groups so every objective is represented.
  function draw(bank, count) {
    const groups = {};
    shuffle(bank).forEach((q) => (groups[q.obj] = groups[q.obj] || []).push(q));
    const keys = shuffle(Object.keys(groups));
    const out = [];
    while (out.length < Math.min(count, bank.length)) {
      for (const k of keys) { if (groups[k].length && out.length < count) out.push(groups[k].shift()); }
    }
    return shuffle(out);
  }
  const domainOf = (q) => q.obj.split(".")[0];
  function drawQuota(bank, quota) {
    return shuffle([].concat(...Object.keys(quota).map((d) => draw(bank.filter((q) => domainOf(q) === d), quota[d]))));
  }
  const total = (cfg) => cfg.quota ? Object.values(cfg.quota).reduce((a, b) => a + b, 0) : cfg.all ? cfg.bank.length : Math.min(cfg.count || 20, cfg.bank.length);
  const mins = (cfg) => cfg.minutes || (cfg.all ? cfg.bank.length : 25);

  function pic(q) {
    if (q.fig) return `<div class="fig test-pic" data-fig="${esc(q.fig)}" data-hide-label></div>`;
    if (!q.img) return "";
    return `<figure class="photo contain test-pic"><img src="../assets/img/${esc(q.img)}" alt="Question photo">` +
      `<figcaption><span class="credit">Ảnh: ${esc(q.credit || "")}<span class="pic-src"> · <a href="${esc(q.src || "#")}">Wikimedia Commons</a></span></span></figcaption></figure>`;
  }

  // Start screen: nothing is drawn and the timer does not run until the learner presses "Bắt đầu làm bài".
  function mount(root, cfg) {
    const count = total(cfg), minutes = mins(cfg), target = cfg.target || 85;
    const nObj = new Set(cfg.bank.map((q) => q.obj)).size;
    const spread = cfg.quota
      ? "chia theo tỉ trọng đề thật: " + Object.keys(cfg.quota).map((d) => `${d}.0 ${cfg.domains && cfg.domains[d] ? esc(cfg.domains[d]) + " " : ""}${cfg.quota[d]} câu`).join(" · ")
      : `trải đều ${nObj} objectives`;
    const first = cfg.all ? `<strong>Toàn bộ ${count}</strong> câu của chương, ${nObj} objectives · thứ tự câu và đáp án đảo ngẫu nhiên`
      : `<strong>${count}</strong> câu rút ngẫu nhiên từ ${cfg.bank.length} câu, ${spread}`;
    root.innerHTML = `
      <div class="test-start">
        <p class="test-start-title">Sẵn sàng?</p>
        <ul class="test-facts">
          <li>${first}</li>
          <li>Thời gian gợi ý <strong>${minutes} phút</strong> — đồng hồ chạy khi bấm bắt đầu</li>
          <li>Mục tiêu <strong>≥ ${target}%</strong> (${Math.ceil(count * target / 100)}/${count}) · đáp án chỉ hiện sau khi nộp</li>
          <li>Chọn ngôn ngữ câu hỏi ở nút phía trên <em>trước</em> khi bắt đầu</li>
        </ul>
        <button type="button" class="btn test-begin">▶ Bắt đầu làm bài</button>
      </div>`;
    root.querySelector(".test-begin").addEventListener("click", () => {
      begin(root, cfg);
      root.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function begin(root, cfg) {
    const count = total(cfg), target = cfg.target || 85, names = cfg.objectives || {};
    const qs = (cfg.quota ? drawQuota(cfg.bank, cfg.quota) : draw(cfg.bank, count)).map((q) => ({ ...q, shown: shuffle(q.opts), pick: null }));
    const t0 = Date.now();

    root.innerHTML = `
      <div class="test-bar">
        <span class="test-progress"></span>
        <span class="test-timer" aria-live="off"></span>
      </div>
      <ol class="test-list">${qs.map((q, i) => `
        <li class="test-q" data-i="${i}">
          <p class="q"><span class="en-t">${esc(q.q)}</span>${q.vi ? `<span class="vi-t">${esc(q.vi)}</span>` : ""}</p>${pic(q)}
          <div class="test-opts" role="radiogroup">${q.shown.map((o, j) => `
            <label class="test-opt"><input type="radio" name="q${i}" value="${j}"> <span>${esc(o)}</span></label>`).join("")}
          </div>
          <p class="test-tag">Objective ${q.obj}${names[q.obj] ? " · " + esc(names[q.obj]) : ""}</p>
        </li>`).join("")}
      </ol>
      <div class="test-submit-row">
        <button type="button" class="btn test-submit">Nộp bài</button>
        <span class="test-warn"></span>
      </div>
      <div class="test-result" hidden></div>`;

    if (window.Figures) root.querySelectorAll(".fig[data-fig]").forEach(Figures.mount);
    const $ = (s) => root.querySelector(s);
    const progress = $(".test-progress"), timer = $(".test-timer"), warn = $(".test-warn");
    const updateProgress = () => { const n = qs.filter((q) => q.pick !== null).length; progress.textContent = `Đã trả lời ${n}/${qs.length}`; return n; };
    root.querySelectorAll(".test-q").forEach((li) => li.addEventListener("change", (e) => {
      qs[li.dataset.i].pick = Number(e.target.value); updateProgress(); warn.textContent = "";
    }));
    updateProgress();

    const limit = mins(cfg) * 60;
    const tick = () => {
      const s = Math.floor((Date.now() - t0) / 1000), left = limit - s;
      const mmss = (x) => `${Math.floor(Math.abs(x) / 60)}:${String(Math.abs(x) % 60).padStart(2, "0")}`;
      timer.textContent = left >= 0 ? `⏱ còn ${mmss(left)}` : `⏱ quá giờ ${mmss(left)}`;
      timer.classList.toggle("over", left < 0);
    };
    tick();
    const iv = setInterval(tick, 1000);

    $(".test-submit").addEventListener("click", () => {
      const answered = updateProgress();
      if (answered < qs.length && !warn.dataset.armed) {
        warn.dataset.armed = "1";
        warn.textContent = `Còn ${qs.length - answered} câu chưa trả lời — bấm "Nộp bài" lần nữa để nộp luôn (câu bỏ trống tính sai).`;
        return;
      }
      clearInterval(iv);
      timer.textContent = "✓ Đã nộp bài";
      submit(Math.round((Date.now() - t0) / 1000));
    });

    function submit(seconds) {
      root.classList.add("test-done");
      root.querySelectorAll("input").forEach((x) => (x.disabled = true));
      $(".test-submit-row").hidden = true;
      let right = 0; const byObj = {};
      qs.forEach((q, i) => {
        const correct = q.shown.indexOf(q.opts[0]);
        const ok = q.pick === correct;
        if (ok) right++;
        const o = byObj[q.obj] || (byObj[q.obj] = { right: 0, total: 0 }); o.total++; if (ok) o.right++;
        const li = root.querySelector(`.test-q[data-i="${i}"]`);
        li.classList.add(ok ? "is-right" : "is-wrong");
        li.querySelectorAll(".test-opt").forEach((lab, j) => {
          if (j === correct) lab.classList.add("right");
          else if (j === q.pick) lab.classList.add("wrong");
        });
        const why = document.createElement("p"); why.className = "test-why";
        why.textContent = (ok ? "✓ " : q.pick === null ? "— Bỏ trống. " : "✗ ") + (window.I18N ? I18N.tr(q.why || "") : q.why || "");
        li.appendChild(why);
        if (window.Results) Results.quizAnswer("test", qs.length, {
          n: i + 1, obj: q.obj, q: q.q, ok,
          chosen: q.pick === null ? "(bỏ trống)" : q.shown[q.pick], correct: q.opts[0]
        });
      });
      const pct = Math.round(100 * right / qs.length);
      const rows = Object.keys(byObj).sort((a, b) => parseFloat(a) - parseFloat(b)).map((k) => {
        const o = byObj[k], p = Math.round(100 * o.right / o.total);
        return `<tr><td class="port">${k}</td><td>${esc(names[k] || "")}</td><td class="${p >= target ? "good" : "weak"}">${o.right}/${o.total}</td></tr>`;
      }).join("");
      let domRows = "";
      if (cfg.quota) {
        const byDom = {};
        Object.keys(byObj).forEach((k) => { const d = byDom[k.split(".")[0]] || (byDom[k.split(".")[0]] = { right: 0, total: 0 }); d.right += byObj[k].right; d.total += byObj[k].total; });
        domRows = Object.keys(byDom).sort().map((d) => { const o = byDom[d], p = Math.round(100 * o.right / o.total);
          return `<tr><td class="port">${d}.0</td><td>${esc((cfg.domains || {})[d] || "")}</td><td class="${p >= target ? "good" : "weak"}">${o.right}/${o.total} · ${p}%</td></tr>`; }).join("");
      }
      const weak = Object.keys(byObj).filter((k) => byObj[k].right < byObj[k].total).sort();
      const res = $(".test-result");
      res.hidden = false;
      res.innerHTML = `
        <p class="test-score ${pct >= target ? "good" : "weak"}">${right}/${qs.length} · ${pct}%</p>
        <p>${pct >= target ? "Đạt mục tiêu ≥ " + target + "% của bạn." : "Chưa đạt mục tiêu ≥ " + target + "%."}
          Thời gian: ${Math.floor(seconds / 60)} phút ${seconds % 60} giây.
          ${weak.length ? "Cần ôn lại: objective " + weak.join(", ") + "." : "Không sai objective nào."}</p>
        ${domRows ? `<table><thead><tr><th>Domain</th><th></th><th>Đúng</th></tr></thead><tbody>${domRows}</tbody></table>` : ""}
        <table><thead><tr><th>Objective</th><th></th><th>Đúng</th></tr></thead><tbody>${rows}</tbody></table>
        <p class="test-actions">
          <button type="button" class="btn ghost test-again">${cfg.all ? "Làm lại (đảo thứ tự câu)" : "Làm đề mới (rút " + qs.length + " câu khác)"}</button>
          <span>Xem lại từng câu bên dưới · gửi kết quả bằng khung 📤 cuối trang.</span>
        </p>`;
      res.querySelector(".test-again").addEventListener("click", () => location.reload());
      res.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  return { mount, draw };
})();
