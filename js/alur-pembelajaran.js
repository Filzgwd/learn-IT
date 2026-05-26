(function () {
  const learningPathList = document.getElementById("learningPathList");
  const searchInput = document.getElementById("learningSearch");
  if (!learningPathList) return;

  const defaultMaterials = [
    {
      id: 1,
      name: "Algoritma & Pemrograman",
      desc: "Mempelajari logika, alur, dan dasar pembuatan program.",
      image: "../assets/img/f.jpeg",
      url: "detail-materi.html?alur=algoritma"
    },
    {
      id: 2,
      name: "Pengembangan Website",
      desc: "Membuat dan mendesain aplikasi berbasis web dan mobile.",
      image: "../assets/img/a.jpeg",
      url: "detail-materi.html?alur=website"
    },
    {
      id: 3,
      name: "Desain UI/UX",
      desc: "Memahami interaksi pengguna dan desain antarmuka.",
      image: "../assets/img/c.jpeg",
      url: "detail-materi.html?alur=uiux"
    },
    {
      id: 4,
      name: "Kecerdasan Buatan",
      desc: "Mengenal AI dan teknik pengolahan serta analisis data.",
      image: "../assets/img/d.jpeg",
      url: "detail-materi.html?alur=ai"
    },
    {
      id: 5,
      name: "Pemrograman Mobile",
      desc: "Menjaga keamanan data dan sistem dari ancaman digital.",
      image: "../assets/img/b.jpeg",
      url: "detail-materi.html?alur=mobile"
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

  const materials = defaultMaterials;

  function renderLearningPaths(items) {
    if (!items.length) {
      learningPathList.innerHTML = '<div class="materi-empty">Tidak ada alur pembelajaran yang cocok.</div>';
      return;
    }

    learningPathList.innerHTML = items.map((material, index) => {
      const image = material.image || "../assets/img/logo.png";
      const url = material.url || `material-detail.html?id=${encodeURIComponent(material.id)}`;
      return `
      <a class="materi-card learning-path-card" href="${escapeHTML(url)}">
        <img
          src="${escapeHTML(image)}"
          alt="${escapeHTML(material.name)}"
          class="materi-image"
        />

        <div class="path-card-body">
          <h3>${escapeHTML(material.name)}</h3>
          <p>${escapeHTML(material.desc)}</p>
        </div>
      </a>
    `;
    }).join("");
  }

  renderLearningPaths(materials);

  if (searchInput) {
    searchInput.addEventListener("input", function (event) {
      const query = event.target.value.trim().toLowerCase();
      const filtered = materials.filter((material) =>
        material.name.toLowerCase().includes(query) ||
        material.desc.toLowerCase().includes(query)
      );

      renderLearningPaths(filtered);
    });
  }
})();
