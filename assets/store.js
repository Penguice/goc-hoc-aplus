// Keeps the learner's own data in one place. Everything lives in this browser's localStorage; when the site runs on the learner's
// computer (http://localhost, tools/serve.py) a copy is also kept in private/me.json, so nothing has to be copied by hand and a
// cleaned browser does not lose the results. On the public web address nothing leaves the browser.
// Load before results.js. Other scripts call Store.touch() after saving.
window.Store = (function () {
  const KEYS = ["aplus:results", "aplus:steps", "aplus:plan-30", "aplus:review", "aplus:plan", "aplus:cleared"];
  const local = location.hostname === "localhost" && location.protocol === "http:";
  const get = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };

  const hid = (s) => { let h = 2166136261; for (const c of String(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };   // id of a review card

  // ---------- merging two copies never loses an attempt ----------
  const MERGE = {
    "aplus:cleared": (a, b) => Math.max(a || 0, b || 0),
    "aplus:results"(a, b, cut) {
      const out = {};
      [a, b].forEach((src) => Object.entries(src || {}).forEach(([id, r]) => {
        const o = out[id] || (out[id] = { name: r.name, href: r.href, attempts: [] });
        if (r.name) o.name = r.name; if (r.href) o.href = r.href;
        (r.attempts || []).forEach((x) => { if (Date.parse(x.startedAt) <= cut) return; const i = o.attempts.findIndex((y) => y.startedAt === x.startedAt); if (i < 0) o.attempts.push(x); else if ((x.updatedAt || "") > (o.attempts[i].updatedAt || "")) o.attempts[i] = x; });
      }));
      Object.keys(out).forEach((id) => { out[id].attempts.sort((x, y) => (x.startedAt < y.startedAt ? -1 : 1)); out[id].attempts = out[id].attempts.slice(-20); if (!out[id].attempts.length) delete out[id]; });
      return out;
    },
    "aplus:steps"(a, b) { const out = { ...(a || {}) }; Object.entries(b || {}).forEach(([n, s]) => { const o = out[n]; out[n] = o ? { seen: [...new Set([...o.seen, ...s.seen])].sort((x, y) => x - y), of: Math.max(o.of, s.of) } : s; }); return out; },
    "aplus:plan-30": (a, b) => { const out = { ...(a || {}) }; Object.entries(b || {}).forEach(([k, v]) => { out[k] = out[k] || v; }); return out; },
    "aplus:review"(a, b, cut) { const out = {}; [a, b].forEach((src) => Object.entries(src || {}).forEach(([id, c]) => { if (Date.parse(c.t) <= cut) return; if (!out[id] || (c.t || "") > (out[id].t || "")) out[id] = c; })); return out; },
    "aplus:plan": (a, b) => (!a ? b : !b ? a : (b.t || "") > (a.t || "") ? b : a)
  };
  function merge(a, b) {
    const out = {}, cut = MERGE["aplus:cleared"](a["aplus:cleared"], b["aplus:cleared"]);
    KEYS.forEach((k) => { if (a[k] != null || b[k] != null) out[k] = MERGE[k](a[k], b[k], cut); });
    return out;
  }
  const snapshot = () => { const o = {}; KEYS.forEach((k) => { const v = get(k); if (v != null) o[k] = v; }); return o; };

  // ---------- copy on this computer ----------
  let state = local ? "wait" : "browser", timer = 0, busy = null;
  const call = (method, body) => fetch("/api/me", { method, headers: { "X-Aplus": "1", ...(body ? { "Content-Type": "application/json" } : {}) }, body, cache: "no-store" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const tell = (s) => { state = s; document.dispatchEvent(new CustomEvent("aplus:store", { detail: s })); };
  async function sync() {
    if (!local) return;
    if (busy) return busy.then(sync);
    busy = (async () => {
      try {
        const disk = await call("GET"), mine = snapshot(), all = merge(disk, mine), txt = JSON.stringify(all);
        let news = false; KEYS.forEach((k) => { if (all[k] != null && JSON.stringify(all[k]) !== JSON.stringify(mine[k])) { put(k, all[k]); news = true; } });
        if (txt !== JSON.stringify(disk)) await call("PUT", txt);
        tell("saved"); if (news) document.dispatchEvent(new Event("aplus:news"));
      } catch { tell("off"); }
    })();
    await busy; busy = null;
  }
  const touch = () => { clearTimeout(timer); timer = setTimeout(sync, 500); };
  function clear() {      // the learner's own "delete everything" button
    put("aplus:cleared", Date.now()); ["aplus:results", "aplus:review", "aplus:steps"].forEach((k) => { try { localStorage.removeItem(k); } catch {} }); touch();
  }
  addEventListener("pagehide", () => { if (local) { clearTimeout(timer); const t = JSON.stringify(snapshot()); if (t.length < 60000 && state === "saved") sync(); } });
  addEventListener("storage", (e) => { if (KEYS.includes(e.key)) document.dispatchEvent(new Event("aplus:news")); });
  sync();
  return { KEYS, hid, get, set: (k, v) => { put(k, v); touch(); }, touch, sync, merge, clear, get state() { return state; }, local };
})();
