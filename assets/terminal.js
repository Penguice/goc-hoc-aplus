// Simulated terminal for hands-on command practice (no real commands run).
// Usage:
//   <div id="win"></div>
//   <script src="../assets/results.js"></script>  (optional, for the 📤 export)
//   <script src="../assets/terminal.js"></script>
//   <script>Terminal.mount(document.getElementById("win"), { key: "win", label: "Windows", shell: "cmd", user: "alex", tasks: TERM_WIN });</script>
// shell: "cmd" (case-insensitive, C:\ prompt) or "bash" (case-sensitive, user@host:~$ prompt).
// Task: { obj, title, q, vi, accept: ["regex source", ...], answer: "canonical command", out: "output text", hint, why, cwd: "path after this task" }
// The first command typed for a task decides right/wrong (like an exam); hints and "show answer" count as wrong.
// Each finished task reports one answer through Results.quizAnswer, so the export lists every miss with its objective.
window.Terminal = (function () {
  const WIN_CMDS = "ipconfig ping tracert pathping nslookup netstat hostname net gpupdate gpresult sfc chkdsk diskpart format robocopy copy xcopy md mkdir rd rmdir cd chdir dir shutdown winver whoami help tasklist taskkill cls echo type del erase ren move".split(" ");
  const NIX_CMDS = "ls pwd cd mv cp rm mkdir rmdir chmod chown su sudo apt apt-get dnf yum ip ifconfig ping curl dig nslookup traceroute man cat less top ps du df uname nano vi vim grep find kill fsck mount umount clear echo whoami touch head tail passwd systemctl".split(" ");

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

  function mount(root, cfg) {
    if (window.I18N) I18N.deep(cfg);
    const win = cfg.shell !== "bash";
    const tasks = cfg.tasks;
    let i = 0, cwd = cfg.start || (win ? "C:\\Users\\" + (cfg.user || "alex") : "~");
    const host = cfg.host || "ubuntu";
    const prompt = () => (win ? cwd + ">" : `${cfg.user || "alex"}@${host}:${cwd}$ `);
    const state = tasks.map(() => ({ first: null, help: false, done: false }));
    const history = []; let hpos = 0;

    root.classList.add("term-wrap");
    const head = el("p", "term-kicker");
    const card = el("div", "term-task");
    const screen = el("div", "term no-abbr");
    screen.setAttribute("role", "log");
    const out = el("pre", "term-out");
    const line = el("div", "term-line");
    const ps = el("span", "term-ps");
    const input = el("input", "term-in");
    input.type = "text"; input.autocomplete = "off"; input.spellcheck = false;
    input.setAttribute("autocapitalize", "off");
    input.setAttribute("aria-label", "Command");
    line.append(ps, input);
    screen.append(out, line);
    const fb = el("p", "term-fb");
    const bar = el("div", "term-bar");
    const bHint = el("button", "btn ghost", "💡 Gợi ý");
    const bShow = el("button", "btn ghost", "👁 Xem đáp án");
    const bNext = el("button", "btn", "Tình huống tiếp →");
    bNext.hidden = true;
    bar.append(bHint, bShow, bNext);
    const why = el("p", "term-why");
    root.append(head, card, screen, fb, bar, why);

    const bottom = () => { screen.scrollTop = screen.scrollHeight; }; if (window.ResizeObserver) new ResizeObserver(bottom).observe(screen);   // phones: the screen gets lower when the answer or the keyboard appears
    const print = (t) => { out.textContent += t + (t.endsWith("\n") ? "" : "\n"); screen.scrollTop = screen.scrollHeight; };
    const norm = (s) => s.trim().replace(/\s+/g, " ");
    const matches = (t, s) => t.accept.some((a) => new RegExp("^(?:" + a + ")$", win ? "i" : "").test(s));

    function report(k, ok) {
      const t = tasks[k], s = state[k];
      if (window.Results) Results.quizAnswer("term-" + cfg.key, tasks.length, {
        n: `${k + 1} (${cfg.label})`, obj: t.obj, q: t.title, ok,
        chosen: s.first != null ? s.first : (s.help ? "(xem gợi ý / đáp án)" : t.answer), correct: t.answer
      });
    }
    function show() {
      const t = tasks[i];
      head.textContent = `${cfg.label} · tình huống ${i + 1}/${tasks.length} · objective ${t.obj}`;
      card.innerHTML = "";
      const h = el("p", "term-title"); h.textContent = t.title; card.appendChild(h);
      card.appendChild(twoLang(el("p", "term-q"), t.q, t.vi));
      fb.textContent = ""; fb.className = "term-fb"; why.textContent = ""; why.hidden = true;
      bHint.disabled = false; bShow.disabled = false; bNext.hidden = true;
      input.disabled = false; ps.textContent = prompt();
      if (i > 0) input.focus({ preventScroll: true });
    }
    function finish(ok, viaAnswer) {
      const t = tasks[i], s = state[i];
      s.done = true;
      if (t.out) print(t.out);
      if (t.cwd) cwd = t.cwd;
      ps.textContent = prompt();
      fb.className = "term-fb " + (ok ? "ok" : "bad");
      fb.textContent = ok ? "✓ Đúng ngay lần đầu." : viaAnswer ? "Đáp án: " + t.answer : "✓ Đã làm được (tính là sai vì không đúng ngay lần đầu hoặc đã xem gợi ý).";
      why.textContent = t.why || ""; why.hidden = !t.why;
      bHint.disabled = true; bShow.disabled = true;
      report(i, ok);
      if (i < tasks.length - 1) bNext.hidden = false;
      else { input.disabled = true; const end = el("p", "term-end", "Đã xong cả " + tasks.length + " tình huống. Gửi kết quả ở khung 📤 bên dưới."); fb.after(end); }
    }
    function run(raw) {
      const s = norm(raw);
      print(prompt() + raw);
      if (!s) return;
      history.push(raw); hpos = history.length;
      const t = tasks[i], st = state[i];
      if (st.done) { fb.className = "term-fb"; fb.textContent = "Tình huống này đã xong. Bấm \"Tình huống tiếp\"."; return; }
      const first = s.split(" ")[0], name = win ? first.toLowerCase().replace(/\.exe$/, "") : first;
      if ((win && name === "cls") || (!win && name === "clear")) { out.textContent = ""; return; }
      if (matches(t, s)) { finish(st.first == null && !st.help, false); return; }
      if (st.first == null) st.first = s;
      const known = (win ? WIN_CMDS : NIX_CMDS).includes(name === "sudo" ? (s.split(" ")[1] || "sudo") : name) || (!win && name === "sudo");
      if (!known) print(win ? `'${s.split(" ")[0]}' is not recognized as an internal or external command,\noperable program or batch file.` : `${s.split(" ")[0]}: command not found`);
      fb.className = "term-fb bad";
      fb.textContent = known ? "Lệnh có thật, nhưng chưa làm đúng việc được giao (hoặc sai tham số). Đọc lại yêu cầu rồi thử lại." : "Không có lệnh này. Kiểm tra chính tả.";
    }

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); const v = input.value; input.value = ""; run(v); }
      else if (e.key === "ArrowUp") { if (hpos > 0) { hpos--; input.value = history[hpos]; } e.preventDefault(); }
      else if (e.key === "ArrowDown") { if (hpos < history.length - 1) { hpos++; input.value = history[hpos]; } else { hpos = history.length; input.value = ""; } e.preventDefault(); }
    });
    screen.addEventListener("click", () => { if (!input.disabled) input.focus(); });
    bHint.addEventListener("click", () => { state[i].help = true; fb.className = "term-fb"; fb.textContent = "💡 " + tasks[i].hint; input.focus(); });
    bShow.addEventListener("click", () => { state[i].help = true; print(prompt() + tasks[i].answer); finish(false, true); });
    bNext.addEventListener("click", () => { i++; show(); if (root.classList.contains("framed")) root.scrollIntoView({ block: "start" }); });
    if (window.fitHeight && fitHeight()) root.classList.add("framed");
    print(cfg.banner || (win ? "Microsoft Windows [Version 10.0.26100]\n(c) Microsoft Corporation. All rights reserved.\n" : "Welcome to Ubuntu 24.04 LTS\n"));
    show();
  }
  return { mount };
})();
