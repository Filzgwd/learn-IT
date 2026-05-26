(function () {
  const container = document.getElementById("materialDetail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const materialId = Number(params.get("id"));
  const materials = JSON.parse(localStorage.getItem("materials")) || [];
  const quizzes = JSON.parse(localStorage.getItem("quizzes")) || [];
  const material = materials.find((item) => Number(item.id) === materialId);

  function getPath(material) {
    return String(material?.path || 'website').trim();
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

  const quiz = getQuizForPath(getPath(material));

  function getMaterialProgress() {
    return JSON.parse(localStorage.getItem('materialProgress')) || {};
  }

  function setMaterialProgress(id, value) {
    const progress = getMaterialProgress();
    progress[id] = Math.min(100, Math.max(0, value));
    localStorage.setItem('materialProgress', JSON.stringify(progress));
  }

  function computeScrollPercent() {
    // Prefer measuring scroll inside the material container if it is actually scrollable,
    // otherwise fall back to document scroll. This handles layouts where the page
    // itself scrolls instead of the material container.
    try {
      const scrollTarget = mainContentEl || container;
      const style = scrollTarget && window.getComputedStyle(scrollTarget);
      const isContainerScrollable = scrollTarget && style &&
        (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
        scrollTarget.scrollHeight > scrollTarget.clientHeight;

      if (isContainerScrollable) {
        const scrollTop = scrollTarget.scrollTop;
        const clientHeight = scrollTarget.clientHeight;
        const maxScroll = scrollTarget.scrollHeight - clientHeight;
        if (maxScroll <= 0) return 0;
        if (scrollTop + clientHeight >= scrollTarget.scrollHeight - 2) return 100;
        return Math.min(100, Math.round((scrollTop / maxScroll) * 100));
      }
    } catch (e) {
      // ignore and fallback to document
    }

    const scrollTarget = document.scrollingElement || document.documentElement || document.body;
    const scrollTop = scrollTarget.scrollTop || 0;
    const windowHeight = window.innerHeight || (document.documentElement.clientHeight || 0);
    const pageHeight = scrollTarget.scrollHeight || 0;
    const maxScroll = pageHeight - windowHeight;
    if (maxScroll <= 0) return 0;
    if (scrollTop + windowHeight >= pageHeight - 2) return 100;
    return Math.min(100, Math.round((scrollTop / maxScroll) * 100));
  }

  function formatProgressMessage(percent) {
    return percent >= 100
      ? 'Selamat! Materi telah selesai dibaca. Buka Dashboard untuk melihat progress lengkap.'
      : 'Scroll sampai akhir materi untuk meningkatkan progress.';
  }

  function escapeHTML(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function flushList(listType, items) {
    if (items.length === 0) return "";

    const tag = listType === "ordered" ? "ol" : "ul";
    const listItems = items.map((item) => `<li>${escapeHTML(item)}</li>`).join("");

    return `<${tag} class="material-list-block">${listItems}</${tag}>`;
  }

  function wrapContentSections(html) {
    if (typeof html !== 'string' || !html.trim()) return html;
    if (html.includes('class="content-section"') || html.includes("class='content-section'")) {
      return html;
    }

    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    const sections = [];
    let current = { title: '', body: [] };

    const flushCurrent = () => {
      if (current.title || current.body.length) {
        sections.push(current);
        current = { title: '', body: [] };
      }
    };

    Array.from(tmp.children).forEach((node) => {
      if (node.tagName === 'H3') {
        flushCurrent();
        current.title = node.textContent.trim();
      } else if (node.tagName === 'P' || (node.tagName === 'DIV' && node.querySelector('img'))) {
        if (!current.title && current.body.length) {
          flushCurrent();
        }
        current.body.push(node.outerHTML);
      } else {
        if (!current.title && current.body.length) {
          flushCurrent();
        }
        current.body.push(node.outerHTML);
      }
    });
    flushCurrent();

    if (!sections.length) {
      return html;
    }

    return sections
      .map(
        (section) => `
      <section class="content-section">
        ${section.title ? `<div class="section-header"><h3 class="sub-title">${escapeHTML(section.title)}</h3></div>` : ''}
        <div class="section-body">
          ${section.body.join('\n')}
        </div>
      </section>`
      )
      .join('\n');
  }

  function renderStructuredContent(content) {
    const lines = String(content || "")
      .split(/\r?\n/)
      .map((line) => line.trim());

    let html = "";
    let paragraph = [];
    let listItems = [];
    let listType = "";

    function flushParagraph() {
      if (paragraph.length === 0) return;
      html += `<p>${escapeHTML(paragraph.join(" "))}</p>`;
      paragraph = [];
    }

    function flushCurrentList() {
      html += flushList(listType, listItems);
      listItems = [];
      listType = "";
    }

    lines.forEach((line) => {
      if (!line) {
        flushParagraph();
        flushCurrentList();
        return;
      }

      const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
      const bulletMatch = line.match(/^[-*]\s+(.+)$/);
      const orderedMatch = line.match(/^\d+\.\s+(.+)$/);

      if (headingMatch) {
        flushParagraph();
        flushCurrentList();

        const level = Math.min(headingMatch[1].length + 2, 4);
        html += `<h${level}>${escapeHTML(headingMatch[2])}</h${level}>`;
        return;
      }

      if (bulletMatch) {
        flushParagraph();

        if (listType && listType !== "bullet") {
          flushCurrentList();
        }

        listType = "bullet";
        listItems.push(bulletMatch[1]);
        return;
      }

      if (orderedMatch) {
        flushParagraph();

        if (listType && listType !== "ordered") {
          flushCurrentList();
        }

        listType = "ordered";
        listItems.push(orderedMatch[1]);
        return;
      }

      flushCurrentList();
      paragraph.push(line);
    });

    flushParagraph();
    flushCurrentList();

    return html || "<p>Belum ada isi detail untuk materi ini.</p>";
  }

  if (!material) {
    container.innerHTML = `
      <span class="badge">Materi</span>
      <h2>Materi tidak ditemukan</h2>
      <p>Data materi belum tersedia atau sudah dihapus oleh admin.</p>
    `;
    return;
  }

  document.title = `${material.name} - LearnIT`;

  const detailContent = wrapContentSections(material.content || material.desc);
  const progressData = getMaterialProgress();
  const storedProgress = Number(progressData[materialId] || 0);
  const currentPath = getPath(material);
  const pathMaterials = materials.filter((item) => getPath(item) === currentPath);
  const pathCompleted = pathMaterials.length > 0 && pathMaterials.every((item) => Number(progressData[item.id] || 0) >= 100);
  const quizKey = quiz ? `nilai_admin_quiz_${quiz.id}` : '';
  const isQuizFinished = quizKey ? localStorage.getItem(quizKey) !== null : false;

  const quizSection = quiz
    ? `
      <div class="video-box${pathCompleted ? '' : ' disabled-quiz'}">
        <h3>${escapeHTML(quiz.name)}</h3>
        <p>${pathCompleted
          ? isQuizFinished
            ? 'Quiz ini sudah selesai. Kamu tidak dapat mengakses ulang quiz ini.'
            : 'Kerjakan quiz untuk menguji pemahamanmu tentang materi ini.'
          : 'Selesaikan semua materi pada alur ini terlebih dahulu agar quiz dapat dibuka.'}
        </p>
        ${pathCompleted && !isQuizFinished ? `<a class="video-link link-animate" href="quiz/admin-quiz.html?id=${encodeURIComponent(quiz.id)}">Lanjut ke Quiz</a>` : ''}
        ${pathCompleted && isQuizFinished ? '<span class="quiz-complete-label">Selesai</span>' : ''}
      </div>
    `
    : '';

  container.innerHTML = `
    <div class="material-detail-hero">
      <div class="material-detail-intro">
        <span class="badge">${escapeHTML(material.topic || "Materi")}</span>
        <div class="material-detail-progress">
          <strong>Progres materi:</strong>
          <span id="materialProgressValue">${storedProgress}%</span>
          <p id="materialProgressMessage">${escapeHTML(formatProgressMessage(storedProgress))}</p>
        </div>
        <h2>${escapeHTML(material.name)}</h2>
        <p>${escapeHTML(material.desc)}</p>
      </div>
      ${material.image ? `<img class="material-detail-image" src="${escapeHTML(material.image)}" alt="${escapeHTML(material.name)}" />` : ""}
    </div>
    <div class="admin-material-content">
      <div id="materialCompleteLink" style="margin-top: 16px; display: ${storedProgress >= 100 ? 'block' : 'none'};">
        <a href="dashboard.html" class="link-animate">Lihat Dashboard</a>
      </div>
      ${detailContent && String(detailContent).trim().startsWith('<') ? detailContent : renderStructuredContent(detailContent)}
      ${quizSection}
    </div>
  `;

  const progressValueEl = document.getElementById('materialProgressValue');
  const progressMessageEl = document.getElementById('materialProgressMessage');
  const completeLinkEl = document.getElementById('materialCompleteLink');
  const mainContentEl = document.querySelector('.main-content');
  let savedProgress = storedProgress;

  function updateProgressUI(percent) {
    if (progressValueEl) {
      progressValueEl.textContent = `${percent}%`;
    }
    if (progressMessageEl) {
      progressMessageEl.textContent = formatProgressMessage(percent);
    }
    if (completeLinkEl) {
      completeLinkEl.style.display = percent >= 100 ? 'block' : 'none';
    }
  }

  function saveProgress(percent) {
    const normalizedPercent = Math.min(100, Math.max(0, percent));
    if (normalizedPercent > savedProgress) {
      savedProgress = normalizedPercent;
      setMaterialProgress(materialId, normalizedPercent);
    }
  }

  function handleScroll() {
    if (!materialId || !progressValueEl) return;
    const percent = computeScrollPercent();
    saveProgress(percent);
    updateProgressUI(Math.max(percent, savedProgress));
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  document.addEventListener('scroll', handleScroll, { passive: true });
  if (mainContentEl) {
    mainContentEl.addEventListener('scroll', handleScroll, { passive: true });
  }
  window.addEventListener('resize', handleScroll, { passive: true });
  window.addEventListener('beforeunload', () => saveProgress(computeScrollPercent()));
  setTimeout(handleScroll, 100);
})();
