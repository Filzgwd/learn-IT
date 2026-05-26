(function () {
  const title = document.getElementById("detailTitle");
  const subtitle = document.getElementById("detailSubtitle");
  const list = document.getElementById("detailMateriList");
  const search = document.getElementById("detailSearch");
  if (!title || !subtitle || !list) return;

  const pathInfo = {
    algoritma: {
      title: "Materi - Materi Algoritma & Pemrograman",
      subtitle: "Mempelajari logika, alur, dan dasar pembuatan program"
    },
    website: {
      title: "Materi - Materi Pengembangan Website",
      subtitle: "Mempelajari cara membuat website modern dan interaktif"
    },
    uiux: {
      title: "Materi - Materi Desain UI/UX",
      subtitle: "Memahami interaksi pengguna dan desain antarmuka"
    },
    ai: {
      title: "Materi - Materi Kecerdasan Buatan",
      subtitle: "Mengenal AI dan teknik pengolahan serta analisis data"
    },
    mobile: {
      title: "Materi - Materi Pemrograman Mobile",
      subtitle: "Mempelajari dasar aplikasi mobile dan keamanan data digital"
    }
  };

  function escapeHTML(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalizeMaterial(material) {
    const id = material.id || Date.now();
    return {
      id,
      name: material.name || "Materi Baru",
      path: material.path || "website",
      desc: material.desc || "Belum ada deskripsi.",
      image: material.image || "../assets/img/logo.png",
      url: material.url || `material-detail.html?id=${encodeURIComponent(id)}`
    };
  }

  const params = new URLSearchParams(window.location.search);
  const selectedPath = params.get("alur") || "website";
  const selectedInfo = pathInfo[selectedPath] || pathInfo.website;
  const storedMaterials = JSON.parse(localStorage.getItem("materials")) || [];
  const materials = storedMaterials
    .filter((material) => material.createdByAdmin || Number(material.id) > 1000)
    .map(normalizeMaterial);
  const pathMaterials = materials.filter((material) => material.path === selectedPath);

  title.textContent = selectedInfo.title;
  subtitle.textContent = selectedInfo.subtitle;
  document.title = `${selectedInfo.title} - LearnIT`;

  function render(items) {
    if (!items.length) {
      list.innerHTML = '<div class="materi-empty">Belum ada materi di alur ini. Tambahkan melalui halaman admin.</div>';
      return;
    }

    list.innerHTML = items.map((item) => `
      <article class="materi-item">
        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" />
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.desc)}</p>
        <a href="${escapeHTML(item.url)}" class="learn-btn link-animate">Pelajari Materi</a>
      </article>
    `).join("");
  }

  render(pathMaterials);

  if (search) {
    search.addEventListener("input", function (event) {
      const query = event.target.value.trim().toLowerCase();
      const filtered = pathMaterials.filter((item) =>
        item.name.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query)
      );

      render(filtered);
    });
  }
})();
