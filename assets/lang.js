// Question-language switch shared by quiz.js and drill.js.
// Questions are authored as <span class="en-t">English</span><span class="vi-t">Tiếng Việt</span>.
// Modes: "bi" (English + Vietnamese, default) or "en" (English only — exam conditions).
// Put <div class="lang-toggle"></div> anywhere on the page; the choice is remembered in this browser.
(function () {
  const KEY = "aplus:lang";
  let mode = "bi";
  try { mode = localStorage.getItem(KEY) || "bi"; } catch {}
  if (document.documentElement.lang === "en") { document.documentElement.dataset.lang = "en"; document.addEventListener("DOMContentLoaded", () => document.querySelectorAll(".lang-toggle").forEach((e) => e.remove())); return; }   // English site: questions are English anyway
  document.documentElement.dataset.lang = mode;

  const set = (m) => {
    mode = m;
    document.documentElement.dataset.lang = m;
    try { localStorage.setItem(KEY, m); } catch {}
    document.querySelectorAll(".lang-toggle button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.m === m)));
  };

  const mount = () => document.querySelectorAll(".lang-toggle").forEach((el) => {
    el.setAttribute("role", "group");
    el.setAttribute("aria-label", "Ngôn ngữ câu hỏi");
    el.innerHTML = '<span>Câu hỏi:</span>' +
      '<button type="button" data-m="bi">English + Tiếng Việt</button>' +
      '<button type="button" data-m="en">Chỉ English (như phòng thi)</button>';
    el.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => set(b.dataset.m)));
    set(mode);
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
