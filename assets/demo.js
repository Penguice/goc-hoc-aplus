// Live pictures for ideas that are not hardware: a window you can click, a terminal that types, packets that travel, layers, bars…
// (Hardware keeps its 3D model, see explore.js.) Data: demo-c1.js, demo-c2.js → window.DEMOS("key; key = type|part|part").
//   Text in two languages: "Tiếng Việt§English". A field without § is the same in both.
//   term|win or nix|$ command|output|*important output ← note
//   win, mac, web, phone, mail, bios|Title|part|part|>>|part…      two states: the part marked * or ! is clicked, then the parts after >> are drawn
//        parts: tabs:A,*B  side:A,*B  addr:url  head:A,B  row:a,b  row!:a,b  set:Label=on/off/text  set*:…  btn:A,*B  bar:Label=70 or 70:35 s  text:…  big:…  ok:…  bad:…  note:…
//   flow|kind:Label:sub,kind:Label|1>2 chip :: sentence|1>2x (stopped at the end)|1>* (to everybody)|*>1|2+ sentence (good)|2- sentence (bad)
//   vs|kind:Title|+good line|-bad line|plain|;;|kind:Title|…        bars|unit|Label=value=note|*Label=…       (first field "log unit" = log scale)
//   steps|number lit|Name=detail|…   tree|root|.child|..*grandchild ← note   doc|Title|Label: text|*text ← note   chat|c:…|t-:…|t+:…
//   tab|Head,Head|cell,good cell +|cell,bad cell -   time|point|*now|!after   stack|Layer=you|Layer=them|legend you,them   part|Name=size|*Name=size ← note
//   days|Sun=80=full|Mon=6=inc|…|need:1,2,3   raid|5   perm|754
//   >key  or  >Button=key|Button=key   the picture(s) of other rows; several are switched with small buttons (reference pages)
//   "@name = …" stores a picture that others reuse: "key = @name|3" replaces the first field (the lit step).
window.Demo = (function () {
  const EN = document.documentElement.lang === "en", D = {}, M = {};
  const norm = (s) => s.replace(/\s+/g, " ").trim().toLowerCase();
  const T = (s) => { const i = s.indexOf("§"); return i < 0 ? s : EN ? s.slice(i + 1) : s.slice(0, i); };
  // "Quạt§Fans=key": only the label has two languages
  const T0 = (s) => { const i = s.indexOf("§"); if (i < 0) return s; const j = s.lastIndexOf("="); return (EN ? s.slice(i + 1, j) : s.slice(0, i)) + s.slice(j); };
  const W = (vi, en) => (EN ? en : vi);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const note = (s) => { const i = s.indexOf(" ← "); return i < 0 ? [s, ""] : [s.slice(0, i), s.slice(i + 3)]; };
  window.DEMOS = (text) => text.split("\n").forEach((l) => {
    l = l.trim(); if (!l || l.startsWith("#")) return;
    const i = l.indexOf(" = "), v = l.slice(i + 3); l.slice(0, i).split(";").forEach((k) => { k = norm(k); if (k[0] === "@" && /^@\w+$/.test(k)) M[k] = v; else D[k] = v; });
  });
  // hw: the row already has a hardware model, so only an entry written for exactly this row replaces it
  function find(name, lesson, model, hw) {
    const n = norm(name), keys = [lesson && lesson + ":" + n, n, n.replace(/\s*\(.*\)$/, ""), model && "@@" + norm(model)];
    for (const k of keys) if (k && D[k]) return D[k];
    if (!hw) for (const h of n.split(/\s+[·/]\s+|,\s+/)) { if (h !== n) { if (lesson && D[lesson + ":" + h]) return D[lesson + ":" + h]; if (D[h]) return D[h]; } }
    return null;
  }
  function parse(def) {
    let f = def.split("|");
    if (f[0][0] === "@") { const m = M[f[0].toLowerCase()].split("|"); if (f.length > 1) m[1] = f[1]; f = m.concat(f.slice(2)); }
    return [f[0], f.slice(1).map((x) => T(x))];
  }
  const icon = (k) => (window.Scene && Scene.icon ? Scene.icon(k) : "");

  // ---------- pictures: every maker returns [element, async play(wait)] ----------
  const K = {};

  K.term = (f) => {
    const win = f[0] === "win", ps = win ? "C:\\>" : f[0] === "mac" ? "alex@mac ~ %" : "alex@ubuntu:~$";
    const box = el(`<div class="dm-term ${win ? "w" : "n"}"><div class="dm-cap"><i></i><i></i><i></i><b>${win ? "Command Prompt" : "Terminal"}</b></div><div class="dm-scr"></div></div>`), scr = box.querySelector(".dm-scr");
    return [box, async (wait) => {
      scr.innerHTML = "";
      for (const raw of f.slice(1)) {
        if (raw.startsWith("// ")) { scr.append(el(`<div class="say"><em>${esc(raw.slice(3))}</em></div>`)); await wait(300); }
        else if (raw.startsWith("$ ")) {
          const [cmd, n] = note(raw.slice(2)), ln = el(`<div class="cmd"><span>${esc(ps)}</span> <b></b><u></u>${n ? `<em>${esc(n)}</em>` : ""}</div>`), b = ln.querySelector("b"), e = ln.querySelector("em"); if (e) e.hidden = true; scr.append(ln);
          for (const c of cmd) { b.textContent += c; await wait(34); } await wait(260); ln.querySelector("u").remove(); if (e) e.hidden = false;
        } else { const hot = raw[0] === "*", [t, n] = note(hot ? raw.slice(1) : raw); scr.append(el(`<div class="out${hot ? " hot" : ""}"><span>${esc(t) || "&nbsp;"}</span>${n ? `<em>${esc(n)}</em>` : ""}</div>`)); await wait(hot ? 420 : 90); }
        scr.scrollTop = scr.scrollHeight;
      }
    }];
  };

  const frames = { win: ["Windows"], mac: ["macOS"], web: ["Web"], phone: ["Phone"], mail: ["Mail"], bios: ["UEFI"] };
  Object.keys(frames).forEach((kind) => {
    K[kind] = (f) => {
      const at = f.indexOf(">>"), one = f.slice(1, at < 0 ? undefined : at), two = at < 0 ? null : f.slice(at + 1);
      const box = el(`<div class="dm-win ${kind}"><div class="dm-cap"><i></i><i></i><i></i><b>${esc(f[0])}</b></div><div class="dm-nav"></div><div class="dm-in"><div class="dm-side"></div><div class="dm-body"></div></div><span class="dm-cur" hidden></span></div>`);
      const q = (s) => box.querySelector(s), cell = (c) => { const m = c.match(/^(.*?) ([+-])$/); return m ? `<span class="${m[2] === "+" ? "ok" : "bad"}">${esc(m[1])}</span>` : `<span>${esc(c)}</span>`; };
      let tb = null;
      const draw = (parts) => {
        const body = q(".dm-body"); body.innerHTML = ""; tb = null;
        parts.forEach((p) => {
          const m = p.match(/^(tabs|side|addr|head|row|set|btn|bar|text|big|ok|bad|note)([*!]?):([^]*)$/); if (!m) { body.append(el(`<p class="tx">${esc(p)}</p>`)); return; }
          const [, k, mark, v] = m, hit = mark ? ' data-hit="1"' : "";
          if (k === "tabs" || k === "side") { const h = v.split(",").map((x) => `<span class="${x[0] === "*" ? "on" : ""}">${esc(x.replace(/^\*/, ""))}</span>`).join(""); q(k === "tabs" ? ".dm-nav" : ".dm-side").innerHTML = h; }
          else if (k === "addr") q(".dm-nav").innerHTML = `<span class="addr">${esc(v)}</span>`;
          else if (k === "head" || k === "row") { if (!tb) { tb = el('<div class="tb"></div>'); body.append(tb); } const c = v.split(","); tb.append(el(`<div class="${k === "head" ? "th" : "tr" + (mark ? " sel" : "")}" style="--n:${c.length}">${c.map((x) => cell(x)).join("")}</div>`)); }
          else if (k === "set") { const i = v.lastIndexOf("="), val = v.slice(i + 1); body.append(el(`<div class="st"${hit}><span>${esc(v.slice(0, i))}</span>${/^(on|off)$/.test(val) ? `<i class="sw ${val}"></i>` : `<b>${esc(val)}</b>`}</div>`)); }
          else if (k === "btn") body.append(el(`<div class="bt">${v.split(",").map((x) => `<button type="button" tabindex="-1"${x[0] === "*" ? ' data-hit="1"' : ""}>${esc(x.replace(/^\*/, ""))}</button>`).join("")}</div>`));
          else if (k === "bar") { const i = v.lastIndexOf("="), [n, shown] = v.slice(i + 1).split(":"); body.append(el(`<div class="br"><span>${esc(v.slice(0, i))}</span><i><b class="${n >= 85 ? "bad" : ""}" style="--w:${n}%"></b></i><span>${esc(shown || n + "%")}</span></div>`)); }
          else body.append(el(`<p class="${k}"${hit}>${esc(v)}</p>`));
        });
      };
      draw(one);
      const press = () => { const h = q("[data-hit]") || q(".sel"); return h; };
      return [box, async (wait, click) => {
        draw(one); const cur = q(".dm-cur"); cur.hidden = true; if (!two) return;
        const h = press(); if (h) h.classList.add("dm-hit");
        if (h && !calm()) { await wait(900); const z = box.currentCSSZoom || 1, R = (e) => { const r = e.getBoundingClientRect(); return { left: r.left / z, top: r.top / z, width: r.width / z, height: r.height / z }; }, a = R(box), b = R(h); cur.hidden = false; cur.style.transform = `translate(${a.width * .8}px,${a.height * .8}px)`; await wait(60); cur.style.transform = `translate(${b.left - a.left + Math.min(b.width * .5, 70)}px,${b.top - a.top + b.height * .55}px)`; await Promise.race([wait(1100), click(h)]); h.classList.add("dn"); await wait(260); }
        cur.hidden = true; draw(two); box.querySelector(".dm-body").classList.add("in2"); await wait(300); box.querySelector(".dm-body").classList.remove("in2");
      }];
    };
  });

  K.flow = (f) => {
    const nodes = f[0].split(",").map((n) => { const [k, l, ...s] = n.split(":"); return { k, l: l || "", s: s.join(":").trim() }; }), n = nodes.length;
    const st = f.slice(1).map((x) => { const m = x.match(/^([\d*])(?:>([\d*])(x?)|([+-]))\s*([^]*)$/); if (!m) return { say: x }; const [chip, say] = m[5].split(" :: "); return { a: m[1], b: m[2], x: !!m[3], s: m[4], chip, say: say || (m[2] ? "" : chip) }; });
    const nm = (i) => (i === "*" ? W("mọi máy", "everyone") : nodes[i - 1].l);
    const box = el(`<div class="dm-flow" style="--n:${n}"><div class="fl-top"><div class="fl-wire"></div>${nodes.map((x, i) => `<div class="fl-nd" data-n="${i + 1}"><svg viewBox="-78 -78 156 112" aria-hidden="true">${icon(x.k)}</svg><b>${esc(x.l)}</b><small>${esc(x.s)}</small></div>`).join("")}<div class="fl-pk"></div></div><ol class="fl-log">${st.map((s, i) => `<li data-i="${i}"><button type="button">${s.b ? `<i>${esc(nm(s.a))} → ${esc(nm(s.b))}</i>` : ""}<span>${esc(s.say || s.chip || "")}</span></button></li>`).join("")}</ol></div>`);
    const top = box.querySelector(".fl-top"), pk = box.querySelector(".fl-pk"), x = (i) => ((+i - .5) / n) * 100, nd = (i) => box.querySelector(`.fl-nd[data-n="${i}"]`);
    const put = (c, p) => { const w = c.firstChild.offsetWidth / 2, W0 = pk.clientWidth, m = W0 * p / 100; c.style.left = p + "%"; c.firstChild.style.transform = `translateX(${Math.max(w - m, Math.min(W0 - w - m, 0))}px)`; };
    const one = async (i, wait) => {
      const s = st[i]; box.querySelectorAll(".fl-log li").forEach((l, k) => { l.classList.toggle("on", k === i); l.classList.toggle("done", k < i); });
      if (s.s) { const e = nd(s.a); e.classList.remove("ok", "bad"); e.classList.add(s.s === "+" ? "ok" : "bad"); return wait(900); }
      if (!s.b) return wait(700);
      const from = s.a === "*" ? nodes.map((_, k) => k + 1).filter((k) => k !== +s.b) : [s.a], to = s.b === "*" ? nodes.map((_, k) => k + 1).filter((k) => k !== +s.a) : [s.b], pairs = from.flatMap((a) => to.map((b) => [a, b]));
      pk.innerHTML = ""; const chips = pairs.map(([a, b]) => { const c = el(`<span class="${s.x ? "x" : ""}"><b>${esc(s.chip || s.say)}</b></span>`); pk.append(c); if (pairs.length > 1) c.firstChild.style.maxWidth = pk.clientWidth / n - 4 + "px"; put(c, x(a)); return [c, b, a]; });
      await wait(40); void pk.offsetWidth; chips.forEach(([c, b, a]) => { c.classList.add("go"); put(c, s.x ? x(a) + (x(b) - x(a)) * .62 : x(b)); }); await wait(1000);
      if (s.x) { chips.forEach(([c]) => c.classList.add("stop")); await wait(700); } else { pairs.forEach(([, b]) => { const e = nd(b); e.classList.add("hit"); setTimeout(() => e.classList.remove("hit"), 350); }); await wait(260); }
    };
    const rest = () => { box.querySelectorAll(".fl-nd").forEach((e) => e.classList.remove("ok", "bad", "hit")); pk.innerHTML = ""; };
    const state = (i) => { rest(); for (let k = 0; k < i; k++) if (st[k].s) nd(st[k].a).classList.add(st[k].s === "+" ? "ok" : "bad"); };
    const play = async (wait) => { rest(); for (let i = 0; i < st.length; i++) await one(i, wait); box.querySelectorAll(".fl-log li").forEach((l) => l.classList.add("done")); };
    play.step = (e) => { const l = e.target.closest(".fl-log li"); return l ? (wait) => { state(+l.dataset.i); return one(+l.dataset.i, wait); } : null; };
    return [box, play];
  };

  const lines = (a) => a.map((t) => { const m = t.match(/^([+-])([^]*)$/); return `<li class="${m ? (m[1] === "+" ? "ok" : "bad") : ""}">${esc(m ? m[2] : t)}</li>`; }).join("");
  K.vs = (f) => {
    const at = f.indexOf(";;"), side = (a) => { const [k, ...t] = a[0].split(":"); return `<div class="vs-c">${t.length ? `<svg viewBox="-78 -78 156 112" aria-hidden="true">${icon(k)}</svg>` : ""}<h5>${esc(t.length ? t.join(":") : k)}</h5><ul>${lines(a.slice(1))}</ul></div>`; };
    const box = el(`<div class="dm-vs">${side(f.slice(0, at))}${side(f.slice(at + 1))}</div>`);
    return [box, async (wait) => { const l = [...box.querySelectorAll("li")]; l.forEach((e) => e.classList.add("off")); for (const e of l) { await wait(150); e.classList.remove("off"); } }];
  };

  K.bars = (f) => {
    const log = /^log /.test(f[0]), unit = f[0].replace(/^log ?/, ""), r = f.slice(1).map((x) => { const [l, v, n] = x.split("="); return { hot: l[0] === "*", l: l.replace(/^\*/, ""), v: +v, n: n || "" }; }), max = Math.max(...r.map((x) => x.v));
    const w = (v) => (log ? 100 * Math.log10(v + 1) / Math.log10(max + 1) : 100 * v / max);
    const box = el(`<div class="dm-bars">${r.map((x) => `<div class="${x.hot ? "hot" : ""}"><b>${esc(x.l)}</b><i><u style="--w:${Math.max(1.5, w(x.v)).toFixed(1)}%"></u></i><span>${esc(x.n || x.v.toLocaleString("en-US") + (unit ? " " + unit : ""))}</span></div>`).join("")}</div>`);
    return [box, async (wait) => { box.classList.add("zero"); await wait(60); box.classList.remove("zero"); await wait(700); }];
  };

  K.steps = (f) => {
    const lit = +f[0] || 0, r = f.slice(1).map((x) => { const i = x.indexOf("="); return i < 0 ? [x, ""] : [x.slice(0, i), x.slice(i + 1)]; });
    const box = el(`<ol class="dm-steps${r.length > 7 ? " many" : ""}">${r.map(([a, b], i) => `<li class="${i + 1 === lit ? "lit" : ""}"><i>${i + 1}</i><div><b>${esc(a)}</b>${b ? `<span>${esc(b)}</span>` : ""}</div></li>`).join("")}</ol>`);
    return [box, async (wait) => { const l = [...box.children]; l.forEach((e) => e.classList.remove("on", "now")); for (let i = 0; i < (lit || l.length); i++) { l[i].classList.add("on", "now"); if (i) l[i - 1].classList.remove("now"); await wait(lit ? 170 : 420); } if (!lit) l[l.length - 1].classList.remove("now"); }];
  };

  K.tree = (f) => {
    const r = f.map((x) => { const d = x.match(/^\.*/)[0].length; let t = x.slice(d); const hot = t[0] === "*"; if (hot) t = t.slice(1); const [a, n] = note(t); return { d, hot, a, n }; });
    const box = el(`<div class="dm-tree">${r.map((x, i) => { const dir = (r[i + 1] && r[i + 1].d > x.d) || /\/$/.test(x.a); return `<div class="${x.hot ? "hot" : ""}" style="--d:${x.d}"><i>${dir ? "📂" : /[👤💻👥🖨️]/u.test(x.a) ? "" : "📄"}</i><b>${esc(x.a)}</b>${x.n ? `<em>${esc(x.n)}</em>` : ""}</div>`; }).join("")}</div>`);
    return [box, async (wait) => { const l = [...box.children]; l.forEach((e) => e.classList.add("off")); for (const e of l) { e.classList.remove("off"); await wait(110); } }];
  };

  K.doc = (f) => {
    const box = el(`<div class="dm-doc"><h5>${esc(f[0])}</h5>${f.slice(1).map((x) => { const hot = x[0] === "*", [t, n] = note(hot ? x.slice(1) : x), i = t.indexOf(": "); return `<div class="${hot ? "hot" : ""}"><p>${i > 0 && i < 26 ? `<b>${esc(t.slice(0, i))}</b> ${esc(t.slice(i + 2))}` : esc(t)}</p>${n ? `<em>${esc(n)}</em>` : ""}</div>`; }).join("")}</div>`);
    return [box, async (wait) => { const l = [...box.querySelectorAll(".hot")]; l.forEach((e) => e.classList.remove("see")); await wait(300); for (const e of l) { e.classList.add("see"); await wait(520); } }];
  };

  K.chat = (f) => {
    const box = el(`<div class="dm-chat">${f.map((x) => { const m = x.match(/^([ct])([+-]?):([^]*)$/), [t, n] = note(m[3]); return `<div class="${m[1]} ${m[2] === "+" ? "ok" : m[2] === "-" ? "bad" : ""}"><p>${esc(t)}</p>${n ? `<em>${esc(n)}</em>` : ""}</div>`; }).join("")}</div>`);
    return [box, async (wait) => { const l = [...box.children]; l.forEach((e) => e.classList.add("off")); for (const e of l) { await wait(480); e.classList.remove("off"); } }];
  };

  K.tab = (f) => {
    const cell = (c) => { const m = c.match(/^([^]*?) ([+-])$/); return m ? `<td class="${m[2] === "+" ? "ok" : "bad"}">${esc(m[1])}</td>` : `<td>${esc(c)}</td>`; };
    const box = el(`<div class="dm-tab"><table data-no-explore><thead><tr>${f[0].split(",").map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${f.slice(1).map((r) => { const hot = r[0] === "*"; return `<tr class="${hot ? "hot" : ""}">${(hot ? r.slice(1) : r).split(",").map(cell).join("")}</tr>`; }).join("")}</tbody></table></div>`);
    return [box, async (wait) => { const l = [...box.querySelectorAll("tbody tr")]; l.forEach((e) => e.classList.add("off")); for (const e of l) { e.classList.remove("off"); await wait(170); } }];
  };

  K.time = (f) => {
    let after = 0; const box = el(`<ol class="dm-time">${f.map((x) => { const m = x.match(/^([*!]?)([^]*)$/), [t, n] = m[2].split("="); if (m[1] === "*") after = 1; return `<li class="${m[1] === "*" ? "now" : m[1] === "!" ? "aft" : after ? "aft" : ""}"><i></i><b>${esc(t)}</b><span>${esc(n || "")}</span></li>`; }).join("")}</ol>`);
    return [box, async (wait) => { const l = [...box.children]; l.forEach((e) => e.classList.add("off")); for (const e of l) { e.classList.remove("off"); await wait(330); } }];
  };

  K.stack = (f) => {
    const leg = f.find((x) => x.startsWith("legend ")), r = f.filter((x) => x !== leg).map((x) => x.split("=")), [y, t] = leg ? leg.slice(7).split(",") : ["", ""];
    const box = el(`<div class="dm-stack">${r.map(([a, c, n]) => `<div class="${c || ""}"><b>${esc(a)}</b>${n ? `<span>${esc(n)}</span>` : ""}</div>`).join("")}${leg ? `<p><i class="you"></i>${esc(y)}<i class="them"></i>${esc(t)}</p>` : ""}</div>`);
    return [box, async (wait) => { const l = [...box.querySelectorAll("div")].reverse(); l.forEach((e) => e.classList.add("off")); for (const e of l) { e.classList.remove("off"); await wait(150); } }];
  };

  K.part = (f) => {
    const r = f.map((x) => { const hot = x[0] === "*", [t, n] = note(hot ? x.slice(1) : x), [a, v] = t.split("="); return { hot, a, v: +v || 1, n }; }), hot = r.filter((x) => x.n);
    const box = el(`<div class="dm-part"><div class="strip">${r.map((x) => `<div class="${x.hot ? "hot" : ""}" style="flex:${x.v} 1 0"><b>${esc(x.a)}</b></div>`).join("")}</div>${hot.map((x) => `<p class="${x.hot ? "hot" : ""}"><b>${esc(x.a)}</b> ${esc(x.n)}</p>`).join("")}</div>`);
    return [box, async (wait) => { const l = [...box.querySelectorAll(".strip > div")]; l.forEach((e) => e.classList.add("off")); for (const e of l) { e.classList.remove("off"); await wait(220); } }];
  };

  K.days = (f) => {
    const need = (f.find((x) => x.startsWith("need:")) || "need:").slice(5).split(",").map(Number), r = f.filter((x) => !x.startsWith("need:")).map((x) => x.split("=")), max = Math.max(...r.map((x) => +x[1]));
    const box = el(`<div class="dm-days"><div class="dg">${r.map(([d, v, k], i) => `<div class="${k}${need.includes(i + 1) ? " need" : ""}"><i style="--h:${Math.max(6, 100 * v / max).toFixed(0)}%"></i><small>${esc(v)} GB</small><b>${esc(d)}</b></div>`).join("")}</div><p>${W("Hỏng máy. Cần các bản này để khôi phục:", "The PC dies. To restore you need:")} <b>${need.filter(Boolean).length}</b></p></div>`);
    return [box, async (wait) => { box.classList.remove("rs"); const l = [...box.querySelectorAll(".dg > div")]; l.forEach((e) => e.classList.add("off")); for (const e of l) { e.classList.remove("off"); await wait(260); } await wait(400); box.classList.add("rs"); await wait(500); }];
  };

  // RAID: blocks are written one by one; click a disk to break it
  K.raid = (f) => {
    const lv = f[0], L = { 0: 2, 1: 2, 5: 3, 6: 4, 10: 4 }[lv], rows = 4, C = []; let n = 0;
    for (let r = 0; r < rows; r++) for (let d = 0; d < L; d++) { let t, p = 0; if (lv === "0") t = ++n; else if (lv === "1") { t = r + 1; } else if (lv === "10") t = r * 2 + (d >> 1) + 1; else { const k = L - 1 - (r % L), k2 = (k + 1) % L; if (d === k) { t = "P"; p = 1; } else if (lv === "6" && d === k2) { t = "Q"; p = 1; } else t = ++n; } C.push({ d, r, t, p, w: lv === "1" ? r : lv === "10" ? r * 2 + (d >> 1) : lv === "0" ? n : r }); }
    const max = { 0: 0, 1: 1, 5: 1, 6: 2, 10: 2 }[lv], cap = { 0: "2/2", 1: "1/2", 5: "2/3", 6: "2/4", 10: "2/4" }[lv];
    const box = el(`<div class="dm-raid"><div class="rd">${Array.from({ length: L }, (_, d) => `<button type="button" data-d="${d}"><b>${W("Ổ", "Drive")} ${d + 1}</b>${C.filter((c) => c.d === d).map((c) => `<i class="${c.p ? "p" : ""}">${c.t === "P" || c.t === "Q" ? c.t : W("Khối ", "Block ") + c.t}</i>`).join("")}</button>`).join("")}</div><p class="rs"></p></div>`), msg = box.querySelector(".rs");
    const say = () => { const x = [...box.querySelectorAll(".rd button")].map((b) => b.classList.contains("dead")), k = x.filter(Boolean).length, dead = lv === "10" ? (x[0] && x[1]) || (x[2] && x[3]) : k > max; msg.className = "rs " + (!k ? "" : dead ? "bad" : "ok"); msg.textContent = !k ? W(`Dùng được ${cap} dung lượng. Bấm vào một ổ để làm hỏng nó.`, `${cap} of the space is usable. Click a drive to break it.`) : dead ? W("Mất hết dữ liệu. Phải lấy từ bản sao lưu.", "All data is lost. Restore from backup.") : lv === "5" || lv === "6" ? W("Vẫn đọc được: khối mất được tính lại từ parity.", "Still readable: the lost blocks are worked out from parity.") : W("Vẫn đọc được: ổ kia giữ bản sao y hệt.", "Still readable: the other drive holds the same copy."); };
    box.addEventListener("click", (e) => { const b = e.target.closest(".rd button"); if (b) { b.classList.toggle("dead"); say(); } }); say();
    return [box, async (wait) => { box.querySelectorAll("button").forEach((b) => b.classList.remove("dead")); say(); const it = [...box.querySelectorAll("i")], per = rows; it.forEach((x) => x.classList.add("off")); for (let r = 0; r < per; r++) for (let d = 0; d < L; d++) { it[d * per + r].classList.remove("off"); if (!(lv === "1" || (lv === "10" && d % 2 === 0))) await wait(lv === "1" || lv === "10" ? 260 : 170); } }];
  };

  // chmod: tick r, w, x and read the number
  K.perm = (f) => {
    const who = [W("Chủ (owner)", "Owner"), W("Nhóm (group)", "Group"), W("Người khác (others)", "Others")];
    const box = el(`<div class="dm-perm"><p class="pm"></p><div class="pg"><span></span><b>r<small>4 · ${W("đọc", "read")}</small></b><b>w<small>2 · ${W("ghi", "write")}</small></b><b>x<small>1 · ${W("chạy", "run")}</small></b><span></span>${who.map((w, i) => `<strong>${w}</strong>${[4, 2, 1].map((b) => `<button type="button" data-i="${i}" data-b="${b}" aria-label="${w} ${{ 4: "r", 2: "w", 1: "x" }[b]}"></button>`).join("")}<em data-s="${i}"></em>`).join("")}</div></div>`);
    let v = [...f[0]].map(Number); const paint = () => { box.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", !!(v[b.dataset.i] & b.dataset.b))); box.querySelectorAll("em").forEach((e) => { e.textContent = "= " + v[e.dataset.s]; }); box.querySelector(".pm").innerHTML = `<code>chmod ${v.join("")} report.sh</code> <code>-${v.map((x) => (x & 4 ? "r" : "-") + (x & 2 ? "w" : "-") + (x & 1 ? "x" : "-")).join("")}</code>`; };
    box.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { v[b.dataset.i] ^= b.dataset.b; paint(); } }); paint();
    return [box, async (wait) => { const t = [...f[0]].map(Number); v = [0, 0, 0]; paint(); for (let i = 0; i < 3; i++) for (const b of [4, 2, 1]) if (t[i] & b) { v[i] |= b; paint(); await wait(240); } }];
  };

  // ---------- one picture in a stage ----------
  function mount(host, def, onDone) {
    if (def[0] === ">") {
      const list = def.slice(1).split("|").map(T0).map((x) => { const i = x.search(/[^=]=(?!=)/) + 1; return i > 0 ? [x.slice(0, i), x.slice(i + 1)] : ["", x]; });
      list.forEach(([, k]) => { if (!D[k]) throw new Error("no picture: " + k); });
      if (list.length === 1) return mount(host, D[list[0][1]], onDone);
      const tabs = el(`<div class="dm-pick" role="group">${list.map(([l]) => `<button type="button" class="pchip">${esc(l)}</button>`).join("")}</div>`), sub = el('<div class="dm-one"></div>'); host.replaceChildren(tabs, sub);
      const o = { box: host }; let now = null;
      const open = (i, go) => { if (now) now.stop(); [...tabs.children].forEach((b, k) => b.setAttribute("aria-pressed", k === i)); now = mount(sub, D[list[i][1]], onDone); if (go) now.replay(); };
      tabs.addEventListener("click", (e) => { const i = [...tabs.children].indexOf(e.target.closest("button")); if (i >= 0) open(i, true); });
      open(0); o.replay = () => now.replay(); o.stop = () => now.stop(); return o;
    }
    const [k, f] = parse(def); if (!K[k]) { host.textContent = "[" + k + "?]"; return null; }
    const [box, play] = K[k](f); host.replaceChildren(box); let run = 0;
    const go = async (p) => { const me = ++run, wait = (ms) => new Promise((r, no) => { const t = calm() ? 0 : ms; setTimeout(() => (me === run && box.isConnected ? r() : no("stop")), t); }); const click = (h) => new Promise((r) => { h.addEventListener("click", r, { once: true }); }); try { await p(wait, click); if (onDone) onDone(); } catch (e) { if (e !== "stop") throw e; } };
    box.addEventListener("click", (e) => { const s = play.step && play.step(e); if (s) go(s); });
    return { box, replay: () => go(play), stop: () => { run++; } };
  }
  return { find, mount, parse, kinds: Object.keys(K), defs: D, macros: M };
})();
