// Author checks, run from the browser console of http://localhost:8765/tools/i18n.html (load this file first with a script tag).
// They answer quizzes for real, so run them on a second server with its own data folder: py tools/serve.py 8770 <some folder>
//   auditAll(pages, width)   opens every page and every stop: overflow, errors, Vietnamese left over in English mode
//   modelsOf(pages, "vi")    which 3D model each picture got; compare with "en"
//   playAll(pages)           clicks through pictures, scenes, quizzes, cards, tests, PBQs, terminals
window.auditEN = async (pages, w, wait = 900) => {
  const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i, out = {};
  for (const p of pages) {
    const f = document.createElement("iframe"); f.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:900px;border:0;background:#fff;z-index:9`; document.body.append(f);
    const errs = []; f.src = "/" + p + (p.includes("?") ? "" : "?a=" + Math.random());
    await new Promise((r) => { f.onload = r; });
    f.contentWindow.addEventListener("error", (e) => errs.push(e.message)); await new Promise((r) => setTimeout(r, wait));
    const W = f.contentWindow, d = W.document, left = new Set();
    const collect = () => {
    const tw = d.createTreeWalker(d.body, 4); while (tw.nextNode()) { const n = tw.currentNode, e = n.parentElement; if (!VI.test(n.nodeValue) || e.closest("script,style,textarea,.vi-t,[data-no-i18n],.abbr-list,noscript")) continue; left.add(n.nodeValue.trim().slice(0, 700)); }
    d.querySelectorAll("[title],[aria-label],[placeholder],[alt]").forEach((e) => ["title", "aria-label", "placeholder", "alt"].forEach((a) => { const v = e.getAttribute(a); if (v && VI.test(v) && !e.closest(".vi-t")) left.add(a + "=" + v.slice(0, 400)); }));
    };
    collect(); let over = 0; const ov = () => { const x = d.documentElement.scrollWidth - W.innerWidth; if (x > over) over = x; }; ov();
    let ex = 0, tiles = 0; const stops = [...d.querySelectorAll(".track button, .track a")].filter((b) => !b.getAttribute("href") || b.getAttribute("href").startsWith("#"));
    for (const b of stops) { b.click(); await new Promise((r) => setTimeout(r, 260)); collect(); ov(); ex += [...d.querySelectorAll(".ex")].filter((e) => e.offsetParent).length; tiles += [...d.querySelectorAll(".tile")].filter((e) => e.offsetParent).length; }
    const o = { lang: d.documentElement.lang, title: d.title, over, ex, tiles, scenes: d.querySelectorAll(".scene").length, steps: stops.length, vit: [...d.querySelectorAll(".vi-t")].filter((e) => e.offsetParent).length, left: [...left] };
    if (errs.length) o.errs = errs; out[p] = o; f.remove();
  }
  return out;
};

window.auditAll = async (pages, w, n = 4) => { const out = {}, q = pages.slice(); const run = async () => { while (q.length) { const p = q.shift(); try { Object.assign(out, await auditEN([p], w, 700)); } catch (e) { out[p] = { errs: [String(e)], left: [] }; } } }; await Promise.all(Array.from({ length: n }, run)); return out; };
// which 3D model every tile got, per page: must be the same list in both languages
window.modelsOf = async (pages, lang, n = 5) => {
  localStorage.setItem("aplus:ui", lang); const out = {}, q = pages.slice();
  const run = async () => { while (q.length) { const p = q.shift(), f = document.createElement("iframe"); f.style.cssText = "position:fixed;left:0;top:0;width:1200px;height:900px;border:0;z-index:9"; document.body.append(f); f.src = "/" + p + "?m=" + Math.random(); await new Promise((r) => { f.onload = r; }); await new Promise((r) => setTimeout(r, 500));
    const d = f.contentWindow.document, L = [], seen = new Set(), grab = () => d.querySelectorAll(".ex").forEach((e, i) => { if (seen.has(e)) return; seen.add(e); const t = [...e.querySelectorAll(".tile")]; L.push(t.map((x) => { return x.dataset.m; }).join(",")); });
    for (const b of [...d.querySelectorAll(".track button")]) { b.click(); await new Promise((r) => setTimeout(r, 160)); grab(); } grab(); out[p] = L; f.remove(); } };
  await Promise.all(Array.from({ length: n }, run)); return out;
};
// plays a page: every picture, scene step, quiz option, card, order, test, case. Returns Vietnamese still visible afterwards.
window.playEN = async (p) => {
  const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i, zz = (t) => new Promise((r) => setTimeout(r, t));
  const f = document.createElement("iframe"); f.style.cssText = "position:fixed;left:0;top:0;width:1100px;height:900px;border:0;z-index:9;background:#fff"; document.body.append(f); f.src = "/" + p + "?p=" + Math.random(); await new Promise((r) => { f.onload = r; });
  const W = f.contentWindow, d = W.document, left = new Set(), errs = []; W.addEventListener("error", (e) => errs.push(e.message)); W.confirm = () => false; await zz(500);
  const col = async () => { await null; await null; const tw = d.createTreeWalker(d.body, 4); while (tw.nextNode()) { const n = tw.currentNode, e = n.parentElement; if (VI.test(n.nodeValue) && !e.closest("script,style,textarea,.vi-t,.abbr-list,.abbr-pop")) left.add(n.nodeValue.trim().slice(0, 300)); } d.querySelectorAll("textarea.rx-text").forEach((t) => t.value.split("\n").forEach((l) => VI.test(l) && left.add("TXT " + l.trim().slice(0, 200)))); };
  const vis = (q) => [...d.querySelectorAll(q)].filter((e) => e.offsetParent && !e.disabled), done = new WeakSet(), n = {};
  const inc = (k) => { n[k] = (n[k] || 0) + 1; };
  const stopsPlay = async () => {
    for (const e of vis(".ex")) { if (done.has(e)) continue; done.add(e);
      for (const t of e.querySelectorAll(".tile")) { t.click(); await zz(12); inc("tile"); await col(); const c = e.querySelector(".ex-chips button"); if (c) { c.click(); await zz(8); await col(); } }
      for (const b of e.querySelectorAll(".ex-bar .chip, .ex-tools .chip")) if (!b.hidden) { b.click(); await zz(12); await col(); const w = e.querySelector(".ex-tiles .tile:last-child"); if (e.classList.contains("quizzing") && w) { w.click(); await zz(8); await col(); } }
      const s = e.querySelector('[data-q="skip"]'); if (s) { s.click(); await zz(20); await col(); } const x = e.querySelector('[data-q="exit"]'); if (x) { x.click(); await zz(10); await col(); } }
    for (const s of vis(".scene")) { if (done.has(s)) continue; done.add(s); for (let i = 0; i < 14; i++) { const a = s.querySelector(".sc-show"); if (a && a.offsetParent) { a.click(); await zz(60); await col(); } const nx = s.querySelector(".sc-next"); if (!nx || nx.disabled) break; nx.click(); await zz(60); inc("step"); await col(); } }
    for (const m of d.querySelectorAll(".mcq")) { if (done.has(m)) continue; done.add(m); const o = m.querySelectorAll(".opt"); if (o.length) { o[0].click(); inc("mcq"); await zz(4); } } await col();
    for (const w of vis(".drill")) { if (done.has(w)) continue; done.add(w); for (const mb of [...w.querySelectorAll(".modes button")]) { mb.click(); for (let i = 0; i < 40; i++) { const inp = w.querySelector("form input"); if (!inp || inp.disabled) break; w.querySelector("form .skip").click(); inc("card"); await col(); w.querySelector("form").requestSubmit(); await zz(1); } } }
    for (const w of vis(".order, .ordering, [id^=order]")) { if (done.has(w)) continue; done.add(w); for (let i = 0; i < 60; i++) { const c = [...w.querySelectorAll(".chip")].filter((x) => x.offsetParent && !x.disabled); if (!c.length) break; c[i % c.length].click(); await zz(1); inc("order"); } await col(); }
  };
  const st = [...d.querySelectorAll(".track button")]; if (st.length) for (const b of st) { b.click(); await zz(90); await stopsPlay(); } else await stopsPlay();
  const beg = d.querySelector(".test-begin"); if (beg) { beg.click(); await zz(80); await col(); const all = [...d.querySelectorAll("button")].find((b) => /Show all/.test(b.textContent)); if (all) all.click(); d.querySelectorAll(".test-q").forEach((q, i) => { if (i % 5) { q.querySelector("input").click(); inc("test"); } }); await zz(30); await col(); const s = d.querySelector(".test-submit"); s.click(); await zz(30); await col(); s.click(); await zz(150); await col(); n.score = (d.querySelector(".test-score") || {}).textContent; }
  for (const b of d.querySelectorAll(".pbq-submit .btn")) { b.click(); await zz(3); await col(); b.click(); await zz(3); inc("pbq"); } await col();
  for (const k of d.querySelectorAll(".sim-pick")) { k.click(); await zz(40); inc("sim"); await col(); const box = d.querySelector(".sim:not([hidden])"); for (const t of box ? box.querySelectorAll('[role=tab], .sim-tab, .sim-tabs button') : []) { t.click(); await zz(6); await col(); } const s = box && [...box.querySelectorAll(".sim-actions .btn")][0]; if (s) { s.click(); await zz(6); await col(); s.click(); await zz(12); await col(); } }
  for (const t of d.querySelectorAll("#win, #nix")) { const inp = t.querySelector("input"); if (!inp) continue; const go = (v) => { inp.value = v; inp.dispatchEvent(new W.KeyboardEvent("keydown", { key: "Enter", bubbles: true })); if (inp.form) inp.form.requestSubmit(); }; go("foo"); await zz(5); await col(); go("dir"); await zz(5); await col(); for (let i = 0; i < 20; i++) { const b = [...t.querySelectorAll(".term-bar button")]; if (!b[0].disabled) b[0].click(); await col(); if (!b[1].disabled) b[1].click(); await zz(4); inc("term"); await col(); if (b[2].hidden) break; b[2].click(); await zz(4); await col(); } }
  await col(); f.remove(); return { n, errs, left: [...left] };
};
window.playAll = async (pages, k = 4) => { const out = {}, q = pages.slice(); await Promise.all(Array.from({ length: k }, async () => { while (q.length) { const p = q.shift(); try { out[p] = await playEN(p); } catch (e) { out[p] = { n: {}, errs: ["HARNESS " + e.message], left: [] }; } } })); return out; };
// live pictures (demo.js): what every tile shows. "3d" real hardware, "demo" + its key, "photo", "none" (= still to be written)
window.demosOf = async (pages, lang, n = 5) => {
  localStorage.setItem("aplus:ui", lang); const out = {}, q = pages.slice();
  const run = async () => { while (q.length) { const p = q.shift(), f = document.createElement("iframe"); f.style.cssText = "position:fixed;left:0;top:0;width:1200px;height:900px;border:0;z-index:9"; document.body.append(f); f.src = "/" + p + "?m=" + Math.random(); await new Promise((r) => { f.onload = r; }); await new Promise((r) => setTimeout(r, 400));
    const W = f.contentWindow, d = W.document, L = []; for (const b of [...d.querySelectorAll(".track button")]) { b.click(); await new Promise((r) => setTimeout(r, 60)); }
    const keys = new Map(Object.entries(W.Demo.defs).map(([k, v]) => [v, k])); d.querySelectorAll(".ex").forEach((e) => e.explorer && L.push(e.explorer.items.map((x) => [x.vi || x.name, x.pic, x.pic === "demo" ? keys.get(x.demo) : x.id]))); out[p] = L; f.remove(); } };
  await Promise.all(Array.from({ length: n }, run)); return out;
};
// draws every live picture once in a stage of the given page width, plays it without waiting, reports errors and anything cut off
window.drawDemos = async (w, lang, filter = () => true) => {
  localStorage.setItem("aplus:ui", lang); const f = document.createElement("iframe"); f.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:900px;border:0;z-index:9;background:#fff`; document.body.append(f);
  f.src = "/lessons/0013-cong-cu-windows-dong-lenh.html?d=" + Math.random(); await new Promise((r) => { f.onload = r; }); await new Promise((r) => setTimeout(r, 600));
  const W = f.contentWindow, d = W.document, bad = [], errs = []; W.addEventListener("error", (e) => errs.push(e.message)); W.addEventListener("unhandledrejection", (e) => errs.push(String(e.reason))); const mm = W.matchMedia.bind(W); W.matchMedia = (q) => (/reduced-motion/.test(q) ? { matches: true } : mm(q)); const st0 = W.setTimeout.bind(W); W.setTimeout = (fn, ms, ...x) => (ms ? st0(fn, ms, ...x) : (queueMicrotask(fn), 0));
  for (const b of d.querySelectorAll(".track button")) { if (d.querySelector(".ex .ex-stage") && [...d.querySelectorAll(".ex-stage")].some((e) => e.offsetParent)) break; b.click(); await new Promise((r) => setTimeout(r, 80)); }
  const stage = [...d.querySelectorAll(".ex-stage")].find((e) => e.offsetParent), dm = stage.querySelector(".dm"); [...stage.children].forEach((c) => { c.hidden = c !== dm; });
  let n = 0; const tall = [];
  const measure = (k, when) => { const R = dm.getBoundingClientRect(); if (dm.scrollWidth > dm.clientWidth + 1) bad.push([k, when, "wide", dm.scrollWidth - dm.clientWidth]);
    dm.querySelectorAll("*").forEach((e) => { if (e.closest("svg")) return; const r = e.getBoundingClientRect(); if (!r.width) return; if (r.right > R.right + 1 || r.left < R.left - 1) bad.push([k, when, "out", e.className || e.tagName, e.textContent.slice(0, 40)]); else if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth && W.getComputedStyle(e).display !== "inline" && !e.matches(".dm-scr")) bad.push([k, when, "cut", e.className || e.tagName, e.textContent.slice(0, 40)]); }); };
  for (const [k, def] of Object.entries(W.Demo.defs)) { if (!filter(k, def)) continue; n++;
    try { let end; const done = new Promise((r) => { end = r; }), x = W.Demo.mount(dm, def, () => end(1)); if (!x) { bad.push([k, "unknown kind"]); continue; } measure(k, "start"); x.replay(); const ok = await Promise.race([done, new Promise((r) => setTimeout(() => r(0), 4000))]); if (!ok) bad.push([k, "did not finish"]); measure(k, "end"); if (dm.offsetHeight > (w < 700 ? 620 : 640)) tall.push([k, dm.offsetHeight]); if (/undefined|NaN|\bnull\b/.test(dm.textContent)) bad.push([k, "undefined"]); } catch (e) { bad.push([k, String(e)]); } }
  f.remove(); return { n, bad, errs, tall };
};
// a sheet of live pictures side by side, to look at them: sheet(["ntfs", "raid 5"], 3) on any lesson page
window.sheet = (keys, cols = 3, w = 640, s = 1200 / cols / 640) => {
  const o = document.createElement("div"); o.style.cssText = "position:fixed;inset:0;z-index:99;background:var(--card);overflow:auto"; o.id = "sheet"; (document.getElementById("sheet") || o).remove();
  o.innerHTML = `<div style="display:grid;grid-template-columns:repeat(${cols},${w}px);gap:14px;zoom:${s};width:max-content">${keys.map(() => '<div style="background:var(--stage);border:1px solid var(--rule);display:flex"><div class="dm"></div></div>').join("")}</div>`; document.body.append(o);
  [...o.querySelectorAll(".dm")].forEach((d, i) => { const x = Demo.mount(d, Demo.find(keys[i], "", "") || Demo.defs[keys[i]]); x.replay(); });
};
// tiles whose name is broken in the middle of a word, at a page width
window.brokenTiles = async (pages, w, n = 6) => {
  const out = [], q = pages.slice();
  await Promise.all(Array.from({ length: n }, async () => { while (q.length) { const p = q.shift(), f = document.createElement("iframe"); f.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:800px;border:0;z-index:9`; document.body.append(f); f.src = "/" + p + "?w=" + Math.random(); await new Promise((r) => { f.onload = r; }); await new Promise((r) => setTimeout(r, 400));
    const d = f.contentWindow.document, look = () => d.querySelectorAll(".tile b").forEach((b) => { if (b.offsetParent) for (const t of b.childNodes) if (t.nodeType === 3) for (const m of t.data.matchAll(/[^\s\-·/]+/g)) { const r = d.createRange(); r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length); if (new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size > 1) { out.push(p.replace(/^.*\//, "").slice(0, 20) + ": " + t.data); break; } } });
    const st = [...d.querySelectorAll(".track button")]; if (st.length) for (const b of st) { b.click(); await new Promise((r) => setTimeout(r, 60)); look(); } else look(); f.remove(); } }));
  return [...new Set(out)];
};

// ---- phones: does every learning box fit one screen? sum(await fitAll(pages, 393, 673, "vi", 3)); laps = labels over objects; smoke = plays the games ----
// heights of every scene step and explorer item at phone size: what does not fit
window.fitAll=async(pages,w,h,lang,n=5)=>{localStorage.setItem("aplus:ui",lang);const out=[],errs=[];let boxes=0,items=0;const q=pages.slice(),W=ms=>new Promise(r=>setTimeout(r,ms));
const run=async()=>{while(q.length){const p=q.shift(),f=document.createElement("iframe");f.style.cssText=`position:fixed;left:0;top:0;width:${w}px;height:${h}px;border:0;z-index:9`;document.body.append(f);f.src="/"+p+"?f="+Math.random();await new Promise(r=>f.onload=r);const G=f.contentWindow,d=G.document;G.addEventListener("error",e=>errs.push(p+" "+e.message));await d.fonts.ready;await W(500);
const H=G.fitHeight();const bs=[...d.querySelectorAll(".track button")];for(const b of bs.length?bs:[null]){if(b){b.click();await W(150)}
for(const s of [...d.querySelectorAll(".scene")].filter(e=>e.offsetParent)){boxes++;for(let i=0;i<s.scene.steps.length;i++){s.scene.go(i,true);await W(70);items++;const a=s.offsetHeight;if(s.scene.steps[i].q){s.scene.answer(true);await W(70);out.push(["S",p.slice(8,12)||p,i,"ans",s.offsetHeight-H,s.querySelector(".sc-stage").offsetHeight,s.querySelector(".roll")?s.querySelector(".sc-text").scrollHeight-s.querySelector(".sc-text").clientHeight:0])}out.push(["S",p.slice(8,12),i,"",a-H,s.querySelector(".sc-stage").offsetHeight,s.querySelector(".roll")?s.querySelector(".sc-text").scrollHeight-s.querySelector(".sc-text").clientHeight:0])}}
for(const x of [...d.querySelectorAll(".ex")].filter(e=>e.offsetParent)){boxes++;for(let i=0;i<x.explorer.items.length;i++){x.explorer.show(i);await W(20);items++;const dm=x.querySelector(".dm");out.push([x.explorer.items[i].pic,p.replace(/^lessons.(\d+).*/,"$1"),x.explorer.items[i].name,dm.hidden?"":dm.style.zoom||"1",x.offsetHeight-H,x.querySelector(".ex-stage").offsetHeight,x.querySelector(".ex-info").offsetHeight,x.scrollWidth>x.clientWidth?"WIDE":"",x.classList.contains("roll")?x.querySelector(".ex-info").scrollHeight-x.querySelector(".ex-info").clientHeight:0,x.classList.contains("tight")?1:0])}}}
f.remove()}};await Promise.all(Array.from({length:n},run));return{H:0,boxes,items,errs,out}};
window.sum=(X)=>{const o=X.out,S=o.filter(r=>r[0]==="S"),E=o.filter(r=>r[0]!=="S"),h=(a,f)=>a.reduce((m,r)=>{const k=f(r);m[k]=(m[k]||0)+1;return m},{});return{boxes:X.boxes,items:X.items,errs:[...new Set(X.errs)].slice(0,5),Sover:S.filter(r=>r[4]>0).length+"/"+S.length+" max "+Math.max(...S.map(r=>r[4])),Sroll:S.filter(r=>r[6]>0).map(r=>r.slice(1,4).join(" ")+" "+r[6]+"px"),Sstage:h(S,r=>Math.floor(r[5]/30)*30),Eover:E.filter(r=>r[4]>0).map(r=>r.join("|")).slice(0,20),Eroll:E.filter(r=>r[8]>0).sort((a,b)=>b[8]-a[8]).map(r=>[r[0],r[1],r[2],r[3],r[8]].join("|")),Etight:E.filter(r=>r[9]).length+"/"+E.length,zoom:h(E,r=>r[3]),wide:E.filter(r=>r[7]).length}};
// labels of a scene that lie over another object
window.laps=async(pages,w,h,lang,n=5)=>{localStorage.setItem("aplus:ui",lang);const out=[],q=pages.slice(),W=ms=>new Promise(r=>setTimeout(r,ms));let steps=0;
await Promise.all(Array.from({length:n},async()=>{while(q.length){const p=q.shift(),f=document.createElement("iframe");f.style.cssText=`position:fixed;left:0;top:0;width:${w}px;height:${h}px;border:0;z-index:9`;document.body.append(f);f.src="/"+p+"?f="+Math.random();await new Promise(r=>f.onload=r);const d=f.contentDocument;await d.fonts.ready;await W(500);
for(const b of d.querySelectorAll(".track button")){b.click();await W(120);for(const s of [...d.querySelectorAll(".scene")].filter(e=>e.offsetParent))for(let i=0;i<s.scene.steps.length;i++){s.scene.go(i,true);await W(60);steps++;const nd=[...s.querySelectorAll(".nd:not(.dim):not(.gone)")].map(e=>[e.dataset.n,e.querySelector(".in").getBoundingClientRect()]);
s.querySelectorAll(".lb:not(.dim):not(.gone) tspan").forEach(t=>{const r=t.getBoundingClientRect(),id=t.closest(".lb").dataset.t;nd.forEach(([n,o])=>{if(n===id)return;const ix=Math.min(r.right,o.right)-Math.max(r.left,o.left),iy=Math.min(r.bottom,o.bottom)-Math.max(r.top,o.top);if(ix>12&&iy>7)out.push(p.slice(8,12)+" s"+i+" "+t.textContent+" > "+n+" "+Math.round(iy))})})}}f.remove()}}));return{steps,n:out.length,out}};
// clicks through the games at phone size: tile quiz, part quiz, table view, scene questions, page quiz; heights stay on one screen
window.smoke=async(pages,lang,n=2)=>{localStorage.setItem("aplus:ui",lang);const errs=[],over=[],c={tile:0,part:0,table:0,scene:0,mcq:0,zero:0};const q=pages.slice(),W=ms=>new Promise(r=>setTimeout(r,ms));
await Promise.all(Array.from({length:n},async()=>{while(q.length){const p=q.shift(),f=document.createElement("iframe");f.style.cssText="position:fixed;left:0;top:0;width:393px;height:673px;border:0;z-index:9";document.body.append(f);f.src="/"+p+"?s="+Math.random();await new Promise(r=>f.onload=r);const G=f.contentWindow,d=G.document;G.addEventListener("error",e=>/ResizeObserver/.test(e.message)||errs.push(p+" "+e.message));G.addEventListener("unhandledrejection",e=>errs.push(p+" "+e.reason));await W(400);const H=G.fitHeight();const chk=(e,k)=>{if(e.offsetHeight>H+3)over.push(p.slice(8,12)+" "+k+" "+(e.offsetHeight-H))};
for(const b of d.querySelectorAll(".track button")){b.click();await W(120);
for(const s of [...d.querySelectorAll(".scene")].filter(e=>e.offsetParent)){for(let i=0;i<s.scene.steps.length;i++){s.querySelectorAll(".sc-dots button")[i].click();await W(40);const a=s.querySelector(".sc-show");if(a){a.click();c.scene++;await W(60);chk(s,"scene "+i)}}}
for(const x of [...d.querySelectorAll(".ex")].filter(e=>e.offsetParent)){const E=x.explorer;const t=[...x.querySelectorAll(".ex-tools .chip")];const T=t.find(e=>e.textContent.includes("☰"));if(T){T.click();const tb=x.querySelector(".ex-orig");if(!tb.offsetHeight||!T.textContent.includes("🧊"))errs.push(p+" table view");T.click();c.table++;if(!x.querySelector(".ex-main").offsetHeight)errs.push(p+" back from table")}
if(t.some(e=>e.textContent.includes("🎯"))){t.find(e=>e.textContent.includes("🎯")).click();await W(30);chk(x,"tile quiz "+E.items.length);const k=x.querySelector("[data-q=skip]");if(!k)errs.push(p+" no quiz");else k.click();x.querySelector("[data-q=exit]")?.click();c.tile++}
const i3=E.items.findIndex(i=>i.pic==="3d");if(i3>=0){E.show(i3);await W(30);const pb=[...x.querySelectorAll(".ex-bar .chip")].find(e=>e.textContent.includes("🎯"));if(pb&&!pb.hidden){pb.click();await W(40);chk(x,"part quiz");x.querySelector("[data-q=skip]").click();x.querySelector("[data-q=exit]")?.click();c.part++}if(x.querySelector(".ex-view").offsetHeight<170)c.zero++}}
for(const m of [...d.querySelectorAll(".mcq")].filter(e=>e.offsetParent)){m.querySelector(".opt").click();c.mcq++;await W(20)}}f.remove()}}));return JSON.stringify({pages:pages.length,c,errs:[...new Set(errs)].slice(0,8),over:over.slice(0,12),nover:over.length})};
