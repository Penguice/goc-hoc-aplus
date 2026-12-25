// Abbreviation helper (needs abbr-data.js loaded first). On every page it:
//  1. wraps each abbreviation in reading text with <abbr class="ab"> — hover, focus or tap shows
//     "English full form · nghĩa tiếng Việt" in a small popover;
//  2. adds a "Từ viết tắt trong trang này" table (before the export panel / footer) listing every abbreviation
//     found anywhere on the page, including quiz options and drill decks that are not annotated inline;
//  3. warns in the console about upper-case tokens missing from ABBR, so new lessons can be checked.
// Answer areas (quiz options, test options, ordering chips, inputs, buttons) are NOT annotated: the full form
// could give the answer away. Their abbreviations still appear in the table at the end of the page.
// Opt-outs: <body data-no-abbr-list> (no end-of-page table), class="no-abbr" on any element (skip annotation).
(function () {
  const D = window.ABBR || {}, IGNORE = new Set(window.ABBR_IGNORE || []);
  const entries = (k) => (Array.isArray(D[k][0]) ? D[k] : [D[k]]);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

  // Single letters need context, otherwise the English article "A" would be annotated.
  const SPECIAL = { A: /(?<=bản ghi )A(?![\w-])|(?<![\w-])A(?= record)|^A$/ };
  const keys = Object.keys(D).filter((k) => !SPECIAL[k]).sort((a, b) => b.length - a.length);
  const RE = new RegExp("(?<![A-Za-z0-9+\\-])(" + keys.map(esc).join("|") + ")(?![A-Za-z0-9+]|-[A-Za-z0-9])", "g");

  const SKIP = "script,style,code,textarea,input,select,button,svg,abbr,.opts,.test-opts,.order,.abbr-list,.abbr-pop,.results-export,.home-fab,.no-abbr";
  const host = () => document.querySelector("main") || document.body;

  function wrapText(node) {
    const text = node.nodeValue;
    const hits = [];
    let m;
    RE.lastIndex = 0;
    while ((m = RE.exec(text))) hits.push([m.index, m[1]]);
    for (const [k, re] of Object.entries(SPECIAL)) {
      const r = new RegExp(re.source, "g"); let s;
      while ((s = r.exec(text))) { hits.push([s.index, k]); if (!s[0].length) r.lastIndex++; }
    }
    if (!hits.length) return;
    hits.sort((a, b) => a[0] - b[0]);
    const frag = document.createDocumentFragment();
    let pos = 0;
    for (const [i, k] of hits) {
      if (i < pos) continue;
      frag.appendChild(document.createTextNode(text.slice(pos, i)));
      const ab = document.createElement("abbr");
      ab.className = "ab"; ab.dataset.k = k; ab.tabIndex = 0; ab.textContent = k;
      frag.appendChild(ab);
      pos = i + k.length;
    }
    frag.appendChild(document.createTextNode(text.slice(pos)));
    node.parentNode.replaceChild(frag, node);
  }

  function annotate(root) {
    if (!root || (root.nodeType === 1 && root.closest(SKIP))) return;
    // a text node can be detached again before the observer runs (drill/quiz re-render) — skip it then
    if (root.nodeType === 3) { if (root.parentElement && !root.parentElement.closest(SKIP)) wrapText(root); return; }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.nodeValue.trim() && !n.parentElement.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT)
    });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(wrapText);
  }

  // ---------- popover ----------
  const pop = document.createElement("div");
  pop.className = "abbr-pop"; pop.setAttribute("role", "tooltip"); pop.id = "abbr-pop"; pop.hidden = true;
  let current = null;
  function show(ab) {
    const k = ab.dataset.k; if (!D[k]) return;
    pop.innerHTML = `<b>${k}</b>` + entries(k).map(([en, vi, ctx]) =>
      `<span class="ap-en">${en}${ctx ? ` <i>(${ctx})</i>` : ""}</span><span class="ap-vi">${vi}</span>`).join("");
    pop.hidden = false;
    const r = ab.getBoundingClientRect(), w = Math.min(320, innerWidth - 24);
    pop.style.maxWidth = w + "px";
    const left = Math.max(12, Math.min(r.left + scrollX, scrollX + innerWidth - w - 12));
    pop.style.left = left + "px";
    pop.style.top = (r.bottom + scrollY + 6) + "px";
    ab.setAttribute("aria-describedby", "abbr-pop");
    current = ab;
  }
  function hide() { pop.hidden = true; if (current) current.removeAttribute("aria-describedby"); current = null; }
  document.addEventListener("mouseover", (e) => { const ab = e.target.closest && e.target.closest("abbr.ab"); if (ab) show(ab); });
  document.addEventListener("mouseout", (e) => { if (e.target.closest && e.target.closest("abbr.ab")) hide(); });
  document.addEventListener("focusin", (e) => { if (e.target.matches && e.target.matches("abbr.ab")) show(e.target); });
  document.addEventListener("focusout", (e) => { if (e.target.matches && e.target.matches("abbr.ab")) hide(); });
  document.addEventListener("click", (e) => {
    const ab = e.target.closest && e.target.closest("abbr.ab");
    if (ab) { if (current === ab && !pop.hidden) hide(); else show(ab); } else if (!e.target.closest(".abbr-pop")) hide();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hide(); });
  addEventListener("scroll", () => { if (current) show(current); }, { passive: true });

  // ---------- end-of-page table ----------
  function pageStrings() {
    // join text nodes with spaces: textContent would glue neighbouring table cells together ("TCPUDP")
    const w = document.createTreeWalker(host(), NodeFilter.SHOW_TEXT);
    const parts = []; while (w.nextNode()) { if (!w.currentNode.parentElement.closest("script,style,.abbr-list,.abbr-pop")) parts.push(w.currentNode.nodeValue); }
    const out = [parts.join(" ")];
    for (const name of Object.keys(window)) {
      if (!/(_DECKS|^BANK_|_CARDS$|^OBJ_|^PORTS$|^T568B$)/.test(name)) continue;
      // picture-question fields (file names, Commons URLs, photo credits) are not reading text
      try { out.push(JSON.stringify(window[name], (k, v) => (k === "img" || k === "src" || k === "credit" ? undefined : v))); } catch {}
    }
    return out.join("\n");
  }
  function found(text) {
    const set = new Set();
    let m; RE.lastIndex = 0;
    while ((m = RE.exec(text))) set.add(m[1]);
    if (/bản ghi A(?![\w-])|(?<![\w-])A record|"A"/.test(text) || [...set].some((k) => k === "AAAA" || k === "CNAME")) set.add("A");
    return [...set].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
  }
  function renderList(text) {
    if (document.body.hasAttribute("data-no-abbr-list")) return;
    const list = found(text);
    if (!list.length) return;
    const el = document.createElement("details");
    el.className = "abbr-list"; el.open = true;
    const inLessons = /\/(lessons|tests|reference)\//.test(location.pathname);
    el.innerHTML = `<summary>📖 Từ viết tắt trong trang này (${list.length})</summary>
      <table><thead><tr><th>Viết tắt</th><th>Từ gốc (English)</th><th>Nghĩa tiếng Việt</th></tr></thead><tbody>${
        list.map((k) => entries(k).map(([en, vi, ctx], i) =>
          `<tr><td class="port">${i ? "" : k}</td><td>${en}${ctx ? ` <i>(${ctx})</i>` : ""}</td><td>${vi}</td></tr>`).join("")).join("")
      }</tbody></table>
      <p class="abbr-more">Tất cả từ viết tắt của khoá học: <a href="${inLessons ? "../" : ""}reference/tu-viet-tat.html">Từ điển viết tắt</a>.</p>`;
    // always the last block of the page, after the nav links
    host().appendChild(el);
  }

  // ---------- coverage check for authors ----------
  function checkCoverage(raw) {
    const missing = new Set();
    for (let t of raw.split(/[\s,.;:()[\]{}'"“”«»·—–|!?…→←↔=<>\\]+/)) {
      t = t.replace(/^[-/+]+|[-/]+$/g, "");
      if (!t || /[^\x00-\x7F]/.test(t)) continue;               // Vietnamese words (KHÔNG, NHẬN…) are not abbreviations
      const caps = t.replace(/[^A-Z]/g, "").length;
      if (caps < 2 || D[t] || IGNORE.has(t) || /^[A-Z][a-z]+[A-Z][a-z]/.test(t)) continue;  // CamelCase names: DisplayPort, MySQL
      if (D[t.replace(/^[\d.]+/, "")]) continue;  // "2.4GHz", "10Gbps": number + known unit
      if (D[t.replace(/\d+$/, "")]) continue;  // "RAID5" = RAID + level number
      if (t.split(/[-/+]/).every((p) => !p || D[p] || IGNORE.has(p) || /^\d+$/.test(p) || p.replace(/[^A-Z]/g, "").length < 2)) continue;
      missing.add(t);
    }
    if (missing.size) console.warn("[abbr] Chưa có trong ABBR:", [...missing].sort().join(" "));
    window.__abbrMissing = [...missing];
  }

  function init() {
    document.body.appendChild(pop);
    const text = pageStrings();
    annotate(host());
    renderList(text);
    checkCoverage(text);
    new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach((n) => {
      if (n.nodeType === 1 && (n.matches("abbr.ab") || n.closest(".abbr-list"))) return;
      annotate(n);
    }))).observe(host(), { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.Abbr = { annotate, found };
})();
