// Persistent checklist: <ul class="checklist" data-store="plan-30"> <li data-id="d01">...</li> </ul>
// Each <li> gets a checkbox; state is saved in this browser's localStorage (per-viewer convenience only).
(function () {
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || "{}"); } catch { return {}; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} if (window.Store) Store.touch(); };

  document.querySelectorAll(".checklist[data-store]").forEach((ul) => {
    const key = "aplus:" + ul.dataset.store;
    const state = read(key);
    ul.querySelectorAll("li[data-id]").forEach((li) => {
      const box = document.createElement("input");
      box.type = "checkbox";
      box.setAttribute("aria-label", "Đánh dấu hoàn thành");
      box.checked = !!state[li.dataset.id];
      li.classList.toggle("done", box.checked);
      box.addEventListener("change", () => {
        state[li.dataset.id] = box.checked;
        li.classList.toggle("done", box.checked);
        write(key, state);
      });
      li.prepend(box);
    });
  });
})();
