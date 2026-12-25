// Typed-recall drill with in-session spacing: a missed card is re-queued 3 cards later,
// a card is "learned" after it is answered correctly on the first try of its round.
// Usage:
//   <div class="widget drill" id="ports"></div>
//   <script src="../assets/drill.js"></script>
//   <script>
//     Drill.mount(document.getElementById("ports"), {
//       modes: {                       // each mode is a list of {q (English), vi (optional Vietnamese), a: [accepted answers], note, img + credit + src (optional photo in assets/img/)}
//         "Cổng → Giao thức": [...],
//         "Giao thức → Cổng": [...]
//       }
//     });
//   </script>
// Keyboard: Enter = Check (then Enter = next card) · Esc, or Enter on an empty box = Don't know.
// Answers are compared case-insensitively with spaces, dashes, slashes and commas ignored.
window.Drill = (function () {
  const norm = (s) => String(s).toLowerCase().replace(/[\s\-\/,.]+/g, "");
  // Spelling slips on long tool names ("task maneger", "resgitry editor") count as correct: the exam is multiple choice.
  // Only for answers of 9+ letters with no digits, the same first two letters (so asymmetric ≠ symmetric, uninstall ≠ install),
  // and at most 1 edit (2 edits from 14 letters). Short commands such as net use / net user must still be exact.
  function dist(a, b) {  // optimal string alignment distance (a swap of two neighbours = 1 edit)
    const d = [];
    for (let i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  function near(v, a) {
    if (a.length < 9 || /\d/.test(a) || /\d/.test(v) || v.slice(0, 2) !== a.slice(0, 2)) return false;
    return dist(v, a) <= (a.length >= 14 ? 2 : 1);
  }

  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function mount(root, cfg) {
    const modeNames = Object.keys(cfg.modes);
    root.innerHTML = `
      <div class="modes" role="group" aria-label="Chế độ luyện"></div>
      <div class="bar" aria-hidden="true"><i></i></div>
      <div class="status" style="font-size:.8rem;color:var(--ink-soft)"></div>
      <p class="prompt"></p>
      <form class="row">
        <input autocomplete="off" spellcheck="false" aria-label="Câu trả lời" placeholder="Gõ đáp án rồi Enter · không biết: Esc hoặc Enter khi để trống">
        <button type="submit" title="Phím Enter">Check ↵</button>
        <button type="button" class="ghost skip" title="Phím Esc, hoặc Enter khi ô trống">Don't know · Esc</button>
      </form>
      <p class="fb" aria-live="polite"></p>`;
    const $ = (s) => root.querySelector(s);
    const modesEl = $(".modes"), bar = $(".bar > i"), status = $(".status");
    const promptEl = $(".prompt"), form = $("form"), input = $("input"), fb = $(".fb");

    let queue, current, learned, total, missedThisCard, waitingNext, touched = false;
    let modeName, misses;  // misses: first wrong answer per card in the current mode (for results.js)
    const label = cfg.label || (root.id === "warmup" ? "Khởi động" : "Luyện nhớ");
    const report = () => window.Results && Results.drill(root.id + ":" + modeName, label,
      { mode: modeName, total, learned, done: !queue.length && !current, misses: [...misses.values()] });

    function start(name) {
      modesEl.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.n === name)));
      queue = shuffle(cfg.modes[name]);
      total = queue.length;
      learned = 0;
      modeName = name; misses = new Map(); current = null;
      next();
    }

    function next() {
      waitingNext = false;
      fb.textContent = ""; fb.className = "fb";
      input.value = ""; input.disabled = false; input.readOnly = false;
      bar.style.width = (100 * learned / total) + "%";
      if (!queue.length) {
        promptEl.textContent = "Hoàn thành! 🎉";
        status.textContent = `Đã thuộc ${learned}/${total}. Quay lại luyện lại vào ngày mai để nhớ lâu.`;
        input.disabled = true;
        current = null;
        report();
        return;
      }
      current = queue.shift();
      missedThisCard = false;
      promptEl.innerHTML = "";  // English prompt + optional Vietnamese subtitle (hidden in EN-only mode, see lang.js)
      const en = document.createElement("span"); en.className = "en-t"; en.textContent = current.q; promptEl.appendChild(en);
      if (current.vi) { const vi = document.createElement("span"); vi.className = "vi-t"; vi.textContent = current.vi; promptEl.appendChild(vi); }
      if (current.img) {
        const fig = document.createElement("figure"); fig.className = "photo contain test-pic";
        const img = document.createElement("img"); img.src = "../assets/img/" + current.img; img.alt = "Question photo"; fig.appendChild(img);
        const cap = document.createElement("figcaption"), cr = document.createElement("span"); cr.className = "credit"; cr.textContent = "Ảnh: " + (current.credit || "") + " · ";
        const a = document.createElement("a"); a.href = current.src || "#"; a.textContent = "Wikimedia Commons"; cr.appendChild(a); cap.appendChild(cr); fig.appendChild(cap);
        promptEl.appendChild(fig);
      }
      status.textContent = `Đã thuộc ${learned}/${total} · còn ${queue.length + 1} thẻ`;
      if (touched) input.focus({ preventScroll: true });  // never steal scroll on page load
    }

    function reveal(ok, given, typo) {
      const ans = current.a[0];
      if (!ok && !misses.has(current.q)) misses.set(current.q, { q: current.q, given: given || "Don't know", answer: ans });
      fb.className = "fb " + (ok ? "ok" : "bad");
      fb.textContent = (ok ? (typo ? "✓ Correct (check spelling): " : "✓ Correct: ") : "✗ Answer: ") + ans + (current.note ? " — " + (window.I18N ? I18N.tr(current.note) : current.note) : "") + "  (Enter →)";
      if (ok && !missedThisCard) learned++;
      else queue.splice(Math.min(3, queue.length), 0, current);  // see it again soon
      input.readOnly = true;  // keep focus in the box so Enter / Esc keep working without the mouse
      waitingNext = true;
      report();
    }

    root.addEventListener("pointerdown", () => { touched = true; });
    root.addEventListener("focusin", () => { touched = true; });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (waitingNext) return next();
      const v = norm(input.value);
      if (!v) { missedThisCard = true; return reveal(false); }  // Enter on an empty box = Don't know
      const exact = current.a.some((a) => norm(a) === v);
      const ok = exact || current.a.some((a) => near(v, norm(a)));
      if (!ok) missedThisCard = true;
      reveal(ok, input.value.trim(), ok && !exact);
    });
    $(".skip").addEventListener("click", () => { if (!waitingNext) { missedThisCard = true; reveal(false); } else next(); });
    root.addEventListener("keydown", (e) => {
      if (!current) return;
      if (e.key === "Escape") { e.preventDefault(); if (waitingNext) next(); else { missedThisCard = true; reveal(false); } return; }  // Esc = Don't know
      if (waitingNext && e.key === "Enter") { e.preventDefault(); next(); }
    });

    modeNames.forEach((name) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = name; b.dataset.n = name;
      b.addEventListener("click", () => start(name));
      modesEl.appendChild(b);
    });
    start(modeNames[0]);
  }

  // Interleaved review deck for lesson warm-ups: mix([[PORT_DECKS, 4], [NETCONFIG_DECKS, 6]])
  // draws n random cards from all modes of each deck set, then shuffles the result.
  function mix(sources) {
    const mine = (window.Store && Store.get("aplus:review")) || {}, rank = (c) => { const s = mine[Store.hid(c.q)]; return s ? s.b : 2.5; };
    return shuffle(sources.flatMap(([decks, n]) => { const all = shuffle(Object.values(decks).flat()); return (window.Store ? all.sort((a, b) => rank(a) - rank(b)) : all).slice(0, n); }));
  }

  const check = (given, answers) => { const v = norm(given); return !!v && answers.some((a) => norm(a) === v || near(v, norm(a))); };
  return { mount, mix, check };
})();
