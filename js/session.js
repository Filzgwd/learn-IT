// Check if user is logged in
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const isLoggedIn = localStorage.getItem("isLoggedIn");

const userDisplayName = document.getElementById("userDisplayName");

if (userDisplayName) {
  if (currentUser && currentUser.namaLengkap) {
    userDisplayName.textContent = currentUser.namaLengkap;
  } else {
    userDisplayName.textContent = "Pengguna";
  }
}

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
  logoutButton.addEventListener("click", function (e) {

    e.preventDefault();

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");

    if (
      window.location.pathname.includes("/pages/materi/") ||
      window.location.pathname.includes("/pages/quiz/")
    ) {

      window.location.href = "../../index.html";

    } else if (window.location.pathname.includes("/pages/")) {

      window.location.href = "../index.html";

    } else {

      window.location.href = "index.html";

    }

  });
}

const protectedPages = [
  "dashboard.html",
  "materi.html",
  "nilai.html",
  "pengenalan-informatika.html",
  "algoritma.html",
  "html-dasar.html",
  "css-dasar.html",
  "javascript-dasar.html",
  "basis-data.html",
  "pengenalan-informatika-quiz.html",
  "algoritma-quiz.html",
  "html-quiz.html",
  "css-quiz.html",
  "javascript-quiz.html",
  "basis-data-quiz.html",
  "admin-quiz.html"
];

const currentPage = window.location.pathname;

const isProtected = protectedPages.some(page =>
  currentPage.includes(page)
);

if (isProtected && isLoggedIn !== "true") {

  if (
    currentPage.includes("/pages/materi/") ||
    currentPage.includes("/pages/quiz/")
  )

    window.location.href = "../login.html";

  else if (currentPage.includes("/pages/"))

    window.location.href = "login.html";

}

