// Scenario simulations: one screen with drawings, tabs, clickable devices, drop zones, terminals and forms.
// Usage: SIM.mount(document.getElementById("sim"), { items: SIMS });
// item = { title, core, obj, minutes, q, vi, tabs: [{ name, html }], chips: { kind: [{ id, svg }] }, terms: {...}, answers: {...} }
// Markers inside a tab's html:
//   {{s:id}} drop-down   {{d:id}} drop zone   {{i:id}} text box   {{p:kind}} palette of chips   {{t:id}} terminal
//   data-after="id" on an element keeps it hidden until answer id has a value
//   <button data-show="x"> shows <div class="sim-info" data-panel="x"> and hides the other panels of that tab.
// answers[id] = { label, a, why, obj?, opts? (correct FIRST), init? (value already set), kind? (drop zones),
//                 test?(value, get) (text boxes; a is then the description of a good answer), secret? }
// An answer with done(state) has no input: {{k:id}} shows a task box, and the terminals change the state (item.state() creates it).
// terms[id] = { prompt, intro, cmds: [[/regex/i, "output" or (state, match) => "output"]] }
// Nothing is marked until the learner submits. Only the first submission of each simulation goes to Results.
window.SIM = (function () {
  const EMPTY = "(để trống)";
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function button(cls, text) { const b = el("button", cls, text); b.type = "button"; return b; }

  function terminal(host, cfg, state) {
    const box = el("div", "term sim-term no-abbr"), log = el("div"), line = el("div", "term-line");
    const input = el("input", "term-in"); input.spellcheck = false; input.autocomplete = "off"; input.setAttribute("autocapitalize", "off"); input.setAttribute("aria-label", "Dòng lệnh " + cfg.prompt);
    line.append(el("span", "term-ps", cfg.prompt), input);
    log.appendChild(el("pre", "term-out", cfg.intro || "Type help to list the commands."));
    box.append(log, line); host.appendChild(box);
    box.addEventListener("click", () => { if (!String(getSelection())) input.focus({ preventScroll: true }); });
    const past = []; let at = 0;
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault(); at = Math.max(0, Math.min(past.length, at + (e.key === "ArrowUp" ? -1 : 1))); input.value = past[at] || ""; return;
      }
      if (e.key !== "Enter") return;
      const raw = input.value, cmd = raw.trim().replace(/\s+/g, " "); input.value = "";
      if (cmd) { past.push(cmd); at = past.length; }
      if ((cfg.bash ? /^clear$/ : /^cls$/i).test(cmd)) { log.innerHTML = ""; return; }
      let out = "";
      if (/^help$/i.test(cmd)) out = "Commands in this simulation:\n" + cfg.help.map((h) => "  " + h).join("\n");
      else if (cmd) {
        const hit = cfg.cmds.find(([re]) => re.test(cmd)), name = cmd.split(" ")[0].replace(/\.exe$/i, "");
        const known = cfg.help.some((h) => h.split(" ")[0].toLowerCase() === name.toLowerCase());
        out = hit ? (typeof hit[1] === "function" ? hit[1](state, cmd.match(hit[0])) : hit[1]) : known ? "This target or option is not part of the simulation. Type help to see what you can run."
          : cfg.bash ? `${name}: command not found` : `'${name}' is not recognized as an internal or external command,\noperable program or batch file.`;
      }
      log.appendChild(el("pre", "term-out", cfg.prompt + raw + (out ? "\n" + out + "\n" : "")));
      box.scrollTop = box.scrollHeight;
    });
  }

  // phones: every simulation is one fixed frame (like the exam screen): the question is the first tab, only the open tab scrolls,
  // the buttons stay at the bottom, the review opens as a last tab
  const phone = () => !!(window.fitHeight && fitHeight());

  function build(item, uid, question) {
    const ids = Object.keys(item.answers), value = {}, ctl = {}, state = item.state ? item.state() : {};
    let locked = false, selected = null, dragged = false, menu = null;
    ids.forEach((id) => { value[id] = item.answers[id].init || ""; });
    const root = el("div", "sim-stage");
    const bar = el("div", "sim-tabs"); bar.setAttribute("role", "tablist");
    const addTab = (name, node) => {
      const i = panes.length, b = button("sim-tab", name), pane = el("div", "sim-pane");
      b.setAttribute("role", "tab"); b.id = `${uid}-t${i}`; b.setAttribute("aria-controls", `${uid}-p${i}`);
      pane.setAttribute("role", "tabpanel"); pane.id = `${uid}-p${i}`; pane.setAttribute("aria-labelledby", b.id);
      pane.append(node); b.addEventListener("click", () => open(i)); bar.appendChild(b); panes.push(pane); root.appendChild(pane); open(i);
    };
    const tabs = question ? [{ name: "📋 Đề bài", html: "", node: question }, ...item.tabs.map((t) => (t.name ? t : { ...t, name: "Làm bài" }))] : item.tabs;
    const panes = tabs.map((t, i) => {
      const b = button("sim-tab", t.name), pane = el("div", "sim-pane");
      b.setAttribute("role", "tab"); b.id = `${uid}-t${i}`; b.setAttribute("aria-controls", `${uid}-p${i}`);
      pane.setAttribute("role", "tabpanel"); pane.id = `${uid}-p${i}`; pane.setAttribute("aria-labelledby", b.id);
      pane.innerHTML = t.html.replace(/<label>(.*?) ?(?=\{\{)/g, "<label><span>$1</span>").replace(/\{\{(\w):([\w-]+)\}\}/g, '<span class="sim-w" data-w="$1" data-id="$2"></span>');
      if (t.node) pane.append(t.node);
      b.addEventListener("click", () => open(i));
      bar.appendChild(b);
      return pane;
    });
    if (tabs.length > 1) root.appendChild(bar);
    panes.forEach((p) => root.appendChild(p));
    function open(i) { closeMenu(); panes.forEach((p, j) => { p.hidden = j !== i; bar.children[j].setAttribute("aria-selected", String(j === i)); }); const b = bar.children[i]; if (b && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: b.offsetLeft - bar.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" }); paginate(panes[i]); }

    // ---------- phones: a tab longer than the frame becomes pages (cards, tickets, form rows), with numbers under it ----------
    const pager = el("div", "sim-pager"), books = new Map(); let shown = null;
    pager.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const B = books.get(shown); turn(shown, b.dataset.k != null ? +b.dataset.k : B.at + +b.dataset.d); });
    function turn(pane, k) {
      const B = books.get(pane); B.at = Math.max(0, Math.min(B.pages.length - 1, k)); closeMenu();
      B.pages.forEach((p, j) => p.forEach((x) => x.classList.toggle("pg-off", j !== B.at)));
      B.boxes.forEach((x) => x.classList.toggle("pg-off", ![...x.children].some((c) => !c.classList.contains("pg-off"))));
      pane.scrollTop = 0; numbers();
    }
    const full = (p) => { const c = p.flatMap((x) => [...x.querySelectorAll(".sim-drop, .sim-sel, .sim-in")]); return c.length > 0 && c.every((x) => (x.matches(".sim-drop") ? x.classList.contains("filled") : x.value.trim())); };
    function numbers() {
      const B = books.get(shown); pager.hidden = !B || B.pages.length < 2; if (pager.hidden) return;
      pager.innerHTML = `<button type="button" data-d="-1" aria-label="Trang trước"${B.at ? "" : " disabled"}>←</button><span>${B.pages.map((p, j) => `<button type="button" data-k="${j}" class="${j === B.at ? "cur" : ""}${full(p) ? " ok" : ""}" aria-label="Trang ${j + 1}">${j + 1}</button>`).join("")}</span><button type="button" data-d="1" aria-label="Trang sau"${B.at < B.pages.length - 1 ? "" : " disabled"}>→</button>`;
    }
    function paginate(pane) {
      shown = pane; if (!question || !pane.clientHeight) { pager.hidden = true; return; }
      if (!books.has(pane)) {
        pane.querySelectorAll(".sim-scroll > .sim-scene").forEach((s) => { const w = s.parentNode.clientWidth, z = Math.max(.64, Math.min(s.matches(".sim-pc") ? .68 : 1, w / s.offsetWidth)); s.style.zoom = z; s.style.setProperty("--back", (.92 / z).toFixed(3)); });
        const B = { pages: [], boxes: [], at: 0 }, room = pane.clientHeight; books.set(pane, B);
        if (pane.scrollHeight > room * 1.06 && !pane.querySelector("[data-after], .sim-q, .sim-review")) {
          const keep = [...pane.children].filter((c) => c.matches(".sim-palbox")), cap = (room - 42 - keep.reduce((n, c) => n + c.offsetHeight, 0) - 10) * 1.05, blocks = [];
          [...pane.children].forEach((c) => {
            if (keep.includes(c)) return;
            if (c.offsetHeight > cap * .55 && c.children.length > 1 && c.matches(".sim-cards, .sim-form, .sim-legend, .sim-shelf")) { B.boxes.push(c); [...c.children].forEach((x) => blocks.push(x)); } else blocks.push(c);
          });
          const top = (x) => x.getBoundingClientRect().top, end = (x) => x.getBoundingClientRect().bottom; let page = [];
          blocks.forEach((x, j) => {
            const head = page.length && /^H4$/.test(page[page.length - 1].tagName) ? page.pop() : null;
            if (page.length && end(x) - top(page[0]) > cap * (page.length === 1 && page[0].matches(".sim-ticket, p") ? 1.3 : 1)) { B.pages.push(page); page = []; }
            if (head) page.push(head); page.push(x);
          });
          if (page.length) B.pages.push(page);
          if (B.pages.length > 1) turn(pane, 0);
        }
      }
      numbers();
    }
    root.addEventListener("input", () => numbers()); root.addEventListener("click", () => setTimeout(numbers));
    if (question) { root.appendChild(pager); new ResizeObserver(() => { if (root.clientHeight > 330 && shown && !books.has(shown)) paginate(shown); }).observe(root); }
    open(0);

    // ---------- drop zones ----------
    const chipOf = (kind, id) => item.chips[kind].find((c) => c.id === id);
    const face = (c) => `<span class="sim-ico">${c.svg || ""}</span><span>${c.id}</span>`;
    function drawDrop(id) {
      const c = value[id] && chipOf(item.answers[id].kind, value[id]);
      ctl[id].innerHTML = c ? face(c) : '<span class="sim-qm">?</span>';
      ctl[id].classList.toggle("filled", !!c);
      ctl[id].setAttribute("aria-label", item.answers[id].label + ": " + (value[id] || "trống"));
    }
    const put = (id, v) => { value[id] = v; drawDrop(id); };
    function closeMenu() { if (menu) { menu.remove(); menu = null; } }
    function openMenu(id) {
      closeMenu();
      const kind = item.answers[id].kind, d = ctl[id];
      menu = el("div", "sim-menu");
      item.chips[kind].forEach((c) => { const b = button("sim-chip"); b.innerHTML = face(c); b.addEventListener("click", () => { put(id, c.id); closeMenu(); d.focus({ preventScroll: true }); }); menu.appendChild(b); });
      if (value[id]) { const b = button("sim-chip", "Bỏ trống"); b.addEventListener("click", () => { put(id, ""); closeMenu(); d.focus({ preventScroll: true }); }); menu.appendChild(b); }
      root.appendChild(menu);
      const r = d.getBoundingClientRect(), s = root.getBoundingClientRect();
      menu.style.left = Math.max(4, Math.min(r.left - s.left, s.width - menu.offsetWidth - 6)) + "px";
      menu.style.top = (r.bottom - s.top + 4) + "px";
      menu.querySelector("button").focus({ preventScroll: true });
    }
    root.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
    root.addEventListener("click", (e) => {
      if (menu && !e.target.closest(".sim-menu, .sim-drop")) closeMenu();
      const hot = e.target.closest("[data-show]");
      if (!hot) return;
      const pane = hot.closest(".sim-pane");
      pane.querySelectorAll("[data-show]").forEach((h) => h.setAttribute("aria-pressed", String(h === hot)));
      pane.querySelectorAll(".sim-info").forEach((p) => { p.hidden = p.dataset.panel !== hot.dataset.show; });
    });
    function select(chip) { selected = chip; root.querySelectorAll(".sim-pal .sim-chip").forEach((b) => b.setAttribute("aria-pressed", String(!!chip && b.dataset.kind === chip.kind && b.dataset.chip === chip.id))); }
    function drag(e, kind, c) {   // pointer events: same code for mouse and touch
      if (locked || e.button) return;
      const sx = e.clientX, sy = e.clientY; let ghost = null;
      const move = (m) => {
        if (!ghost && Math.hypot(m.clientX - sx, m.clientY - sy) < 6) return;
        if (!ghost) { closeMenu(); ghost = el("div", "sim-chip pbq-ghost"); ghost.innerHTML = face(c); document.body.appendChild(ghost); }
        ghost.style.left = m.clientX + "px"; ghost.style.top = m.clientY + "px";
      };
      const end = (u) => {
        ["pointermove", "pointerup", "pointercancel"].forEach((n, i) => removeEventListener(n, i ? end : move));
        if (!ghost) return;
        ghost.remove(); dragged = true; setTimeout(() => { dragged = false; });
        if (u.type === "pointercancel") return;
        const over = document.elementFromPoint(u.clientX, u.clientY), d = over && over.closest(".sim-drop");
        const id = d && ids.find((k) => ctl[k] === d);
        if (id && item.answers[id].kind === kind) { put(id, c.id); select(null); }
      };
      addEventListener("pointermove", move); addEventListener("pointerup", end); addEventListener("pointercancel", end);
    }

    // ---------- turn markers into controls ----------
    root.querySelectorAll(".sim-w").forEach((w) => {
      const { w: type, id } = w.dataset, a = item.answers[id];
      if (type === "p") {
        w.classList.add("sim-pal");
        item.chips[id].forEach((c) => {
          const b = button("sim-chip"); b.innerHTML = face(c); b.dataset.chip = c.id; b.dataset.kind = id; b.setAttribute("aria-pressed", "false");
          b.addEventListener("click", () => { if (!dragged && !locked) select(selected && selected.id === c.id && selected.kind === id ? null : { kind: id, id: c.id }); });
          b.addEventListener("pointerdown", (e) => drag(e, id, c));
          w.appendChild(b);
        });
      } else if (type === "t") terminal(w, item.terms[id], state);
      else if (type === "k") { ctl[id] = el("span", "sim-todo", "☐"); w.appendChild(ctl[id]); }
      else if (type === "d") {
        const d = ctl[id] = button("sim-drop");
        d.addEventListener("click", () => {
          if (locked || dragged) return;
          if (selected && selected.kind === a.kind) { put(id, selected.id); select(null); } else openMenu(id);
        });
        w.appendChild(d); drawDrop(id);
      } else if (type === "s") {
        const s = ctl[id] = el("select", "sim-sel"); s.setAttribute("aria-label", a.label);
        if (!a.init) s.appendChild(el("option", "", "— select —")).value = "";
        shuffle(a.opts).forEach((o) => { s.appendChild(el("option", "", o)).value = o; });
        s.value = value[id];
        s.addEventListener("change", () => { value[id] = s.value; reveal(); });
        w.appendChild(s);
      } else if (type === "i") {
        const s = ctl[id] = el("input", "sim-in"); s.type = "text"; s.value = value[id]; s.autocomplete = "off"; s.spellcheck = false; s.setAttribute("aria-label", a.label);
        s.addEventListener("input", () => { value[id] = s.value; });
        w.appendChild(s);
      }
    });
    // data-after="id": hidden until that answer has a value (chat turns)
    function reveal() { root.querySelectorAll("[data-after]").forEach((e) => { e.hidden = !locked && !value[e.dataset.after]; }); }
    reveal();
    const orphan = ids.filter((id) => !ctl[id]);
    if (orphan.length) console.error("[sim] no control for", item.title, orphan);

    return {
      root, addTab,
      blanks: () => ids.filter((id) => !item.answers[id].done && !String(value[id]).trim()).length,
      submit() {
        locked = true; closeMenu(); select(null); reveal(); setTimeout(numbers);
        return ids.map((id, i) => {
          const a = item.answers[id], v = String(value[id]).trim(), c = ctl[id];
          const ok = a.done ? !!a.done(state) : a.test ? !!(v && a.test(v, (k) => String(value[k]).trim())) : v === a.a;
          c.disabled = true; c.classList.add(ok ? "ok" : "bad");
          c.parentNode.appendChild(el("span", "sim-mark " + (ok ? "ok" : "bad"), (ok ? "✓ " : "✗ ") + (i + 1)));
          return { n: i + 1, label: a.label, obj: a.obj || item.obj, chosen: a.done ? (ok ? "đã làm" : "chưa làm xong") : !v ? EMPTY : a.secret ? "(đã nhập, không hiện)" : v, correct: a.a, ok, why: a.why };
        });
      }
    };
  }

  function mount(root, cfg) {
    if (window.I18N) I18N.deep(cfg);
    const items = cfg.items, total = items.reduce((n, it) => n + Object.keys(it.answers).length, 0);
    const menu = el("nav", "sim-list"); menu.setAttribute("aria-label", "Danh sách mô phỏng");
    root.appendChild(menu);
    const boxes = items.map((item, n) => {
      const box = el("section", "widget sim"); box.id = "sim-" + (n + 1);
      const pick = button("sim-pick"); pick.innerHTML = `<b>${n + 1}. ${item.title}</b><span>${item.core} · ${Object.keys(item.answers).length} ý · ~${item.minutes} phút</span>`;
      pick.addEventListener("click", () => open(n, true));
      menu.appendChild(pick);

      box.appendChild(el("p", "pbq-kicker", `Mô phỏng ${n + 1} / ${items.length} · ${item.core} · objective ${item.obj}`));
      const small = phone(), h = el("h2", "sim-h", item.title); box.classList.toggle("framed", small);
      if (small) {
        const top = el("div", "sim-top"), prev = button("chip sq", "‹"), next = button("chip sq", "›"); prev.setAttribute("aria-label", "Bài trước"); next.setAttribute("aria-label", "Bài tiếp");
        prev.disabled = !n; next.disabled = n === items.length - 1; prev.addEventListener("click", () => open(n - 1, true)); next.addEventListener("click", () => open(n + 1, true));
        top.append(prev, h, next); box.appendChild(top);
      } else box.appendChild(h);
      const q = el("div", "sim-q"); q.innerHTML = `<div class="en-t">${item.q}</div><div class="vi-t">${item.vi}</div>`;
      const slot = el("div"), row = el("div", "sim-actions"), fb = el("div", "pbq-fb"); fb.setAttribute("aria-live", "polite");
      const send = button("btn", "Nộp bài"), reset = button("btn ghost", "Reset All"), hide = button("btn ghost", "Hide Question");
      row.append(send, reset); if (small) box.append(slot, fb, row); else { row.append(hide); box.append(q, slot, row, fb); } root.appendChild(box);

      let ctl, sent = false, warned = false, done = false;
      const start = () => { ctl = build(item, box.id, small && q); slot.replaceChildren(ctl.root); fb.replaceChildren(); warned = done = false; send.hidden = false; reset.textContent = "Reset All"; };
      hide.addEventListener("click", () => { q.hidden = !q.hidden; hide.textContent = q.hidden ? "Show Question" : "Hide Question"; });
      reset.addEventListener("click", start);
      send.addEventListener("click", () => {
        if (done) return;
        const blanks = ctl.blanks();
        if (blanks && !warned) { warned = true; fb.textContent = `Còn ${blanks} ô trống (nhớ xem hết các tab). Ô trống tính là sai. Bấm lần nữa để vẫn nộp.`; return; }
        done = true;
        const res = ctl.submit(), right = res.filter((r) => r.ok).length;
        if (!sent) res.forEach((r) => { if (window.Results) Results.quizAnswer("sim", total, { n: `${n + 1}.${r.n}`, obj: `${r.obj} (${item.core})`, q: `${item.title}: ${r.label}`, chosen: r.chosen, correct: r.correct, ok: r.ok }); });
        const rv = small ? el("div", "pbq-fb") : fb; fb.replaceChildren();
        rv.replaceChildren(el("p", "sim-score", `Đúng ${right}/${res.length} ý` + (sent ? " (làm lại, không ghi vào kết quả)" : "")));
        const ol = el("ol", "sim-review");
        res.forEach((r) => {
          const li = el("li", r.ok ? "ok" : "bad");
          li.appendChild(el("strong", "", (r.ok ? "✓ " : "✗ ") + r.label));
          if (!r.ok) li.appendChild(el("div", "", "Bạn chọn: " + r.chosen));
          li.appendChild(el("div", "sim-right", "Đáp án: " + r.correct));
          if (r.why) li.appendChild(el("div", "sim-why", r.why));
          ol.appendChild(li);
        });
        rv.appendChild(ol); if (small) ctl.addTab("📊 Kết quả", rv);
        if (!sent) { pick.classList.add("done"); pick.lastChild.textContent = `Đúng ${right}/${res.length}`; }
        sent = true; send.hidden = true; reset.textContent = "Làm lại (không ghi điểm)";
      });
      start();
      return box;
    });
    function open(n, go) {
      if (go && phone()) { requestAnimationFrame(() => boxes[n].scrollIntoView({ block: "start" })); const p = menu.children[n]; menu.scrollTo({ left: p.offsetLeft - menu.offsetLeft - 12 }); }
      boxes.forEach((b, i) => { b.hidden = i !== n; menu.children[i].setAttribute("aria-pressed", String(i === n)); }); }
    open(Math.max(0, items.findIndex((_, i) => location.hash === "#sim-" + (i + 1))));
  }
  return { mount };
})();
