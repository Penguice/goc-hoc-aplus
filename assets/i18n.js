// Site language. The pages are written in Vietnamese; in English mode every block of text is swapped for its translation while the
// page loads. Translations: assets/en/*.js, keyed by a hash of the Vietnamese text (so an edited sentence simply falls back to
// Vietnamese until it is translated again; tools/i18n.html lists what is missing). Load right after </main>, before the other scripts.
//   I18N.tr(text)    translation of one string (or the string itself)      I18N.deep(obj)  translate every string of a data object
window.I18N = (function () {
  const EN = document.documentElement.lang === "en", VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  const D = {}, SRC = new Map(), RULES = [], missing = new Set(), done = new WeakSet();
  const norm = (s) => s.replace(/\s+/g, " ").trim();
  const key = (s) => { s = norm(s); let h = 2166136261, g = 5381; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h = Math.imul(h ^ c, 16777619); g = (Math.imul(g, 33) + c) | 0; } return (h >>> 0).toString(36) + ((g >>> 0) % 1296).toString(36); };
  const add = (o) => Object.assign(D, o), rule = (re, fn) => RULES.push([re, fn]);
  function tr(s) {
    if (!EN || typeof s !== "string" || !/\S/.test(s)) return s;
    let hit = D[key(s)];
    if (hit == null && /[&<>]/.test(s) && !/<\w/.test(s)) {   // "a > b" in a script is "a &gt; b" in a page
      const enc = /&(amp|lt|gt);/.test(s), dec = (t) => t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"), cod = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      hit = D[key(enc ? dec(s) : cod(s))]; if (hit != null) hit = enc ? cod(hit) : dec(hit);
    }
    if (hit != null) return s.match(/^\s*/)[0] + hit + s.match(/\s*$/)[0];
    if (!VI.test(s)) return s;
    const n = norm(s);
    for (const [re, fn] of RULES) { const m = n.match(re); if (m) return s.match(/^\s*/)[0] + (typeof fn === "string" ? n.replace(re, fn) : fn(...m)) + s.match(/\s*$/)[0]; }
    missing.add(n); return s;
  }
  // "vi" = Vietnamese subtitle of an English question: never shown in English mode
  function deep(o, seen = new Set()) {
    if (!EN || !o || typeof o !== "object" || seen.has(o)) return o; seen.add(o);
    for (const k of Object.keys(o)) { if (k === "vi") continue; const v = o[k]; if (k === "q" && Array.isArray(v)) continue; if (typeof v === "string") { o[k] = tr(v); if (o[k] !== v) SRC.set(o[k], v); } else if (v && typeof v === "object") deep(v, seen); }
    return o;
  }
  const BLOCK = "td,th,p,li,h1,h2,h3,h4,figcaption,summary,div.what,div.obj,div.ask,div.meta>span,span.t,span.s,button,option,label,dt,dd,legend,title,a,b,small,span,strong,em";
  const HARD = "td,th,p,li,h1,h2,h3,h4,figcaption,summary,div,ul,ol,table,section,details,dl,button";
  const SKIP = ".vi-t,.en-t,script,style,textarea,code,[data-no-i18n],.abbr-pop";
  const ATTR = ["title", "aria-label", "placeholder", "alt", "data-caption", "data-tip"];
  // units(el): the smallest blocks whose whole innerHTML is one translation
  function units(root, fn) {
    const walk = (e) => {
      if (e.matches(SKIP)) return;
      const inner = e.querySelector(HARD), own = [...e.childNodes].some((n) => n.nodeType === 3 && /\S/.test(n.nodeValue));
      if (own && !inner && !e.querySelector(".vi-t,.en-t")) return fn(e);
      if (!own && !inner && e.children.length && e.matches("p,td,th,li,h1,h2,h3,h4,figcaption,summary") && !e.querySelector(".vi-t,.en-t")) return fn(e);
      e.childNodes.forEach((n) => { if (n.nodeType === 3 && /\S/.test(n.nodeValue)) fn(n); });
      [...e.children].forEach(walk);
    };
    walk(root);
  }
  function apply(root) {
    if (!EN || root.nodeType !== 1 || root.closest(SKIP)) return;
    units(root, (n) => {
      if (n.nodeType === 3) { const t = tr(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; return; }
      if (done.has(n)) return;
      const html = n.innerHTML, t = tr(html); if (t === html) { if (VI.test(html) && n.children.length) fallback(n); return; }
      if (n.matches("td,th,h2,h3,strong")) n.dataset.vi = norm(n.textContent);
      n.innerHTML = t; done.add(n);
    });
    [root, ...root.querySelectorAll(ATTR.map((a) => `[${a}]`).join())].forEach((e) => ATTR.forEach((a) => { const v = e.getAttribute && e.getAttribute(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } }));
  }
  function fallback(n) { const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); const l = []; while (w.nextNode()) l.push(w.currentNode); l.forEach((x) => { if (!x.parentElement.closest(SKIP)) { const t = tr(x.nodeValue); if (t !== x.nodeValue) x.nodeValue = t; } }); }
  function watch() {
    new MutationObserver((ms) => ms.forEach((m) => {
      if (m.type === "characterData") { const n = m.target; if (n.parentElement && !n.parentElement.closest(SKIP) && VI.test(n.nodeValue)) { const t = tr(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; } return; }
      if (m.type === "attributes") { const v = m.target.getAttribute(m.attributeName); if (v && VI.test(v)) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } return; }
      m.addedNodes.forEach((n) => { if (n.nodeType === 3) { if (n.parentElement && !n.parentElement.closest(SKIP) && VI.test(n.nodeValue)) { const t = tr(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; } } else if (n.nodeType === 1 && (VI.test(n.textContent) || n.matches("[title],[aria-label],[placeholder]") || n.querySelector("[title],[aria-label],[placeholder]"))) apply(n); });
    })).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  }
  function start() {
    api.title0 = document.title; document.title = tr(document.title); apply(document.body); watch();
  }
  // ---------- which translation files this page needs ----------
  const here = document.currentScript ? document.currentScript.src : "";
  if (EN && here) {
    const base = here.replace(/i18n\.js.*/, "en/"), v = (here.match(/\?v=\w+/) || [""])[0], p = location.pathname, f = ["ui"];
    const n = (p.match(/lessons\/(\d{4})/) || [])[1];
    if (!/\/tests\//.test(p)) f.push("models");
    if (n) f.push("l" + n, "scenes", "decks", "cards", "notes"); else if (/\/reference\/on-diem/.test(p)) f.push("ref", "cards", "decks", "banks", ...Array.from({ length: 22 }, (_, i) => "l" + String(i + 1).padStart(4, "0"))); else if (/\/reference\//.test(p)) f.push("ref", ...(/cong-giao/.test(p) ? ["decks"] : [])); else if (/\/tests\/pbq|thuc-hanh/.test(p)) f.push("sims", "tests"); else if (/\/tests\//.test(p)) f.push("banks", "tests");
    if (document.readyState === "loading") { document.write(f.map((x) => `<script src="${base}${x}.js${v}"><\/script>`).join("") + "<script>I18N.start()<\/script>"); }
  }
  // src(text): the Vietnamese original of a translated data string, so that saved results are the same in both languages
  const src = (s) => (typeof s !== "string" ? s : SRC.has(s) ? SRC.get(s) : s.split(": ").map((x) => SRC.get(x) || x).join(": "));
  const api = { EN, D, tr, src, deep, add, rule, key, norm, units, apply, start, missing, VI };
  return api;
})();
