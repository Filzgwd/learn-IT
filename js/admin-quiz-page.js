(function () {
  const mount = document.getElementById("dynamicQuizMount");
  if (!mount) return;

  const params = new URLSearchParams(window.location.search);
  const quizId = Number(params.get("id"));
  const quizzes = JSON.parse(localStorage.getItem("quizzes")) || [];
  const materials = JSON.parse(localStorage.getItem("materials")) || [];
  const quiz = quizzes.find((item) => Number(item.id) === quizId);

  function escapeHTML(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  if (!quiz) {
    mount.innerHTML = `
      <a href="../materi.html" class="back-link link-animate">Kembali ke daftar materi</a>
      <header class="topbar">
        <h1>Quiz tidak ditemukan</h1>
        <p>Data quiz belum tersedia atau sudah dihapus oleh admin.</p>
      </header>
    `;
    return;
  }

  function getMaterialProgress() {
    return JSON.parse(localStorage.getItem('materialProgress')) || {};
  }

  const questions = Array.isArray(quiz.questionItems) ? quiz.questionItems : [];
  const quizPath = quiz.path || materials.find((item) => Number(item.id) === Number(quiz.materialId))?.path || 'website';
  const backUrl = `../detail-materi.html?alur=${encodeURIComponent(quizPath)}`;
  const quizKey = `nilai_admin_quiz_${quiz.id}`;
  const previousScore = localStorage.getItem(quizKey);
  const hasCompletedQuiz = previousScore !== null;

  const progressData = getMaterialProgress();
  const pathMaterials = materials.filter((item) => item.path === quizPath);
  const pathCompleted = pathMaterials.length > 0 && pathMaterials.every((item) => Number(progressData[item.id] || 0) >= 100);

  if (hasCompletedQuiz) {
    const score = Number(previousScore || 0);
    const badgeText = score >= 80 ? '🎉 LULUS' : score >= 60 ? '👍 CUKUP' : '📚 BELUM LULUS';
    const statusMessage = score >= 80
      ? 'Kamu sudah menyelesaikan quiz ini dengan sangat baik.'
      : score >= 60
      ? 'Kamu sudah menyelesaikan quiz ini dengan cukup baik.'
      : 'Quiz ini sudah selesai, tetapi nilai masih bisa ditingkatkan.';

    mount.innerHTML = `
      <a href="${escapeHTML(backUrl)}" class="back-link link-animate">Kembali ke materi</a>
      <header class="topbar">
        <h1>Quiz Selesai</h1>
        <p>Quiz ini sudah selesai dan tidak dapat diulang kembali.</p>
      </header>
      <section class="quiz-wrapper fade-up">
        <div class="quiz-card quiz-finished-card">
          <div class="result-score">${score} / 100</div>
          <div class="result-subtitle">Status: <strong>Selesai</strong></div>
          <div class="badge-pill badge-pass">${escapeHTML(badgeText)}</div>
          <p>${escapeHTML(statusMessage)}</p>
          <div class="result-actions">
            <a href="${escapeHTML(backUrl)}" class="action-btn action-primary link-animate">Kembali ke Materi</a>
            <a href="../nilai.html" class="action-btn action-secondary link-animate">Lihat Nilai</a>
          </div>
        </div>
      </section>
    `;
    return;
  }

  if (!pathCompleted) {
    mount.innerHTML = `
      <a href="../materi.html" class="back-link link-animate">Kembali ke daftar materi</a>
      <header class="topbar">
        <h1>Quiz belum dapat diakses</h1>
        <p>Quiz ini akan terbuka setelah semua materi pada alur <strong>${escapeHTML(quizPath)}</strong> selesai dibaca.</p>
      </header>
    `;
    return;
  }

  const answerKey = {};

  document.title = `${quiz.name} - InformatikaKu`;

  const questionHTML = questions.map((question, index) => {
    const name = `q${index + 1}`;
    answerKey[name] = question.correct;

    const options = ["a", "b", "c", "d"].map((key) => `
      <label>
        <input type="radio" name="${name}" value="${key}">
        ${key.toUpperCase()}. ${escapeHTML(question.options?.[key])}
      </label>
    `).join("");

    return `
      <div class="question-box">
        <h3>${index + 1}. ${escapeHTML(question.text)}</h3>
        ${options}
      </div>
    `;
  }).join("");

  mount.innerHTML = `
    <a href="${escapeHTML(backUrl)}" class="back-link link-animate">Kembali ke materi</a>
    <header class="topbar">
      <h1>${escapeHTML(quiz.name)}</h1>
      <p>Jawab ${questions.length} pertanyaan berikut berdasarkan materi yang sudah kamu pelajari.</p>
    </header>
    <section class="quiz-wrapper fade-up">
      <form
        id="quizForm"
        class="quiz-card"
        data-quiz-key="nilai_admin_quiz_${escapeHTML(quiz.id)}"
        data-time-limit="${Number(quiz.duration || 30) * 60}"
        data-answer-key='${escapeHTML(JSON.stringify(answerKey))}'
      >
        <div class="quiz-header">
          <div class="timer-box">Timer: <span id="timer">00:00</span></div>
          <div class="progress-box">Jumlah: <span id="progressCount">${questions.length} soal</span></div>
        </div>
        ${questionHTML || '<p class="empty-state">Quiz ini belum memiliki soal.</p>'}
        ${questionHTML ? '<button type="submit" class="submit-btn">Kirim Jawaban</button>' : ''}
        <div id="resultPanel" class="result-panel">
          <div id="resultScore" class="result-score">0 / 100</div>
          <div class="result-subtitle">Hasil quiz kamu</div>
          <div id="resultBadge" class="badge-pill">Badge</div>
          <p id="resultText"></p>
          <div class="result-actions">
            <a href="${escapeHTML(backUrl)}" class="action-btn action-primary link-animate">Kembali ke Materi</a>
            <a href="../nilai.html" class="action-btn action-secondary link-animate">Lihat Nilai</a>
          </div>
        </div>
      </form>
    </section>
  `;
})();
