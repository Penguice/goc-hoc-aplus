// Light / dark theme. Load in <head> so the page never flashes the wrong colours. Choice is remembered in this browser.
(function () {
  const KEY = "aplus:theme", root = document.documentElement, mq = matchMedia("(prefers-color-scheme: dark)");
  // site language: "vi" (default) or "en"; the texts are swapped by i18n.js
  let ui = "vi"; try { ui = localStorage.getItem("aplus:ui") || "vi"; } catch {} root.lang = ui; if (ui === "en") root.dataset.lang = "en";
  window.setLang = (l) => { try { localStorage.setItem("aplus:ui", l); } catch {} location.reload(); };
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const apply = () => { root.dataset.theme = saved() || (mq.matches ? "dark" : "light"); document.dispatchEvent(new Event("aplus:theme")); };
  apply(); mq.addEventListener("change", apply);
  window.toggleTheme = () => { const t = root.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem(KEY, t); } catch {} root.dataset.theme = t; document.dispatchEvent(new Event("aplus:theme")); };
})();
