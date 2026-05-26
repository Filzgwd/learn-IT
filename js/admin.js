// Admin Panel JavaScript
class AdminPanel {
  constructor() {
    this.initElements();
    this.attachEventListeners();
    this.loadData();
    this.compactStoredMaterialImages();
    this.checkAdminAuth();
  }

  initElements() {
    // Tab buttons
    this.menuItems = document.querySelectorAll('.menu-item');
    this.tabContents = document.querySelectorAll('.tab-content');
    this.adminName = document.getElementById('adminName');

    // Modals
    this.materialModal = document.getElementById('materialModal');
    this.quizModal = document.getElementById('quizModal');
    this.materialForm = document.getElementById('materialForm');
    this.quizForm = document.getElementById('quizForm');

    // Buttons
    this.addMaterialBtn = document.getElementById('addMaterialBtn');
    this.addQuizBtn = document.getElementById('addQuizBtn');
    this.addQuestionBtn = document.getElementById('addQuestionBtn');
    this.questionList = document.getElementById('questionList');
    this.logoutBtn = document.getElementById('logoutButton');
    this.materialImageFile = document.getElementById('materialImageFile');
    this.materialImageInput = document.getElementById('materialImage');
    this.materialImagePreview = document.getElementById('materialImagePreview');
    this.addContentBlockBtn = document.getElementById('addContentBlockBtn');
    this.contentBlockList = document.getElementById('contentBlockList');

    // Search
    this.userSearch = document.getElementById('userSearch');

    // Page title elements
    this.pageTitle = document.getElementById('pageTitle');
    this.pageSubtitle = document.getElementById('pageSubtitle');
  }

  checkAdminAuth() {
    // Check if user is logged in and is admin
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
      window.location.href = '../pages/login.html';
      return;
    }

    if (this.adminName) {
      this.adminName.textContent = user.namaLengkap || 'Admin';
    }
  }

  attachEventListeners() {
    // Tab switching
    this.menuItems.forEach(item => {
      item.addEventListener('click', e => {
        e.preventDefault();
        this.switchTab(e.target.closest('.menu-item').dataset.tab);
      });
    });

    // Modal buttons
    this.addMaterialBtn.addEventListener('click', () => this.openMaterialModal());
    this.addQuizBtn.addEventListener('click', () => this.openQuizModal());
    this.addQuestionBtn.addEventListener('click', () => this.addQuestionEditor());

    // Form submissions
    this.materialForm.addEventListener('submit', e => this.handleMaterialSubmit(e));
    this.quizForm.addEventListener('submit', e => this.handleQuizSubmit(e));

    if (this.materialImageFile) {
      this.materialImageFile.addEventListener('change', () => this.previewMaterialImage());
    }
    if (this.addContentBlockBtn) {
      this.addContentBlockBtn.addEventListener('click', () => this.addContentBlock());
    }

    // Modal closes
    document.querySelectorAll('.modal-close').forEach(btn => {
      btn.addEventListener('click', e => {
        e.target.closest('.modal').classList.remove('show');
      });
    });

    document.querySelectorAll('[data-dismiss="modal"]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        e.target.closest('.modal').classList.remove('show');
      });
    });

    // Logout
    this.logoutBtn.addEventListener('click', e => {
      e.preventDefault();
      this.logout();
    });

    // User search
    this.userSearch.addEventListener('input', e => {
      this.filterUsers(e.target.value);
    });

    // Close modal when clicking outside
    window.addEventListener('click', e => {
      if (e.target.classList.contains('modal')) {
        e.target.classList.remove('show');
      }
    });
  }

  switchTab(tabName) {
    // Update menu items
    this.menuItems.forEach(item => {
      item.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Update tab contents
    this.tabContents.forEach(content => {
      content.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');

    // Update page title
    this.updatePageTitle(tabName);

    // Load specific data if needed
    if (tabName === 'materials') {
      this.loadMaterials();
    } else if (tabName === 'quizzes') {
      this.loadQuizzes();
    } else if (tabName === 'users') {
      this.loadUsers();
    }
  }

  updatePageTitle(tabName) {
    const titles = {
      dashboard: { title: 'Dashboard', subtitle: 'Kelola platform pembelajaran Anda' },
      materials: { title: 'Kelola Materi', subtitle: 'Tambah, edit, atau hapus materi pembelajaran' },
      quizzes: { title: 'Kelola Quiz', subtitle: 'Atur quiz dan soal-soal pembelajaran' },
      users: { title: 'Kelola Pengguna', subtitle: 'Lihat dan kelola data pengguna terdaftar' },
      settings: { title: 'Pengaturan', subtitle: 'Konfigurasi sistem dan preferensi' }
    };

    const titleData = titles[tabName];
    this.pageTitle.textContent = titleData.title;
    this.pageSubtitle.textContent = titleData.subtitle;
  }

  // Load data from localStorage
  loadData() {
    this.loadDashboard();
  }

  loadDashboard() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const materials = this.getMaterials();
    const quizzes = this.getQuizzes();

    // Update stats
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('totalMaterials').textContent = materials.length;
    document.getElementById('totalQuizzes').textContent = quizzes.length;

    // Calculate completion rate
    let totalQuizzes = 0;
    let completedQuizzes = 0;
    users.forEach(user => {
      if (user.quizScores) {
        Object.keys(user.quizScores).forEach(quizId => {
          totalQuizzes++;
          if (user.quizScores[quizId] > 0) {
            completedQuizzes++;
          }
        });
      }
    });

    const completionRate = totalQuizzes > 0 ? Math.round((completedQuizzes / totalQuizzes) * 100) : 0;
    document.getElementById('completionRate').textContent = completionRate + '%';

    // Recent materials
    this.updateRecentMaterials(materials.slice(-3).reverse());

    // Recent users
    this.updateRecentUsers(users.slice(-3).reverse());
  }

  getMaterials() {
    const materials = JSON.parse(localStorage.getItem('materials')) || [];
    return materials.filter(material => material.createdByAdmin || Number(material.id) > 1000);
  }

  getPathLabel(path) {
    const labels = {
      algoritma: 'Algoritma & Pemrograman',
      website: 'Pengembangan Website',
      uiux: 'Desain UI/UX',
      ai: 'Kecerdasan Buatan',
      mobile: 'Pemrograman Mobile'
    };

    return labels[path] || 'Belum dipilih';
  }

  getQuizzes() {
    return JSON.parse(localStorage.getItem('quizzes')) || [
      { id: 1, name: 'Quiz Pengembangan Website', path: 'website', questions: 10, duration: 15, questionItems: [] },
      { id: 2, name: 'Quiz Algoritma & Pemrograman', path: 'algoritma', questions: 10, duration: 20, questionItems: [] },
      { id: 3, name: 'Quiz Desain UI/UX', path: 'uiux', questions: 10, duration: 20, questionItems: [] },
      { id: 4, name: 'Quiz Kecerdasan Buatan', path: 'ai', questions: 15, duration: 30, questionItems: [] },
      { id: 5, name: 'Quiz Pemrograman Mobile', path: 'mobile', questions: 12, duration: 25, questionItems: [] }
    ];
  }

  escapeHTML(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  readImageFile(file) {
    return new Promise((resolve, reject) => {
      if (!file) {
        resolve('');
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        this.compressImageSource(reader.result).then(resolve).catch(reject);
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  compressImageSource(source) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 900;
        const maxHeight = 520;
        const scale = Math.min(maxWidth / img.width, maxHeight / img.height, 1);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };

      img.onerror = () => reject(new Error('Gambar tidak bisa dibaca.'));
      img.src = source;
    });
  }

  async compactStoredMaterialImages() {
    const materials = JSON.parse(localStorage.getItem('materials')) || [];
    const compactedMaterials = [];
    let changed = false;

    for (const material of materials) {
      if (typeof material.image === 'string' && material.image.startsWith('data:image') && material.image.length > 250000) {
        try {
          const compressedImage = await this.compressImageSource(material.image);
          compactedMaterials.push({ ...material, image: compressedImage });
          changed = true;
        } catch (error) {
          compactedMaterials.push(material);
        }
      } else {
        compactedMaterials.push(material);
      }
    }

    if (changed) {
      try {
        localStorage.setItem('materials', JSON.stringify(compactedMaterials));
        this.loadDashboard();
        this.loadMaterials();
      } catch (error) {
        console.warn('Gambar materi lama belum bisa dikompres karena storage masih penuh.', error);
      }
    }
  }

  setMaterialImagePreview(src) {
    if (!this.materialImagePreview) return;

    if (src) {
      this.materialImagePreview.src = src;
      this.materialImagePreview.classList.add('show');
      return;
    }

    this.materialImagePreview.src = '';
    this.materialImagePreview.classList.remove('show');
  }

  async previewMaterialImage() {
    const file = this.materialImageFile?.files?.[0];
    if (!file) {
      this.setMaterialImagePreview(this.materialImageInput?.value || '');
      return;
    }

    const imageData = await this.readImageFile(file);
    this.setMaterialImagePreview(imageData);
  }

  updateRecentMaterials(materials) {
    const container = document.getElementById('recentMaterials');
    if (materials.length === 0) {
      container.innerHTML = '<p class="empty-state">Tidak ada materi</p>';
      return;
    }

    container.innerHTML = materials.map(mat => `
      <div class="list-item">
        <div class="list-item-title">📚 ${mat.name || mat.name}</div>
        <div class="list-item-desc">${mat.topic || 'Tanpa topik'}</div>
      </div>
    `).join('');
  }

  updateRecentUsers(users) {
    const container = document.getElementById('recentUsers');
    if (users.length === 0) {
      container.innerHTML = '<p class="empty-state">Tidak ada pengguna</p>';
      return;
    }

    container.innerHTML = users.map(user => `
      <div class="list-item">
        <div class="list-item-title">👤 ${user.namaLengkap}</div>
        <div class="list-item-desc">${user.email}</div>
      </div>
    `).join('');
  }

  loadMaterials() {
    const materials = this.getMaterials();
    const tbody = document.getElementById('materialsTableBody');

    if (materials.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="empty-state">Tidak ada materi. Klik tombol tambah untuk memulai.</td></tr>';
      return;
    }

    tbody.innerHTML = materials.map(mat => `
      <tr>
        <td><strong>${this.escapeHTML(mat.name)}</strong></td>
        <td>${this.escapeHTML(this.getPathLabel(mat.path))}</td>
        <td>${this.escapeHTML(mat.topic)}</td>
        <td>${this.escapeHTML(mat.desc)}</td>
        <td><span class="status-badge status-active">Aktif</span></td>
        <td>
          <div class="action-buttons">
            <button class="action-btn edit" onclick="adminPanel.editMaterial(${mat.id})">Edit</button>
            <button class="action-btn delete" onclick="adminPanel.deleteMaterial(${mat.id})">Hapus</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  loadQuizzes() {
    const quizzes = this.getQuizzes();
    const tbody = document.getElementById('quizzesTableBody');

    if (quizzes.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="empty-state">Tidak ada quiz. Klik tombol tambah untuk memulai.</td></tr>';
      return;
    }

    tbody.innerHTML = quizzes.map(quiz => {
      const fallbackPath = quiz.path || this.getMaterials().find(m => m.id === quiz.materialId)?.path || 'website';
      const pathLabel = this.escapeHTML(this.getPathLabel(fallbackPath));
      const questionCount = quiz.questionItems && quiz.questionItems.length
        ? quiz.questionItems.length
        : quiz.questions;

      return `
      <tr>
        <td><strong>${this.escapeHTML(quiz.name)}</strong></td>
        <td>${pathLabel}</td>
        <td>${questionCount}</td>
        <td>${quiz.duration}</td>
        <td><span class="status-badge status-active">Aktif</span></td>
        <td>
          <div class="action-buttons">
            <button class="action-btn edit" onclick="adminPanel.editQuiz(${quiz.id})">Edit</button>
            <button class="action-btn delete" onclick="adminPanel.deleteQuiz(${quiz.id})">Hapus</button>
          </div>
        </td>
      </tr>
    `;
    }).join('');
  }

  loadUsers() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const tbody = document.getElementById('usersTableBody');

    if (users.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="empty-state">Tidak ada pengguna terdaftar.</td></tr>';
      return;
    }

    tbody.innerHTML = users.map(user => {
      const regDate = new Date(user.tglDaftar).toLocaleDateString('id-ID');
      const quizCount = user.quizScores ? Object.keys(user.quizScores).length : 0;

      return `
        <tr>
          <td><strong>${user.namaLengkap}</strong></td>
          <td>${user.email}</td>
          <td>${regDate}</td>
          <td>${quizCount}</td>
          <td><span class="status-badge status-active">Aktif</span></td>
          <td>
            <div class="action-buttons">
              <button class="action-btn edit" onclick="adminPanel.viewUserDetails('${user.email}')">Lihat</button>
              <button class="action-btn delete" onclick="adminPanel.deleteUser('${user.email}')">Hapus</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  filterUsers(searchTerm) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const filtered = users.filter(user =>
      user.namaLengkap.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const tbody = document.getElementById('usersTableBody');
    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="empty-state">Pengguna tidak ditemukan.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(user => {
      const regDate = new Date(user.tglDaftar).toLocaleDateString('id-ID');
      const quizCount = user.quizScores ? Object.keys(user.quizScores).length : 0;

      return `
        <tr>
          <td><strong>${user.namaLengkap}</strong></td>
          <td>${user.email}</td>
          <td>${regDate}</td>
          <td>${quizCount}</td>
          <td><span class="status-badge status-active">Aktif</span></td>
          <td>
            <div class="action-buttons">
              <button class="action-btn edit" onclick="adminPanel.viewUserDetails('${user.email}')">Lihat</button>
              <button class="action-btn delete" onclick="adminPanel.deleteUser('${user.email}')">Hapus</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  openMaterialModal(materialId = null) {
    const modal = this.materialModal;
    const form = this.materialForm;

    if (materialId) {
      document.getElementById('materialModalTitle').textContent = 'Edit Materi';
      // Load material data for editing
      const materials = this.getMaterials();
      const material = materials.find(m => m.id === materialId);
      if (material) {
        document.getElementById('materialName').value = material.name;
        document.getElementById('materialTopic').value = material.topic;
        document.getElementById('materialPath').value = material.path || 'website';
        document.getElementById('materialDesc').value = material.desc;
        document.getElementById('materialContent').value = material.content || '';
        // populate content builder blocks if present
        if (this.contentBlockList) {
          this.renderContentBlocksFromHTML(material.content || '');
        }
        document.getElementById('materialImage').value = material.image || '';
        document.getElementById('materialUrl').value = material.url || '';
        if (this.materialImageFile) this.materialImageFile.value = '';
        this.setMaterialImagePreview(material.image || '');
        form.dataset.editId = materialId;
      }
    } else {
      document.getElementById('materialModalTitle').textContent = 'Tambah Materi Baru';
      form.reset();
      document.getElementById('materialImage').value = '../assets/img/logo.png';
      document.getElementById('materialPath').value = 'website';
      this.setMaterialImagePreview('');
      delete form.dataset.editId;
      if (this.contentBlockList) {
        this.contentBlockList.innerHTML = '';
        this.addContentBlock();
      }
    }

    modal.classList.add('show');
  }

  openQuizModal(quizId = null) {
    const modal = this.quizModal;
    const form = this.quizForm;
    const quizPathSelect = document.getElementById('quizMaterial');
    const availablePaths = ['website', 'algoritma', 'uiux', 'ai', 'mobile'];

    quizPathSelect.innerHTML = '<option value="">-- Pilih Alur --</option>' +
      availablePaths.map(path => `
        <option value="${path}">${this.escapeHTML(this.getPathLabel(path))}</option>
      `).join('');

    if (quizId) {
      document.getElementById('quizModalTitle').textContent = 'Edit Quiz';
      const quizzes = this.getQuizzes();
      const quiz = quizzes.find(q => q.id === quizId);
      if (quiz) {
        document.getElementById('quizName').value = quiz.name;
        const fallbackPath = quiz.path || this.getMaterials().find(m => m.id === quiz.materialId)?.path || '';
        document.getElementById('quizMaterial').value = fallbackPath;
        document.getElementById('quizQuestions').value = quiz.questionItems?.length || quiz.questions || 0;
        document.getElementById('quizDuration').value = quiz.duration;
        this.renderQuestionEditors(quiz.questionItems || []);
        form.dataset.editId = quizId;
      }
    } else {
      document.getElementById('quizModalTitle').textContent = 'Tambah Quiz Baru';
      form.reset();
      document.getElementById('quizQuestions').value = 0;
      this.renderQuestionEditors([]);
      delete form.dataset.editId;
    }

    modal.classList.add('show');
  }

  createQuestionEditor(question = {}) {
    const index = this.questionList.children.length + 1;
    const wrapper = document.createElement('div');
    wrapper.className = 'question-editor';
    wrapper.innerHTML = `
      <div class="question-editor-top">
        <span class="question-editor-title">Soal ${index}</span>
        <button type="button" class="action-btn delete" data-remove-question>Hapus Soal</button>
      </div>
      <div class="form-group">
        <label>Pertanyaan</label>
        <textarea data-question-text rows="2" required>${this.escapeHTML(question.text)}</textarea>
      </div>
      <div class="answer-grid">
        <div>
          <label>Jawaban A</label>
          <input type="text" data-option-a value="${this.escapeHTML(question.options?.a)}" required />
        </div>
        <div>
          <label>Jawaban B</label>
          <input type="text" data-option-b value="${this.escapeHTML(question.options?.b)}" required />
        </div>
        <div>
          <label>Jawaban C</label>
          <input type="text" data-option-c value="${this.escapeHTML(question.options?.c)}" required />
        </div>
        <div>
          <label>Jawaban D</label>
          <input type="text" data-option-d value="${this.escapeHTML(question.options?.d)}" required />
        </div>
      </div>
      <div class="question-answer-select">
        <label>Jawaban Benar</label>
        <select data-correct-answer required>
          <option value="a" ${question.correct === 'a' ? 'selected' : ''}>A</option>
          <option value="b" ${question.correct === 'b' ? 'selected' : ''}>B</option>
          <option value="c" ${question.correct === 'c' ? 'selected' : ''}>C</option>
          <option value="d" ${question.correct === 'd' ? 'selected' : ''}>D</option>
        </select>
      </div>
    `;

    wrapper.querySelector('[data-remove-question]').addEventListener('click', () => {
      wrapper.remove();
      this.refreshQuestionNumbers();
    });

    return wrapper;
  }

  addQuestionEditor(question = {}) {
    this.questionList.appendChild(this.createQuestionEditor(question));
    this.refreshQuestionNumbers();
  }

  renderQuestionEditors(questions) {
    this.questionList.innerHTML = '';
    questions.forEach(question => this.addQuestionEditor(question));
    this.refreshQuestionNumbers();
  }

  refreshQuestionNumbers() {
    this.questionList.querySelectorAll('.question-editor').forEach((item, index) => {
      item.querySelector('.question-editor-title').textContent = `Soal ${index + 1}`;
    });

    document.getElementById('quizQuestions').value = this.questionList.children.length;
  }

  collectQuestionItems() {
    return Array.from(this.questionList.querySelectorAll('.question-editor')).map(item => ({
      text: item.querySelector('[data-question-text]').value.trim(),
      options: {
        a: item.querySelector('[data-option-a]').value.trim(),
        b: item.querySelector('[data-option-b]').value.trim(),
        c: item.querySelector('[data-option-c]').value.trim(),
        d: item.querySelector('[data-option-d]').value.trim()
      },
      correct: item.querySelector('[data-correct-answer]').value
    }));
  }

  // Content builder helpers
  createContentBlock(data = {}) {
    const wrapper = document.createElement('div');
    wrapper.className = 'content-block';
    wrapper.innerHTML = `
      <div class="content-block-controls">
        <button type="button" class="action-btn delete content-remove">Hapus Blok</button>
      </div>
      <div class="form-group">
        <label>Sub Judul (opsional)</label>
        <input type="text" data-block-title placeholder="Sub judul..." value="${this.escapeHTML(data.title || '')}" />
      </div>
      <div class="form-group">
        <label>Judul Contoh / Penjelasan (opsional)</label>
        <input type="text" data-block-subtitle placeholder="Contoh: Pengertian Website" value="${this.escapeHTML(data.subtitle || '')}" />
      </div>
      <div class="form-group">
        <label>Paragraf</label>
        <textarea data-block-text rows="3" placeholder="Tulis paragraf...">${this.escapeHTML(data.text || '')}</textarea>
      </div>
      <div class="form-group">
        <label>Gambar (opsional)</label>
        <input type="file" accept="image/*" class="contentImageFile" />
        <img class="contentImagePreview" style="max-width:160px;display:${data.image ? 'block' : 'none'};margin-top:8px;" src="${data.image || ''}" alt="preview" />
      </div>
    `;

    // remove handler
    wrapper.querySelector('.content-remove').addEventListener('click', () => {
      wrapper.remove();
    });

    // file input handler
    const fileInput = wrapper.querySelector('.contentImageFile');
    const preview = wrapper.querySelector('.contentImagePreview');
    fileInput.addEventListener('change', async () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      try {
        const dataUrl = await this.readImageFile(f);
        preview.src = dataUrl;
        preview.style.display = 'block';
      } catch (e) {
        alert('Gagal memproses gambar.');
      }
    });

    return wrapper;
  }

  addContentBlock(data = {}) {
    if (!this.contentBlockList) return;
    const block = this.createContentBlock(data);
    this.contentBlockList.appendChild(block);
  }

  renderContentBlocksFromHTML(html) {
    if (!this.contentBlockList) return;
    this.contentBlockList.innerHTML = '';
    if (!html) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = html;

    const addBlockFromSection = (sectionNode) => {
      const titleNode = sectionNode.querySelector('.section-header h3');
      const subtitleNode = sectionNode.querySelector('.section-header h4');
      const title = titleNode ? titleNode.textContent.trim() : '';
      const subtitle = subtitleNode ? subtitleNode.textContent.trim() : '';
      const items = [];
      sectionNode.querySelectorAll('.section-body > *').forEach(child => {
        if (child.tagName === 'P') items.push({ text: child.textContent.trim() });
        else if (child.tagName === 'DIV' && child.querySelector('img')) items.push({ image: child.querySelector('img').getAttribute('src') || '' });
      });
      if (title || subtitle) {
        const block = this.createContentBlock({ title, subtitle });
        this.contentBlockList.appendChild(block);
      }
      items.forEach(item => {
        const block = this.createContentBlock(item);
        this.contentBlockList.appendChild(block);
      });
    };

    const sectionNodes = tmp.querySelectorAll('.content-section');
    if (sectionNodes.length) {
      sectionNodes.forEach(sectionNode => addBlockFromSection(sectionNode));
    } else {
      let currentTitle = '';
      let currentSubtitle = '';
      let pendingItems = [];
      const flushPending = () => {
        if (currentTitle || currentSubtitle || pendingItems.length) {
          if (currentTitle || currentSubtitle) {
            this.addContentBlock({ title: currentTitle, subtitle: currentSubtitle });
          }
          pendingItems.forEach(item => this.addContentBlock(item));
          currentTitle = '';
          currentSubtitle = '';
          pendingItems = [];
        }
      };
      Array.from(tmp.children).forEach(node => {
        if (node.tagName === 'H3') {
          flushPending();
          currentTitle = node.textContent.trim();
        } else if (node.tagName === 'H4') {
          currentSubtitle = node.textContent.trim();
        } else if (node.tagName === 'P') {
          pendingItems.push({ text: node.textContent.trim() });
        } else if (node.tagName === 'DIV' && node.querySelector('img')) {
          pendingItems.push({ image: node.querySelector('img').getAttribute('src') || '' });
        } else {
          pendingItems.push({ text: node.textContent.trim() });
        }
      });
      flushPending();
    }
  }

  collectContentBlocks() {
    const blocks = [];
    if (!this.contentBlockList) return '';
    Array.from(this.contentBlockList.children).forEach(node => {
      const titleEl = node.querySelector('[data-block-title]');
      const subtitleEl = node.querySelector('[data-block-subtitle]');
      const textEl = node.querySelector('[data-block-text]');
      const imgEl = node.querySelector('.contentImagePreview');
      const title = titleEl ? titleEl.value.trim() : '';
      const subtitle = subtitleEl ? subtitleEl.value.trim() : '';
      const text = textEl ? textEl.value.trim() : '';
      const img = imgEl && imgEl.src ? imgEl.src : '';
      const section = { title, subtitle, items: [] };

      if (title) {
        if (text) section.items.push({ type: 'text', text });
        if (img) section.items.push({ type: 'image', src: img });
        blocks.push(section);
      } else {
        if (text) section.items.push({ type: 'text', text });
        if (img) section.items.push({ type: 'image', src: img });
        if (section.items.length) {
          blocks.push(section);
        }
      }
    });

    const html = blocks.map(section => {
      const header = section.title || section.subtitle ? `<div class="section-header">${section.title ? `<h3 class="sub-title">${this.escapeHTML(section.title)}</h3>` : ''}${section.subtitle ? `<h4 class="section-subtitle">${this.escapeHTML(section.subtitle)}</h4>` : ''}</div>` : '';
      const body = section.items.map(item => {
        if (item.type === 'image') return `<div class="content-image"><img src="${item.src}" alt=""/></div>`;
        return `<p>${this.escapeHTML(item.text)}</p>`;
      }).join('\n');
      return `<section class="content-section">${header}<div class="section-body">${body}</div></section>`;
    }).join('\n');
    return html;
  }

  async handleMaterialSubmit(e) {
    e.preventDefault();

    let imageValue = document.getElementById('materialImage').value.trim() || '../assets/img/logo.png';

    try {
      const selectedImageFile = this.materialImageFile?.files?.[0];
      const imageFromFile = selectedImageFile ? await this.readImageFile(selectedImageFile) : '';
      imageValue = imageFromFile || imageValue;
    } catch (error) {
      alert('Gambar gagal diproses. Coba pilih gambar lain atau gunakan URL/path gambar.');
      return;
    }

    const formData = {
      id: parseInt(this.materialForm.dataset.editId) || Date.now(),
      name: document.getElementById('materialName').value,
      topic: document.getElementById('materialTopic').value,
      path: document.getElementById('materialPath').value,
      desc: document.getElementById('materialDesc').value,
      // collect content blocks (HTML) if content builder used, otherwise fallback to textarea
      content: (this.collectContentBlocks && this.contentBlockList && this.contentBlockList.children.length > 0)
        ? this.collectContentBlocks()
        : document.getElementById('materialContent').value.trim(),
      image: imageValue,
      url: document.getElementById('materialUrl').value.trim(),
      createdByAdmin: true
    };

    if (!formData.url) {
      formData.url = `material-detail.html?id=${encodeURIComponent(formData.id)}`;
    }

    let materials = this.getMaterials();

    if (this.materialForm.dataset.editId) {
      // Edit existing
      materials = materials.map(m => m.id === formData.id ? formData : m);
    } else {
      // Add new
      materials.push(formData);
    }

    try {
      localStorage.setItem('materials', JSON.stringify(materials));
    } catch (error) {
      alert('Materi gagal disimpan karena penyimpanan browser penuh. Coba gunakan gambar yang lebih kecil atau hapus/edit materi lama yang gambarnya besar.');
      return;
    }

    this.materialModal.classList.remove('show');
    this.loadMaterials();
    this.loadDashboard();
  }

  handleQuizSubmit(e) {
    e.preventDefault();

    const questionItems = this.collectQuestionItems();
    const quizzes = this.getQuizzes();
    const editId = parseInt(this.quizForm.dataset.editId);
    const existingQuiz = quizzes.find(q => q.id === editId);

    if (!editId && questionItems.length === 0) {
      alert('Tambahkan minimal 1 soal untuk quiz baru.');
      return;
    }

    const selectedPath = document.getElementById('quizMaterial').value;
    const formData = {
      id: editId || Date.now(),
      name: document.getElementById('quizName').value,
      path: selectedPath,
      questions: questionItems.length || existingQuiz?.questions || 0,
      duration: parseInt(document.getElementById('quizDuration').value),
      questionItems
    };

    let updatedQuizzes = quizzes;

    if (this.quizForm.dataset.editId) {
      // Edit existing
      updatedQuizzes = updatedQuizzes.map(q => q.id === formData.id ? formData : q);
    } else {
      // Add new
      updatedQuizzes.push(formData);
    }

    localStorage.setItem('quizzes', JSON.stringify(updatedQuizzes));
    this.quizModal.classList.remove('show');
    this.loadQuizzes();
    this.loadDashboard();
  }

  editMaterial(materialId) {
    this.openMaterialModal(materialId);
  }

  deleteMaterial(materialId) {
    if (confirm('Yakin ingin menghapus materi ini?')) {
      let materials = this.getMaterials();
      materials = materials.filter(m => m.id !== materialId);
      localStorage.setItem('materials', JSON.stringify(materials));

      let quizzes = this.getQuizzes();
      quizzes = quizzes.filter(q => q.materialId !== materialId);
      localStorage.setItem('quizzes', JSON.stringify(quizzes));

      this.loadMaterials();
      this.loadQuizzes();
      this.loadDashboard();
    }
  }

  editQuiz(quizId) {
    this.openQuizModal(quizId);
  }

  deleteQuiz(quizId) {
    if (confirm('Yakin ingin menghapus quiz ini?')) {
      let quizzes = this.getQuizzes();
      quizzes = quizzes.filter(q => q.id !== quizId);
      localStorage.setItem('quizzes', JSON.stringify(quizzes));
      this.loadQuizzes();
      this.loadDashboard();
    }
  }

  viewUserDetails(email) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email);

    if (user) {
      const details = `
Nama: ${user.namaLengkap}
Email: ${user.email}
Tanggal Daftar: ${new Date(user.tglDaftar).toLocaleDateString('id-ID')}
Quiz Selesai: ${user.quizScores ? Object.keys(user.quizScores).length : 0}

Nilai Quiz:
${user.quizScores ? Object.entries(user.quizScores).map(([quiz, score]) => `- Quiz ${quiz}: ${score}%`).join('\n') : 'Belum ada nilai'}
`;
      alert(details);
    }
  }

  deleteUser(email) {
    if (confirm(`Yakin ingin menghapus pengguna ${email}?`)) {
      let users = JSON.parse(localStorage.getItem('users')) || [];
      users = users.filter(u => u.email !== email);
      localStorage.setItem('users', JSON.stringify(users));
      this.loadUsers();
      this.loadDashboard();
    }
  }

  logout() {
    localStorage.removeItem('currentUser');
    window.location.href = '../pages/login.html';
  }
}

// Initialize admin panel when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.adminPanel = new AdminPanel();
});
