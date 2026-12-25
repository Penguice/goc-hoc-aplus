// Performance-based practice: exam-style tasks with no feedback until the learner submits that task.
// Usage:
//   <div id="pbq"></div>
//   <script src="../assets/pbq.js"></script>
//   <script>PBQ.mount(document.getElementById("pbq"), { items: PBQ_C1 });</script>
// Item types (all take title, q, vi, why; obj is the objective, a slot or field may override it):
//   place:  { type: "place", chips: [...extra wrong answers], reuse, slots: [{ label, vi, fig, a }] }   drag or tap a chip onto each slot
//   order:  { type: "order", steps: [...correct order], extra: [...wrong steps] }                       same control, slots are Step 1…n
//   config: { type: "config", device, fields: [{ label, vi, opts: [correct first, ...] }] }             a settings window with drop-down lists
// Each slot or field reports as one answer through Results.quizAnswer, so the export shows a per-objective tally and every miss.
window.PBQ = (function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const EMPTY = "(để trống)";

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function twoLang(parent, en, vi) {
    parent.appendChild(el("span", "en-t", en));
    if (vi) parent.appendChild(el("span", "vi-t", vi));
    return parent;
  }
  // The <title> and aria-label name the part, which would give the answer away.
  function drawing(name) {
    const box = el("div", "fig pbq-fig");
    box.innerHTML = window.Figures.svg[name].replace(/<title>.*?<\/title>/, "").replace(/aria-label="[^"]*"/, 'aria-label="Connector drawing"');
    return box;
  }

  // Marks the longest run of picks that keeps the correct relative order, so one misplaced step costs one point, not every later one.
  function inOrder(picked, steps) {
    const idx = picked.map((v) => steps.indexOf(v));
    const len = idx.map(() => 0), prev = idx.map(() => -1);
    let best = -1;
    idx.forEach((v, i) => {
      if (v < 0) return;
      len[i] = 1;
      for (let j = 0; j < i; j++) if (idx[j] >= 0 && idx[j] < v && len[j] + 1 > len[i]) { len[i] = len[j] + 1; prev[i] = j; }
      if (best < 0 || len[i] > len[best]) best = i;
    });
    const keep = picked.map(() => false);
    for (let i = best; i >= 0; i = prev[i]) keep[i] = true;
    return keep;
  }

  function normalize(item) {
    if (item.type === "order") {
      return { ...item, reuse: false, ordered: true,
        slots: item.steps.map((a, i) => ({ label: "Step " + (i + 1), vi: "", a })), chips: item.extra || [] };
    }
    return item;
  }

  function mountPlace(box, item) {
    const slots = item.ordered ? item.slots : shuffle(item.slots);
    const all = shuffle([...new Set([...slots.map((s) => s.a), ...(item.chips || [])])]);
    const value = slots.map(() => null);
    let selected = null, justDragged = false, locked = false;

    const pool = el("div", "pbq-pool"); pool.setAttribute("aria-label", "Lựa chọn");
    const list = el("ol", "pbq-slots");
    const drops = slots.map((s, i) => {
      const li = el("li", "pbq-slot");
      if (s.fig) li.appendChild(drawing(s.fig));
      if (s.label) { const label = el("div", "pbq-label"); twoLang(label, s.label, s.vi); li.appendChild(label); }
      const drop = el("button", "pbq-drop"); drop.type = "button";
      drop.addEventListener("click", () => clickSlot(i));
      drop.addEventListener("pointerdown", (e) => { if (value[i]) startDrag(e, value[i], i); });
      li.appendChild(drop);
      list.appendChild(li);
      return drop;
    });
    function clickSlot(i) {
      if (locked || justDragged) return;
      if (selected) { value[i] = selected; selected = null; draw(); focusPool(); }
      else if (value[i]) { value[i] = null; draw(); }
      else hint.textContent = "Bấm một lựa chọn ở trên trước, rồi bấm vào ô này.";
    }
    // Pointer events rather than HTML5 drag: the same code then works with a mouse, a finger and in every browser.
    function startDrag(e, chip, from) {
      if (locked || e.button) return;
      const sx = e.clientX, sy = e.clientY;
      let ghost = null;
      const move = (m) => {
        if (!ghost && Math.hypot(m.clientX - sx, m.clientY - sy) < 6) return;
        if (!ghost) ghost = document.body.appendChild(el("div", "pbq-chip pbq-ghost", chip));
        ghost.style.left = m.clientX + "px"; ghost.style.top = m.clientY + "px";
      };
      const end = (u) => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", end);
        window.removeEventListener("pointercancel", end);
        if (!ghost) return;
        ghost.remove();
        justDragged = true; setTimeout(() => { justDragged = false; });
        if (u.type === "pointercancel") return;
        const over = document.elementFromPoint(u.clientX, u.clientY);
        const i = over ? drops.indexOf(over.closest(".pbq-drop")) : -1;
        if (i >= 0) {
          if (from != null) value[from] = item.reuse ? null : value[i];
          value[i] = chip; selected = null; draw();
        } else if (from != null && over && over.closest(".pbq-pool") === pool) { value[from] = null; draw(); }
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", end);
      window.addEventListener("pointercancel", end);
    }
    const focusPool = () => { const b = pool.querySelector("button"); if (b) b.focus({ preventScroll: true }); };

    function draw() {
      hint.textContent = "";
      pool.innerHTML = "";
      all.filter((c) => item.reuse || !value.includes(c)).forEach((c) => {
        const b = el("button", "pbq-chip", c); b.type = "button";
        b.setAttribute("aria-pressed", String(selected === c));
        b.addEventListener("click", () => { if (justDragged) return; selected = selected === c ? null : c; draw(); const again = [...pool.children].find((x) => x.textContent === c); if (again) again.focus({ preventScroll: true }); });
        b.addEventListener("pointerdown", (e) => startDrag(e, c, null));
        pool.appendChild(b);
      });
      drops.forEach((d, i) => {
        d.textContent = value[i] || "Thả vào đây";
        d.classList.toggle("filled", !!value[i]);
      });
    }

    const hint = el("p", "pbq-hint"); hint.setAttribute("aria-live", "polite");
    box.append(pool, list, hint);
    draw();

    return {
      blanks: () => value.filter((v) => !v).length,
      submit() {
        locked = true; selected = null;
        pool.remove(); hint.remove();
        const keep = item.ordered ? inOrder(value, item.steps) : null;
        return slots.map((s, i) => {
          const ok = keep ? keep[i] : value[i] === s.a, d = drops[i];
          d.disabled = true;
          d.classList.add(ok ? "ok" : "bad");
          d.textContent = (ok ? "✓ " : "✗ ") + (value[i] || EMPTY) + (ok || keep ? "" : " → " + s.a);
          return { label: s.label || "drawing " + (i + 1), obj: s.obj, chosen: value[i] || EMPTY, correct: s.a, ok };
        });
      }
    };
  }

  function mountConfig(box, item) {
    const win = el("div", "pbq-window");
    win.appendChild(el("div", "pbq-titlebar", item.device));
    const body = el("div", "pbq-fields");
    const selects = item.fields.map((f) => {
      const row = el("label", "pbq-field");
      twoLang(row.appendChild(el("span", "pbq-label")), f.label, f.vi);
      const sel = el("select");
      sel.appendChild(el("option", "", "— select —")).value = "";
      shuffle(f.opts).forEach((o) => { sel.appendChild(el("option", "", o)).value = o; });
      row.appendChild(sel);
      body.appendChild(row);
      return sel;
    });
    win.appendChild(body);
    box.appendChild(win);
    return {
      blanks: () => selects.filter((s) => !s.value).length,
      submit() {
        return item.fields.map((f, i) => {
          const s = selects[i], ok = s.value === f.opts[0];
          s.disabled = true;
          const res = el("span", "pbq-drop filled " + (ok ? "ok" : "bad"), (ok ? "✓ " : "✗ ") + (s.value || EMPTY) + (ok ? "" : " → " + f.opts[0]));
          s.replaceWith(res);
          return { label: f.label, obj: f.obj, chosen: s.value || EMPTY, correct: f.opts[0], ok };
        });
      }
    };
  }

  function mount(root, cfg) {
    if (window.I18N) I18N.deep(cfg);
    const items = cfg.items.map(normalize);
    const total = items.reduce((n, it) => n + (it.slots || it.fields).length, 0);
    items.forEach((item, n) => {
      const box = el("section", "widget pbq");
      box.id = "pbq-" + (n + 1);
      box.appendChild(el("p", "pbq-kicker", `PBQ ${n + 1} / ${items.length} · ${item.title} · objective ${item.obj}`));
      twoLang(box.appendChild(el("p", "pbq-q")), item.q, item.vi);
      const ctl = item.type === "config" ? mountConfig(box, item) : mountPlace(box, item);
      const row = el("div", "pbq-submit");
      const btn = el("button", "btn", "Nộp câu này"); btn.type = "button";
      const fb = el("p", "pbq-fb"); fb.setAttribute("aria-live", "polite");
      let warned = false;
      btn.addEventListener("click", () => {
        const blanks = ctl.blanks();
        if (blanks && !warned) { warned = true; fb.textContent = `Còn ${blanks} ô trống, và ô trống tính là sai. Bấm lần nữa để vẫn nộp.`; return; }
        const res = ctl.submit();
        res.forEach((r, i) => {
          if (window.Results) Results.quizAnswer("pbq", total, { n: `${n + 1}.${i + 1}`, obj: r.obj || item.obj, q: `${item.title}: ${r.label}`, chosen: r.chosen, correct: r.correct, ok: r.ok });
        });
        const right = res.filter((r) => r.ok).length;
        fb.innerHTML = "";
        fb.appendChild(el("strong", "", `Đúng ${right}/${res.length}. `));
        if (item.ordered) fb.appendChild(document.createTextNode("Thứ tự đúng: " + item.steps.join(" → ") + ". "));
        if (item.why) fb.appendChild(document.createTextNode(item.why));
        btn.remove();
      });
      row.append(btn, fb);
      box.appendChild(row);
      root.appendChild(box);
    });
  }
  return { mount };
})();
