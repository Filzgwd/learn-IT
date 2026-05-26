// Show admin link if user is admin
function checkAdminAccess() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  const adminLink = document.getElementById('adminLink');
  
  if (currentUser && currentUser.role === 'admin' && adminLink) {
    adminLink.style.display = 'flex';
    adminLink.style.alignItems = 'center';
    adminLink.style.gap = '8px';
  }
}

function getMaterialProgress() {
  return JSON.parse(localStorage.getItem('materialProgress')) || {};
}

function getStoredMaterials() {
  try {
    const materials = JSON.parse(localStorage.getItem('materials')) || [];
    return Array.isArray(materials) ? materials : [];
  } catch (error) {
    return [];
  }
}

function getDashboardMaterials() {
  return getStoredMaterials().filter(material => material.createdByAdmin || Number(material.id) > 1000);
}

const defaultQuizKeys = [
  'nilai_pengenalan_informatika',
  'nilai_algoritma',
  'nilai_html',
  'nilai_css',
  'nilai_javascript',
  'nilai_basis_data'
];

function getStoredQuizzes() {
  try {
    const quizzes = JSON.parse(localStorage.getItem('quizzes')) || [];
    return Array.isArray(quizzes) ? quizzes : [];
  } catch (error) {
    return [];
  }
}

function getAvailableQuizKeys() {
  const quizKeys = new Set(defaultQuizKeys);

  getStoredQuizzes().forEach(quiz => {
    if (quiz && quiz.id !== undefined && quiz.id !== null) {
      quizKeys.add(`nilai_admin_quiz_${quiz.id}`);
    }
  });

  return quizKeys;
}

function getCompletedQuizScores(availableQuizKeys) {
  const scoreKeys = new Set(availableQuizKeys);
  const completedScores = [];

  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i);
    if (key && /^nilai_(admin_quiz_\d+|pengenalan_informatika|algoritma|html|css|javascript|basis_data)$/.test(key)) {
      scoreKeys.add(key);
    }
  }

  scoreKeys.forEach(key => {
    const scoreValue = localStorage.getItem(key);
    if (scoreValue === null) return;

    const score = Number(scoreValue);
    if (Number.isFinite(score)) {
      completedScores.push({ key, score: Math.max(0, score) });
    }
  });

  return completedScores;
}

function updateQuizStats() {
  const completedQuizzesCount = document.getElementById('completedQuizzesCount');
  const totalQuizzesLabel = document.getElementById('totalQuizzesLabel');
  const totalLearningPoints = document.getElementById('totalLearningPoints');
  const availableQuizKeys = getAvailableQuizKeys();
  const completedScores = getCompletedQuizScores(availableQuizKeys);
  const totalQuizzes = Math.max(availableQuizKeys.size, completedScores.length);
  const totalPoints = completedScores.reduce((sum, item) => sum + item.score, 0);

  if (completedQuizzesCount) {
    completedQuizzesCount.textContent = String(completedScores.length);
  }

  if (totalQuizzesLabel) {
    totalQuizzesLabel.textContent = `Dari ${totalQuizzes} Quiz`;
  }

  if (totalLearningPoints) {
    totalLearningPoints.textContent = String(Math.round(totalPoints));
  }
}

let showMobilePath = false;

const learningPathConfig = {
  algoritma: {
    title: 'Algoritma & Pemrograman',
    desc: 'Mempelajari logika, algoritma, dan dasar coding.',
    image: '../assets/img/f.jpeg'
  },
  website: {
    title: 'Pengembangan Website',
    desc: 'Membuat dan mendesain aplikasi website.',
    image: '../assets/img/a.jpeg'
  },
  ai: {
    title: 'Kecerdasan Buatan',
    desc: 'Mengenal AI dan teknik machine learning.',
    image: '../assets/img/d.jpeg'
  },
  uiux: {
    title: 'Desain UI/UX',
    desc: 'Memahami konsep desain interface modern.',
    image: '../assets/img/c.jpeg'
  },
  mobile: {
    title: 'Pemrograman Mobile',
    desc: 'Menjaga keamanan data dan sistem dari ancaman digital.',
    image: '../assets/img/b.jpeg'
  }
};

function renderLearningPathCards() {
  const container = document.getElementById('materialPathCards');
  if (!container) return;

  const storedMaterials = getDashboardMaterials();
  const progressData = getMaterialProgress();

  container.innerHTML = Object.entries(learningPathConfig).map(([path, config]) => {
    const materialsInPath = storedMaterials.filter(m => String(m.path || '').trim() === path);
    const totalCount = materialsInPath.length;
    const doneCount = materialsInPath.filter(m => Number(progressData[m.id] || 0) >= 100).length;
    const pathPercent = totalCount > 0
      ? Math.round(materialsInPath.reduce((sum, m) => sum + Math.min(100, Math.max(0, Number(progressData[m.id] || 0))), 0) / totalCount)
      : 0;
    const url = `detail-materi.html?alur=${encodeURIComponent(path)}`;

    return `
      <div class="materi-card${path === 'mobile' && !showMobilePath ? ' hidden' : ''}" data-path="${path}">
        <img src="${config.image}" alt="${config.title}" class="logo-img" />
        <h3>${config.title}</h3>
        <p>${config.desc}</p>
        <div class="materi-count-label">${totalCount > 0 ? `${doneCount}/${totalCount} Materi` : 'Belum ada materi'}</div>
        <div class="materi-footer">
          <span class="materi-percent">${pathPercent}%</span>
          <button type="button" data-url="${url}">
            <i class="fa-solid fa-play"></i>
            Lanjutkan
          </button>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('button[data-url]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.href = btn.dataset.url;
    });
  });
}

function initShowAllMaterials() {
  const showAllLink = document.getElementById('showAllMaterials');
  const materialGrid = document.getElementById('materialPathCards');

  if (showAllLink) {
    showAllLink.addEventListener('click', event => {
      event.preventDefault();
      const mobileCard = document.querySelector('.materi-card[data-path="mobile"]');

      if (!showMobilePath) {
        showMobilePath = true;
        if (mobileCard) mobileCard.classList.remove('hidden');
        showAllLink.textContent = 'Lihat Lebih Sedikit';
        mobileCard?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        showMobilePath = false;
        if (mobileCard) mobileCard.classList.add('hidden');
        showAllLink.textContent = 'Lihat Semua';
        materialGrid?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
}

function updateDashboardProgress() {
  const progressData = getMaterialProgress();
  const dashboardProgressValue = document.getElementById('dashboardProgressValue');
  const dashboardProgressFill = document.getElementById('dashboardProgressFill');
  const totalMaterialsCount = document.getElementById('totalMaterialsCount');
  const completedMaterialsCount = document.getElementById('completedMaterialsCount');

  const storedMaterials = getDashboardMaterials();
  const total = storedMaterials.length;
  const totalProgress = storedMaterials.reduce((sum, m) => sum + Math.min(100, Math.max(0, Number(progressData[m.id] || 0))), 0);
  const completed = storedMaterials.filter(m => Number(progressData[m.id] || 0) >= 100).length;
  const overallPercent = total > 0 ? Math.round(totalProgress / total) : 0;

  renderLearningPathCards();
  updateQuizStats();

  if (dashboardProgressValue) {
    dashboardProgressValue.textContent = `${overallPercent}%`;
  }
  if (dashboardProgressFill) {
    dashboardProgressFill.style.width = `${overallPercent}%`;
  }
  if (totalMaterialsCount) {
    totalMaterialsCount.textContent = String(total);
  }
  if (completedMaterialsCount) {
    completedMaterialsCount.textContent = String(completed);
  }
}


// Check admin access when page loads
// Check admin access when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    checkAdminAccess();
    updateDashboardProgress();
    initShowAllMaterials();
  });
} else {
  checkAdminAccess();
  updateDashboardProgress();
  initShowAllMaterials();
}

// Refresh progress when the page becomes visible again
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') updateDashboardProgress();
});
