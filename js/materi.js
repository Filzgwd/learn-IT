(function () {
  const materialList = document.getElementById("materialList");
  const searchInput = document.getElementById("materiSearch");
  if (!materialList) return;

  const defaultMaterials = [
    {
      id: 1,
      name: "Pengembangan Website",
      desc: "Belajar mengenal dasar website dan cara kerjanya.",
      image: "../assets/img/a.jpeg",
      url: "materi/pengenalan-informatika.html",
      path: "website"
    },
    {
      id: 2,
      name: "Dasar HTML",
      desc: "Belajar membuat struktur konten website dengan HTML.",
      image: "../assets/img/logo.png",
      url: "materi/html-dasar.html",
      path: "website"
    },
    {
      id: 3,
      name: "Dasar CSS",
      desc: "Memberi warna, ukuran, dan layout pada elemen HTML.",
      image: "../assets/img/b.jpeg",
      url: "materi/css-dasar.html",
      path: "website"
    },
    {
      id: 4,
      name: "Dasar Javascript",
      desc: "Membuat website lebih hidup dengan Javascript.",
      image: "../assets/img/c.jpeg",
      url: "materi/javascript-dasar.html",
      path: "website"
    },
    {
      id: 5,
      name: "Front End Development",
      desc: "Mengatur tata letak website secara modern agar lebih rapi.",
      image: "../assets/img/d.jpeg",
      url: "materi/algoritma.html",
      path: "website"
    },
    {
      id: 6,
      name: "Back End Development",
      desc: "Membangun sistem di balik layar agar website dapat berjalan baik.",
      image: "../assets/img/f.jpeg",
      url: "materi/basis-data.html",
      path: "website"
    }
  ];

  function escapeHTML(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  const materials = JSON.parse(localStorage.getItem("materials")) || defaultMaterials;
  const quizzes = JSON.parse(localStorage.getItem("quizzes")) || [];

  function getMaterialProgress() {
    return JSON.parse(localStorage.getItem('materialProgress')) || {};
  }

  function getPath(material) {
    return String(material.path || 'website').trim();
  }

  function getQuizPath(quiz) {
    if (quiz.path) return String(quiz.path).trim();
    const material = materials.find((item) => Number(item.id) === Number(quiz.materialId));
    return material ? getPath(material) : 'website';
  }

  function getQuizForPath(path) {
    return quizzes.find((quiz) =>
      getQuizPath(quiz) === path &&
      Array.isArray(quiz.questionItems) &&
      quiz.questionItems.length > 0
    );
  }

  function isQuizCompleted(quiz) {
    if (!quiz) return false;
    return localStorage.getItem(`nilai_admin_quiz_${quiz.id}`) !== null;
  }

  function isPathComplete(material) {
    const progressData = getMaterialProgress();
    const path = getPath(material);
    const pathMaterials = materials.filter((item) => getPath(item) === path);
    return pathMaterials.length > 0 && pathMaterials.every((item) => Number(progressData[item.id] || 0) >= 100);
  }

  function renderMaterials(items) {
    if (!items.length) {
      materialList.innerHTML = '<div class="materi-empty">Tidak ada materi yang cocok.</div>';
      return;
    }

    materialList.innerHTML = items.map((material, index) => {
      const delayClass = `delay-${(index % 3) + 1}`;
      const image = material.image || "../assets/img/logo.png";
      const url = material.url || `material-detail.html?id=${encodeURIComponent(material.id)}`;
      const quiz = getQuizForPath(getPath(material));
      const quizButton = quiz && isPathComplete(material)
        ? isQuizCompleted(quiz)
          ? `<span class="learn-btn quiz-btn quiz-finished">Quiz Selesai</span>`
          : `<a href="quiz/admin-quiz.html?id=${encodeURIComponent(quiz.id)}" class="learn-btn quiz-btn link-animate">Kerjakan Quiz</a>`
        : "";

      return `
      <article class="materi-item fade-up ${delayClass}">
        <img src="${escapeHTML(image)}" alt="${escapeHTML(material.name)}" />
        <h3>${escapeHTML(material.name)}</h3>
        <p>${escapeHTML(material.desc)}</p>
        <a href="${escapeHTML(url)}" class="learn-btn link-animate">Pelajari Materi</a>
        ${quizButton}
      </article>
    `;
    }).join("");
  }

  renderMaterials(materials);

  if (searchInput) {
    searchInput.addEventListener("input", function (event) {
      const query = event.target.value.trim().toLowerCase();
      const filtered = materials.filter((material) =>
        material.name.toLowerCase().includes(query) ||
        material.desc.toLowerCase().includes(query)
      );

      renderMaterials(filtered);
    });
  }
})();
