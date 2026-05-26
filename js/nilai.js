const nilaiUserName = document.getElementById("nilaiUserName");
const currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
const activeUser = localStorage.getItem("activeUserName");

if (nilaiUserName) {
  nilaiUserName.textContent =
    currentUser?.namaLengkap ||
    currentUser?.name ||
    activeUser ||
    "Pengguna";
}

const cards = [
  { nilaiId: "nilaiPengenalan", statusId: "statusPengenalan", path: "website" },
  { nilaiId: "nilaiAlgoritma", statusId: "statusAlgoritma", path: "algoritma" },
  { nilaiId: "nilaiUiux", statusId: "statusUiux", path: "uiux" },
  { nilaiId: "nilaiAi", statusId: "statusAi", path: "ai" },
  { nilaiId: "nilaiMobile", statusId: "statusMobile", path: "mobile" }
];

const quizzes = JSON.parse(localStorage.getItem("quizzes")) || [];

cards.forEach(({ nilaiId, statusId, path }) => {
  const nilaiEl = document.getElementById(nilaiId);
  const statusEl = document.getElementById(statusId);
  const quiz = quizzes.find((item) => String(item.path || "").trim() === path);
  const scoreKey = quiz ? `nilai_admin_quiz_${quiz.id}` : null;
  const scoreValue = scoreKey ? localStorage.getItem(scoreKey) : null;
  const score = scoreValue !== null ? Number(scoreValue) : null;
  const hasScore = score !== null;

  if (nilaiEl) {
    nilaiEl.textContent = hasScore ? `${score} / 100` : "0/0";
  }

  if (statusEl) {
    if (!hasScore) {
      statusEl.textContent = "Belum dikerjakan";
      statusEl.className = "status belum";
    } else if (score >= 80) {
      statusEl.textContent = "Lulus";
      statusEl.className = "status selesai";
    } else if (score >= 60) {
      statusEl.textContent = "Cukup";
      statusEl.className = "status belum";
    } else {
      statusEl.textContent = "Tidak Lulus";
      statusEl.className = "status gagal";
    }
  }
});
