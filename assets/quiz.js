// Multiple-choice quiz component.
// Markup:
//   <div class="widget quiz">
//     <div class="mcq" data-answer="2">           <!-- 0-based index of the correct option -->
//       <p class="q">Question?</p>
//       <ol class="opts"><li>A</li><li>B</li><li>C</li><li>D</li></ol>
//       <p class="why">Explanation shown after answering.</p>
//     </div>
//   </div>
// Options are shuffled on load; first click locks the answer; a running score is shown per .quiz.
// Each locked answer is reported to window.Results (results.js) when that module is loaded.
(function () {
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function mountQuiz(quiz, quizIndex) {
    const items = Array.from(quiz.querySelectorAll(".mcq"));
    const score = document.createElement("p");
    score.className = "score";
    score.setAttribute("aria-live", "polite");
    quiz.appendChild(score);
    let answered = 0, correct = 0;
    const render = () => {
      score.textContent = answered === items.length
        ? `Kết quả: ${correct}/${items.length} câu đúng` + (correct === items.length ? " — xuất sắc!" : " — làm lại câu sai sau 1 ngày nhé.")
        : `Đã làm ${answered}/${items.length} câu`;
    };

    items.forEach((mcq, itemIndex) => {
      const answer = Number(mcq.dataset.answer);
      const lis = Array.from(mcq.querySelectorAll(".opts > li"));
      const opts = lis.map((li, i) => ({ html: li.innerHTML, right: i === answer }));
      const list = mcq.querySelector(".opts");
      list.innerHTML = "";
      shuffle(opts).forEach((o) => {
        const li = document.createElement("li");
        const b = document.createElement("button");
        b.type = "button";
        b.className = "opt";
        b.innerHTML = o.html;
        b.dataset.right = o.right ? "1" : "0";
        b.addEventListener("click", () => {
          if (mcq.classList.contains("answered")) return;
          mcq.classList.add("answered");
          answered++;
          if (o.right) correct++;
          list.querySelectorAll("button.opt").forEach((x) => {
            x.disabled = true;
            if (x.dataset.right === "1") x.classList.add("right");
          });
          if (!o.right) b.classList.add("wrong");
          render();
          if (window.Results) {
            const qEl = mcq.querySelector(".q .en-t") || mcq.querySelector(".q");
            Results.quizAnswer("quiz" + quizIndex, items.length, {
              n: itemIndex + 1,
              q: qEl.textContent.trim().replace(/^P?\d+\.\s*/, ""),
              chosen: b.textContent.trim(),
              correct: list.querySelector('button[data-right="1"]').textContent.trim(),
              ok: o.right
            });
          }
        });
        li.appendChild(b);
        list.appendChild(li);
      });
    });
    render();
  }

  document.querySelectorAll(".quiz").forEach((q, i) => mountQuiz(q, i));
})();
