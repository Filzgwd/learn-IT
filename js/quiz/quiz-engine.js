(function () {
  const form = document.getElementById("quizForm");
  if (!form) return;

  const quizKey = form.dataset.quizKey;
  const timeLimit = Number(form.dataset.timeLimit || 600);
  const answerKey = JSON.parse(form.dataset.answerKey || "{}");

  const timerEl = document.getElementById("timer");
  const progressEl = document.getElementById("progressCount");
  const resultPanel = document.getElementById("resultPanel");
  const resultScore = document.getElementById("resultScore");
  const resultText = document.getElementById("resultText");
  const badge = document.getElementById("resultBadge");
  const questions = form.querySelectorAll(".question-box");

  if (progressEl) {
    progressEl.textContent = `${questions.length} soal`;
  }

  let remaining = timeLimit;

function renderTimer() {
  const m = String(Math.floor(remaining / 60)).padStart(2, "0");
  const s = String(remaining % 60).padStart(2, "0");

  if (timerEl) {
    timerEl.textContent = `${m}:${s}`;

    // Timer merah saat sisa 1 menit
    if (remaining <= 60) {
      timerEl.style.color = "#ef4444";
      timerEl.style.fontWeight = "bold";
      timerEl.style.animation = "pulse 1s infinite";
    }
  }
}

  renderTimer();

  const interval = setInterval(() => {
    remaining--;
    renderTimer();

  if (remaining <= 0) {
  clearInterval(interval);

  // tampilkan popup waktu habis
  alert("⏰ Waktu quiz telah habis!\nJawaban akan otomatis dikumpulkan.");

  // auto submit
  submitQuiz(true);
}
  }, 1000);

  function submitQuiz(auto = false) {
    clearInterval(interval);

    let score = 0;

    Object.keys(answerKey).forEach((q) => {
      const selected = form.querySelector(`input[name="${q}"]:checked`);

      if (selected && selected.value === answerKey[q]) {
        score += 10;
      }
    });

    localStorage.setItem(quizKey, score);

    if (resultPanel) {
      resultPanel.classList.add("show");
    }

    let display = 0;

    const anim = setInterval(() => {
      display += 2;

      if (display >= score) {
        display = score;
        clearInterval(anim);
      }

      if (resultScore) {
        resultScore.textContent = `${display} / 100`;
      }
    }, 25);

    if (score >= 80) {
      if (badge) {
        badge.textContent = "🎉 LULUS";
        badge.className = "badge-pill badge-pass";
      }

      if (resultText) {
        resultText.textContent = auto
          ? "Waktu habis. Hasilmu tetap sangat baik."
          : "Selamat! Pemahamanmu sangat baik.";
      }
    } else if (score >= 60) {
      if (badge) {
        badge.textContent = "👍 CUKUP";
        badge.className = "badge-pill badge-mid";
      }

      if (resultText) {
        resultText.textContent = auto
          ? "Waktu habis. Hasilmu cukup baik."
          : "Bagus, tapi masih bisa ditingkatkan.";
      }
    } else {
      if (badge) {
        badge.textContent = "📚 BELUM LULUS";
        badge.className = "badge-pill badge-fail";
      }

      if (resultText) {
        resultText.textContent = auto
          ? "Waktu habis. Coba pelajari lagi materinya."
          : "Pelajari lagi materi dan coba ulangi quiz.";
      }
    }

    const btn = form.querySelector(".submit-btn");
    if (btn) {
      btn.disabled = true;
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    submitQuiz(false);
  });
})();