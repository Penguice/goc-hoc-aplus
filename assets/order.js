// Ordering exercise: click items in the correct sequence (pinouts, process steps, the 10-step malware removal…).
// Usage:
//   <div class="widget order" id="t568b"></div>
//   <script src="../assets/order.js"></script>
//   <script>Order.mount(document.getElementById("t568b"), {
//     label: "T568B pin 1→8", prompt: "Click the wires in pin order 1 → 8", vi: "Bấm các dây theo thứ tự chân 1 → 8",
//     items: ["white/orange", "orange", ...]          // correct order; duplicates not allowed
//   });</script>
// A wrong pick flashes red and counts as a mistake; progress is reported as {tries, mistakes, completed, perfect} to window.Results.
window.Order = (function () {
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function mount(root, cfg) {
    if (window.I18N) I18N.deep(cfg);
    let tries = 0, mistakes = 0, completed = false, perfect = false;
    const report = () => window.Results && Results.order(root.id, cfg.label, { tries, mistakes, completed, perfect });

    function start() {
      tries++;
      let pos = 0, roundMistakes = 0;
      root.innerHTML = `
        <p class="prompt" style="font-weight:600;margin:0 0 .5rem"><span class="en-t"></span>${cfg.vi ? '<span class="vi-t"></span>' : ""}</p>
        <div class="picked" aria-label="Đã chọn"></div>
        <div class="pool" aria-label="Lựa chọn"></div>
        <p class="fb" aria-live="polite"></p>`;
      root.querySelector(".en-t").textContent = cfg.prompt;
      if (cfg.vi) root.querySelector(".vi-t").textContent = cfg.vi;
      const picked = root.querySelector(".picked"), pool = root.querySelector(".pool"), fb = root.querySelector(".fb");
      shuffle(cfg.items).forEach((item) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "chip"; b.textContent = item;
        b.addEventListener("click", () => {
          if (item === cfg.items[pos]) {
            pos++;
            b.classList.add("ok"); b.disabled = true;
            b.textContent = pos + ". " + item;
            picked.appendChild(b);
            if (pos === cfg.items.length) {
              completed = true; perfect = perfect || roundMistakes === 0;
              fb.innerHTML = roundMistakes === 0 ? "✓ Hoàn hảo — đúng toàn bộ thứ tự." : `✓ Xong, nhưng chọn nhầm ${roundMistakes} lần. `;
              if (roundMistakes) {
                const again = document.createElement("button");
                again.type = "button"; again.className = "btn ghost"; again.textContent = "Làm lại từ đầu";
                again.addEventListener("click", start);
                fb.appendChild(again);
              }
              report();
            }
          } else {
            mistakes++; roundMistakes++;
            b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 500);
            fb.textContent = `✗ Chưa đúng — vị trí ${pos + 1} không phải "${item}".`;
            report();
          }
        });
        pool.appendChild(b);
      });
    }
    start();
  }
  return { mount };
})();
