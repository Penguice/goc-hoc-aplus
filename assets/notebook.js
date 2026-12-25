// Notebook helper: the learner copies key points by hand into a paper notebook.
// Reads window.NOTEBOOK (assets/data-notebook.js) for this lesson (key = the 4-digit file prefix, e.g. "0016"):
//   rows:  texts of <td class="port"> cells whose table rows should be highlighted (yellow + 📝)
//   lines: short points shown in a "📝 Ghi vào sổ" box placed before the "Luyện nhớ" section. A line starting with "⚠" is a past mistake.
(function () {
  const key = (location.pathname.match(/(\d{4})-[^/]*\.html$/) || [])[1];
  const data = key && window.NOTEBOOK && window.NOTEBOOK[key];
  if (!data) return;
  const T = (s) => (window.I18N ? I18N.tr(s) : s), want = new Set(data.rows || []);
  let marked = 0;
  document.querySelectorAll("td.port").forEach((td) => {
    if (want.has(td.dataset.vi || td.textContent.trim())) { td.parentElement.classList.add("ghi"); marked++; }
  });
  const meta = document.querySelector(".meta");
  if (meta) {
    const p = document.createElement("p"); p.className = "ghi-legend";
    p.innerHTML = '<mark>Dòng tô vàng có 📝</mark> là chỗ nên chép vào sổ. Cuối phần lý thuyết có khung <strong>📝 Ghi vào sổ</strong> tóm tắt cả bài.';
    meta.after(p);
  }
  if (data.lines && data.lines.length) {
    const box = document.createElement("section"); box.className = "notebook"; box.setAttribute("aria-label", "Ghi vào sổ");
    const h = document.createElement("h3"); h.textContent = "📝 Ghi vào sổ"; box.appendChild(h);
    const ol = document.createElement("ol");
    data.lines.forEach((t) => { const li = document.createElement("li"); li.textContent = T(t); if (t.startsWith("⚠")) li.className = "warn"; ol.appendChild(li); });
    box.appendChild(ol);
    const hint = document.createElement("p"); hint.className = "hint";
    hint.textContent = "Chép tay bằng lời của bạn, mỗi ý một dòng. Dòng ⚠ là chỗ hay nhầm, nên viết bằng bút màu.";
    box.appendChild(hint);
    const target = [...document.querySelectorAll("h2")].find((h2) => /Luyện nhớ/.test(h2.dataset.vi || h2.textContent));
    (target || document.querySelector(".callout.ok") || document.querySelector(".nav-foot")).before(box);
  }
  window.__notebookMarked = marked;
})();
