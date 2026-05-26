import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChartNoAxesCombined,
  CheckCircle2,
  ClipboardList,
  Edit3,
  Eye,
  FileText,
  Home,
  LogOut,
  Map,
  MessageCircle,
  PenLine,
  Plus,
  Search,
  Send,
  Settings,
  Target,
  Trash2,
  Trophy,
  Users
} from 'lucide-react';
import { fields, images, learningPaths } from './data/content.js';
import {
  createDiscussion,
  createMaterial,
  createQuiz,
  deleteMaterial as apiDeleteMaterial,
  deleteQuiz as apiDeleteQuiz,
  deleteUser as apiDeleteUser,
  fetchDiscussions,
  fetchMaterial,
  fetchMaterials,
  fetchMyProgress,
  fetchMyScores,
  fetchQuiz,
  fetchQuizzes,
  fetchUsers,
  forgotPassword,
  login,
  register,
  replyDiscussion,
  resetPassword,
  saveProgress,
  submitScore,
  updateMaterial,
  updateQuiz
} from './api.js';
import { getCurrentUser, getToken, logout, setSession } from './storage.js';

const routeMap = {
  '/': 'landing',
  '/login': 'login',
  '/register': 'register',
  '/forgot-password': 'forgotPassword',
  '/reset-password': 'resetPassword',
  '/dashboard': 'dashboard',
  '/admin': 'admin',
  '/alur-pembelajaran': 'alur',
  '/materi': 'alur',
  '/detail-materi': 'detailMateri',
  '/material-detail': 'materialDetail',
  '/quiz': 'quiz',
  '/nilai': 'nilai',
  '/forum': 'forum'
};

function useRoute() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (to) => {
    window.history.pushState({}, '', to);
    setPath(new URL(to, window.location.origin).pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return [path, navigate];
}

function Link({ to, children, className, onClick }) {
  return (
    <a
      href={to}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        onClick?.(to);
      }}
    >
      {children}
    </a>
  );
}

function Logo() {
  return (
    <div className="brand">
      <img src={images.logo} alt="Logo LearnIT" className="logo-img" />
      <h2 className="logo-text">
        Learn<span>IT</span>
      </h2>
    </div>
  );
}

function Sidebar({ active, navigate }) {
  const items = [
    ['/dashboard', Home, 'Dashboard', 'dashboard'],
    ['/alur-pembelajaran', Map, 'Alur Pembelajaran', 'alur'],
    ['/nilai', ChartNoAxesCombined, 'Nilai', 'nilai'],
    ['/forum', MessageCircle, 'Forum Diskusi', 'forum']
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-box">
          <img src={images.logo} alt="Logo LearnIT" className="logo-img" />
        </div>
        <h2 className="logo-text">
          Learn<span>IT</span>
        </h2>
      </div>
      <nav className="sidebar-menu">
        {items.map(([to, Icon, label, key]) => (
          <Link key={to} to={to} onClick={navigate} className={`menu-item ${active === key ? 'active' : ''}`}>
            <Icon size={18} />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
      <div className="logout-area">
        <a
          href="/"
          className="logout-btn"
          onClick={(event) => {
            event.preventDefault();
            logout();
            navigate('/');
          }}
        >
          <LogOut size={18} />
          <span>Log Out</span>
        </a>
      </div>
    </aside>
  );
}

function Landing({ navigate }) {
  return (
    <div className="landing-page">
      <header className="header">
        <div className="navbar container">
          <Logo />
          <nav className="nav-links">
            <a href="#beranda" className="active-link">Beranda</a>
            <a href="#materi">Materi</a>
            <a href="#fitur">Fitur</a>
            <a href="#about">About Us</a>
          </nav>
          <div className="nav-buttons">
            <Link to="/login" onClick={navigate} className="login-btn">Login</Link>
            <Link to="/register" onClick={navigate} className="register-btn">Registrasi</Link>
          </div>
        </div>
      </header>

      <main className="container">
        <section id="beranda" className="hero-section">
          <div className="hero-left">
            <span className="hero-badge">Platform Belajar Informatika</span>
            <h1>Belajar Informatika Lebih Modern, Terarah, dan Interaktif</h1>
            <p>Dapatkan materi berkualitas, latihan interaktif, dan komunitas aktif untuk meningkatkan skill IT-mu kapan saja.</p>
            <Link to="/register" onClick={navigate} className="hero-btn">Mulai Sekarang</Link>
            <div className="hero-stats">
              <div className="stat-card"><h3>6+</h3><p>Materi</p></div>
              <div className="stat-card"><h3>10</h3><p>Quiz</p></div>
              <div className="stat-card"><h3>10 Menit</h3><p>Timer Quiz</p></div>
            </div>
          </div>
          <div className="hero-right">
            <img src={images.e} alt="Hero" className="hero-image" />
          </div>
        </section>

        <section className="visi-misi">
          <div className="visi-card">
            <div className="section-icon"><Eye size={24} /></div>
            <h3>Visi</h3>
            <p>Menjadi platform pembelajaran IT yang inovatif, mudah diakses, dan mampu meningkatkan skill digital generasi muda.</p>
          </div>
          <div className="misi-card">
            <div className="section-icon"><Target size={24} /></div>
            <h3>Misi</h3>
            <ul>
              <li>Menyediakan materi pembelajaran IT yang terstruktur dan adaptif.</li>
              <li>Membantu pengguna belajar secara fleksibel kapan saja dan dimana saja.</li>
              <li>Mengembangkan komunitas belajar yang aktif dan kolaboratif.</li>
              <li>Mendukung pengembangan skill digital modern bagi generasi masa depan.</li>
            </ul>
          </div>
        </section>

        <section id="fitur" className="why-section">
          <h2>Fitur - Fitur LearnIT?</h2>
          <p className="why-subtitle">Hadir dengan fitur pembelajaran interaktif, materi terstruktur, dan progress belajar yang mudah digunakan.</p>
          <div className="why-grid">
            {[
              [Map, 'Alur Pembelajaran Terstruktur'],
              [BookOpen, 'Materi lengkap mudah dipahami'],
              [Home, 'Tampilan modern mudah digunakan'],
              [PenLine, 'Quiz dan latihan interaktif'],
              [Users, 'Forum Diskusi aktif']
            ].map(([Icon, text]) => (
              <div className="why-card" key={text}>
                <div className="why-icon"><Icon size={30} /></div>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="materi" className="bidang-section">
          <h2>Bidang Pembelajaran</h2>
          <div className="bidang-grid">
            {fields.map(([title, image]) => (
              <div className="bidang-card" key={title}>
                <img src={image} alt={title} />
                <p>{title}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="forum" className="quote-section">
          <div className="quote-left">
            <h2>Belajar teknologi hari ini untuk menciptakan masa depan yang lebih baik.</h2>
          </div>
          <div className="quote-right"><img src={images.laptop} alt="Laptop" /></div>
        </section>
      </main>

      <footer id="about" className="footer">
        <div className="footer-grid container">
          <div><Logo /><p>Platform belajar IT online dengan materi terstruktur, latihan interaktif, dan komunitas aktif.</p></div>
          <div><h3>Menu</h3><a href="#beranda">Beranda</a><a href="#materi">Materi</a><a href="#fitur">Fitur</a><a href="#forum">Forum</a></div>
          <div><h3>Bantuan</h3><a href="#about">FAQ</a><a href="#about">Panduan</a><a href="#about">Kebijakan privasi</a></div>
          <div><h3>Kontak</h3><p>LearnIT@gmail.com</p><p>+1 (804) 966-1796</p><p>Tangerang Selatan</p></div>
        </div>
        <div className="footer-bottom">© 2026 LearnIT. All rights reserved.</div>
      </footer>
    </div>
  );
}

function AuthPage({ mode, navigate }) {
  const [form, setForm] = useState({ namaLengkap: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showRegisterSuccess, setShowRegisterSuccess] = useState(false);
  const isLogin = mode === 'login';

  useEffect(() => {
    setShowRegisterSuccess(false);
  }, [mode]);

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      if (isLogin) {
        const { token, user } = await login(form.email.trim(), form.password.trim());
        setSession(token, user);
        setMessage('Login berhasil.');
        setTimeout(() => navigate(user.role === 'admin' ? '/admin' : '/dashboard'), 500);
        return;
      }

      await register(form.namaLengkap.trim(), form.email.trim(), form.password.trim());
      setShowRegisterSuccess(true);
    } catch (error) {
      setMessage(error.message || 'Terjadi kesalahan. Pastikan server API berjalan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <aside className="auth-side">
        <div className="brand-box">
          <h1>{isLogin ? 'LOGIN' : 'REGISTRASI'}</h1>
          <p>{isLogin ? 'Masuk ke akunmu untuk melanjutkan belajar informatika.' : 'Buat akun baru untuk mulai mengakses materi, quiz, dan nilai belajar.'}</p>
          <Link to="/" onClick={navigate} className="side-link">Kembali ke Beranda</Link>
        </div>
      </aside>
      <main className="auth-main">
        <div className="auth-card">
          <h2>{isLogin ? 'Login' : 'BUAT AKUN BARU'}</h2>
          <p>{isLogin ? 'Silakan login menggunakan akun yang sudah didaftarkan.' : 'Isi data di bawah ini untuk membuat akun baru.'}</p>
          <form onSubmit={submit}>
            {!isLogin && (
              <input value={form.namaLengkap} onChange={(e) => setForm({ ...form, namaLengkap: e.target.value })} placeholder="Masukkan nama lengkap" required />
            )}
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Masukkan Email" required />
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Masukkan Password" required />
            {isLogin && (
              <div className="forgot-password">
                <Link to="/forgot-password" onClick={navigate}>Lupa Password?</Link>
              </div>
            )}
            <button type="submit" className="auth-btn" disabled={loading}>{loading ? 'Memproses...' : (isLogin ? 'Login' : 'Daftar Sekarang')}</button>
            {message && <p className={`form-message ${message.includes('berhasil') ? 'success' : 'error'}`}>{message}</p>}
            <Link to={isLogin ? '/register' : '/login'} onClick={navigate} className={isLogin ? 'register-redirect-btn' : 'text-link'}>
              {isLogin ? 'Daftar Akun Baru' : 'Sudah punya akun? Login'}
            </Link>
          </form>
        </div>
      </main>
      {showRegisterSuccess && (
        <div className="success-popup show" role="dialog" aria-modal="true" aria-labelledby="registerSuccessTitle">
          <div className="popup-card">
            <div className="check-icon">✓</div>
            <h2 id="registerSuccessTitle">Berhasil</h2>
            <p>Data anda telah berhasil disimpan</p>
            <button
              type="button"
              onClick={() => {
                setShowRegisterSuccess(false);
                navigate('/login');
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ForgotPasswordPage({ navigate }) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [foundEmail, setFoundEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const normalizedEmail = email.trim();
    setLoading(true);
    setMessage('');

    try {
      await forgotPassword(normalizedEmail);
      setFoundEmail(normalizedEmail);
      setMessage('Email ditemukan. Silakan atur password baru.');
    } catch (error) {
      setFoundEmail('');
      setMessage(error.message || 'Email belum terdaftar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <aside className="auth-side">
        <div className="brand-box">
          <h1>LearnIT</h1>
          <h2>Lupa Password?</h2>
          <p>Masukkan email akun Anda untuk melanjutkan proses reset password.</p>
          <Link to="/login" onClick={navigate} className="side-link">Kembali ke Login</Link>
        </div>
      </aside>
      <main className="auth-main">
        <div className="auth-card">
          <h2>Reset Password</h2>
          <p>Gunakan email yang sudah terdaftar di LearnIT.</p>
          <form onSubmit={submit}>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Masukkan Email" required />
            <button type="submit" className="auth-btn" disabled={loading}>{loading ? 'Memeriksa...' : 'Cek Email'}</button>
            {message && <p className={`form-message ${foundEmail ? 'success' : 'error'}`}>{message}</p>}
            {foundEmail && (
              <Link
                to={`/reset-password?email=${encodeURIComponent(foundEmail)}`}
                onClick={navigate}
                className="register-redirect-btn"
              >
                Atur Password Baru
              </Link>
            )}
          </form>
        </div>
      </main>
    </div>
  );
}

function ResetPasswordPage({ navigate }) {
  const params = new URLSearchParams(window.location.search);
  const email = params.get('email') || '';
  const [form, setForm] = useState({ password: '', confirmPassword: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();

    if (!email) {
      setMessage('Email reset tidak ditemukan. Silakan mulai dari halaman lupa password.');
      return;
    }

    if (form.password.trim().length < 4) {
      setMessage('Password minimal 4 karakter.');
      return;
    }

    if (form.password.trim() !== form.confirmPassword.trim()) {
      setMessage('Konfirmasi password tidak sama.');
      return;
    }

    setLoading(true);
    try {
      await resetPassword(email, form.password.trim());
      setMessage('Password berhasil diubah. Silakan login.');
      setTimeout(() => navigate('/login'), 700);
    } catch (error) {
      setMessage(error.message || 'Gagal mengubah password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <aside className="auth-side">
        <div className="brand-box">
          <h1>LearnIT</h1>
          <h2>Atur Ulang Password</h2>
          <p>Masukkan password baru dan konfirmasi ulang.</p>
          <Link to="/login" onClick={navigate} className="side-link">Kembali ke Login</Link>
        </div>
      </aside>
      <main className="auth-main">
        <div className="auth-card">
          <h2>Buat Password Baru</h2>
          <p>{email ? `Untuk akun ${email}` : 'Mulai dari halaman lupa password terlebih dahulu.'}</p>
          <form onSubmit={submit}>
            <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Password Baru" required />
            <input type="password" value={form.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} placeholder="Konfirmasi Password" required />
            <button type="submit" className="auth-btn" disabled={loading}>{loading ? 'Menyimpan...' : 'Simpan Password'}</button>
            {message && <p className={`form-message ${message.includes('berhasil') ? 'success' : 'error'}`}>{message}</p>}
          </form>
        </div>
      </main>
    </div>
  );
}

function DashboardLayout({ active, pageClass: extraClass, navigate, children, title, subtitle, action }) {
  const basePageClass = active === 'alur'
    ? 'react-alur-page'
    : `react-dashboard-page react-${active}-page`;
  const pageClass = [basePageClass, extraClass].filter(Boolean).join(' ');
  const showTopbar = Boolean(title || subtitle || action);

  return (
    <div className={`dashboard-container ${pageClass}`}>
      <Sidebar active={active} navigate={navigate} />
      <main className="main-content">
        {showTopbar && (
          <div className="topbar">
            <div>
              <h1>{title}</h1>
              {subtitle && <p>{subtitle}</p>}
            </div>
            {action}
          </div>
        )}
        {children}
      </main>
    </div>
  );
}

function Dashboard({ navigate }) {
  const user = getCurrentUser();
  const [showAllMaterials, setShowAllMaterials] = useState(false);
  const [dbMaterials, setDbMaterials] = useState([]);
  const [progress, setProgress] = useState({});
  const [myScores, setMyScores] = useState([]);
  const dashboardLearningPaths = learningPaths.filter((path) => path.id !== 'backend');

  useEffect(() => {
    if (!getToken()) return;
    Promise.all([fetchMaterials(), fetchMyProgress(), fetchMyScores()])
      .then(([materials, progressMap, scores]) => {
        setDbMaterials(materials);
        setProgress(progressMap);
        setMyScores(scores);
      })
      .catch(() => {});
  }, []);

  const materials = dbMaterials.length ? dbMaterials : [];
  const total = materials.length || dashboardLearningPaths.length;
  const completed = materials.filter((item) => Number(progress[item.id] || 0) >= 100).length;
  const percent = materials.length
    ? Math.round(materials.reduce((sum, item) => sum + Number(progress[item.id] || 0), 0) / materials.length)
    : 0;
  const getPathProgress = (pathId) => {
    const pathMaterials = materials.filter((item) => String(item.path || 'website') === String(pathId));
    if (pathMaterials.length) {
      return Math.round(pathMaterials.reduce((sum, item) => sum + Number(progress[item.id] || 0), 0) / pathMaterials.length);
    }
    return Number(progress[pathId] || 0);
  };
  const totalPoints = myScores.reduce((sum, row) => sum + Number(row.score || 0), 0);
  const quizzesDone = myScores.length;

  return (
    <DashboardLayout active="dashboard" navigate={navigate} title="Dashboard" subtitle="Selamat datang di platform belajar IT terbaik">
      <section className="hero-card">
        <div className="hero-left">
          <h2>Halo, <span>{user?.namaLengkap || 'Pengguna'}</span></h2>
          <p>Terus semangat belajar dan tingkatkan skill IT-mu setiap hari!</p>
          <div className="progress-box">
            <div className="progress-info"><span>Progres belajar kamu</span><span>{percent}%</span></div>
            <div className="progress-bar"><div className="progress-fill" style={{ width: `${percent}%` }} /></div>
          </div>
        </div>
        <div className="hero-image"><img src={images.laptop} alt="Laptop LearnIT" className="logo-img" /></div>
      </section>
      <section className="stats-grid">
        <Stat icon={<BookOpen />} color="purple" title="Total Materi" value={total} text="Materi tersedia" />
        <Stat icon={<CheckCircle2 />} color="green" title="Materi Selesai" value={completed} text="Materi terselesaikan" />
        <Stat icon={<PenLine />} color="orange" title="Quiz Dikerjakan" value={quizzesDone} text="Quiz selesai" />
        <Stat icon={<Trophy />} color="yellow" title="Total Poin Kamu" value={Math.round(totalPoints)} text="Poin belajar" />
      </section>
      <div className="section-title">
        <h2>Materi</h2>
        <button type="button" onClick={() => setShowAllMaterials((value) => !value)}>
          {showAllMaterials ? 'Tampilkan Sedikit' : 'Lihat Semua'}
        </button>
      </div>
      <section className="materi-grid">
        {(showAllMaterials ? dashboardLearningPaths : dashboardLearningPaths.slice(0, 4)).map((path) => (
          <div className="materi-card" key={path.id}>
            <img src={path.image} alt={path.title} className="logo-img" />
            <h3>{path.title}</h3>
            <p>{path.desc}</p>
            <div className="materi-footer">
              <span className="materi-percent">{getPathProgress(path.id)}%</span>
              <button type="button" onClick={() => navigate('/alur-pembelajaran')}>Lanjutkan</button>
            </div>
          </div>
        ))}
      </section>
    </DashboardLayout>
  );
}

function Stat({ icon, color, title, value, text }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div><h3>{title}</h3><h2>{value}</h2><p>{text}</p></div>
    </div>
  );
}

function LearningFlow({ navigate }) {
  const [query, setQuery] = useState('');
  const filtered = learningPaths
    .filter((item) => item.id !== 'backend')
    .filter((item) => {
      const search = query.toLowerCase();
      return item.title.toLowerCase().includes(search) || item.desc.toLowerCase().includes(search);
    });

  return (
    <DashboardLayout
      active="alur"
      navigate={navigate}
      title="Alur Pembelajaran"
      subtitle="Pilih materi yang ingin dipelajari, lalu kerjakan quiz di akhir materi."
      action={(
        <div className="search-box">
          <Search size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari dokumen, kategori...." />
        </div>
      )}
    >
      <div className="materi-grid" id="learningPathList">
        {filtered.map((item, index) => (
          <a
            className="materi-card learning-path-card"
            href={`/detail-materi?alur=${encodeURIComponent(item.id)}`}
            onClick={(event) => {
              event.preventDefault();
              navigate(`/detail-materi?alur=${encodeURIComponent(item.id)}`);
            }}
            key={item.id}
          >
            <img src={item.image} alt={item.title} className="materi-image" />
            <div className="path-card-body">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </a>
        ))}
        {!filtered.length && <div className="materi-empty">Tidak ada alur pembelajaran yang cocok.</div>}
      </div>
    </DashboardLayout>
  );
}

const pathLabels = {
  algoritma: 'Algoritma & Pemrograman',
  website: 'Pengembangan Website',
  uiux: 'Desain UI/UX',
  ai: 'Kecerdasan Buatan',
  mobile: 'Pemrograman Mobile'
};

function MaterialList({ navigate }) {
  const params = new URLSearchParams(window.location.search);
  const selectedPath = params.get('alur') || 'website';
  const selectedInfo = learningPaths.find((item) => item.id === selectedPath) || learningPaths.find((item) => item.id === 'website');
  const [query, setQuery] = useState('');
  const [allMaterials, setAllMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMaterials()
      .then(setAllMaterials)
      .catch(() => setAllMaterials([]))
      .finally(() => setLoading(false));
  }, []);

  const materials = allMaterials
    .filter((material) => (material.path || 'website') === selectedPath)
    .filter((material) => {
      const search = query.toLowerCase();
      return String(material.name || '').toLowerCase().includes(search) || String(material.desc || '').toLowerCase().includes(search);
    });

  return (
    <DashboardLayout active="alur" pageClass="detail-materi-page" navigate={navigate}>
      <header className="materi-header">
        <div>
          <h1>Materi</h1>
          <p>{selectedInfo?.desc || 'Mempelajari cara membuat website modern dan interaktif'}</p>
        </div>
        <div className="materi-search">
          <Search size={12} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari dokumen, kategori..." />
        </div>
      </header>
      <section className="materi-list" id="detailMateriList">
        {loading && <div className="materi-empty">Memuat materi dari database...</div>}
        {!loading && materials.map((item) => (
          <article className="materi-item" key={item.id}>
            <img src={item.image || images.e} alt={item.name || 'Materi'} />
            <h3>{item.name || 'Materi Baru'}</h3>
            <p>{item.desc || 'Belum ada deskripsi.'}</p>
            <a
              href={`/material-detail?id=${encodeURIComponent(item.id)}`}
              className="learn-btn"
              onClick={(event) => {
                event.preventDefault();
                navigate(`/material-detail?id=${encodeURIComponent(item.id)}`);
              }}
            >
              Pelajari Materi
            </a>
          </article>
        ))}
        {!loading && !materials.length && <div className="materi-empty">Belum ada materi di alur ini. Tambahkan melalui halaman admin.</div>}
      </section>
    </DashboardLayout>
  );
}

function MaterialDetail({ navigate }) {
  const params = new URLSearchParams(window.location.search);
  const materialId = Number(params.get('id'));
  const [material, setMaterial] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quizzes, setQuizzes] = useState([]);
  const currentUser = getCurrentUser();
  const [progressData, setProgressData] = useState({});
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    if (!materialId) {
      setLoading(false);
      return;
    }
    const tasks = [fetchMaterial(materialId), fetchMaterials(), fetchQuizzes()];
    if (getToken()) tasks.push(fetchMyProgress());

    Promise.all(tasks)
      .then((results) => {
        setMaterial(results[0]);
        setMaterials(results[1]);
        setQuizzes(results[2]);
        if (results[3]) setProgressData(results[3]);
      })
      .catch(() => {
        setMaterial(null);
        setMaterials([]);
      })
      .finally(() => setLoading(false));
  }, [materialId]);

  const materialPath = material?.path || 'website';
  const pathMaterials = material
    ? materials.filter((item) => (item.path || 'website') === materialPath)
    : [];
  const currentProgress = material
    ? Number(progressData[material.id] ?? progressData[materialPath] ?? 0)
    : 0;
  const isLastMaterial = pathMaterials.length > 0 && Number(pathMaterials[pathMaterials.length - 1].id) === Number(material?.id);
  const pathCompleted = pathMaterials.length > 0
    ? pathMaterials.every((item) => Number(progressData[item.id] || 0) >= 100)
    : Number(progressData[materialPath] || 0) >= 100;
  const quiz = quizzes.find((item) => (item.path || 'website') === materialPath && Array.isArray(item.questionItems) && item.questionItems.length > 0);

  useEffect(() => {
    if (!quiz || !getToken()) return;
    fetchMyScores()
      .then((scores) => setQuizFinished(scores.some((row) => Number(row.quiz_id) === Number(quiz.id))))
      .catch(() => {});
  }, [quiz?.id]);

  const showQuizButton = Boolean(material && quiz && currentProgress >= 100 && isLastMaterial && !quizFinished);

  useEffect(() => {
    if (!material || currentProgress >= 100) return undefined;

    const onScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight;
      const pageHeight = document.documentElement.scrollHeight;
      if (scrollPosition >= pageHeight - 120) {
        setProgressData((prev) => {
          const updated = { ...prev, [material.id]: 100 };
          if (getToken()) saveProgress(material.id, 100).catch(() => {});
          return updated;
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [material, currentProgress]);

  if (loading) {
    return (
      <DashboardLayout active="alur" navigate={navigate} title="Memuat materi..." subtitle="Mengambil data dari database.">
        <div className="materi-empty">Memuat...</div>
      </DashboardLayout>
    );
  }

  if (!material) {
    return (
      <DashboardLayout active="alur" navigate={navigate} title="Materi tidak ditemukan" subtitle="Data materi belum tersedia atau sudah dihapus.">
        <section className="materi-detail">
          <span className="badge">Materi</span>
          <h2>Materi tidak ditemukan</h2>
          <p>Kembali ke alur pembelajaran untuk memilih materi lain.</p>
        </section>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout active="alur" pageClass="detail-materi-page" navigate={navigate} title={material.name || 'Detail Materi'} subtitle={material.desc || 'Pelajari materi ini sampai selesai.'}>
      <a
        href={`/detail-materi?alur=${encodeURIComponent(materialPath)}`}
        className="back-link"
        onClick={(event) => {
          event.preventDefault();
          navigate(`/detail-materi?alur=${encodeURIComponent(materialPath)}`);
        }}
      >
        Kembali ke daftar materi
      </a>
      <section className="materi-detail">
        <div className={`material-detail-hero${material.image ? '' : ' no-image'}`}>
          <div className="material-detail-intro">
            <span className="badge">{material.topic || pathLabels[materialPath] || 'Materi'}</span>
            <div className="material-detail-progress">
              <strong>Progres materi:</strong> <span>{currentProgress}%</span>
              <p>{currentProgress >= 100 ? 'Materi telah selesai dibaca.' : 'Klik selesai setelah membaca materi.'}</p>
            </div>
            <h2>{material.name}</h2>
            <p>{material.desc}</p>
          </div>
          {material.image && <img className="material-detail-image" src={material.image} alt={material.name} />}
        </div>
        <div className="admin-material-content">
          <div dangerouslySetInnerHTML={{ __html: material.content || `<p>${material.desc || 'Belum ada isi detail untuk materi ini.'}</p>` }} />
          <div className="scroll-hint">
            {currentProgress >= 100
              ? isLastMaterial
                ? 'Materi terakhir sudah selesai. Lanjutkan ke quiz.'
                : 'Materi telah ditandai selesai.'
              : 'Gulir ke bawah untuk menandai materi selesai dibaca.'}
          </div>
          {quiz && (
            <div className={`video-box${pathCompleted ? '' : ' disabled-quiz'}`}>
              <h3>{quiz.name}</h3>
              <p>
                {showQuizButton
                  ? 'Kamu sudah menyelesaikan materi terakhir, silakan lanjutkan ke quiz.'
                  : pathCompleted
                    ? quizFinished
                      ? 'Quiz ini sudah selesai.'
                      : 'Kerjakan quiz untuk menguji pemahamanmu.'
                    : 'Selesaikan semua materi pada alur ini terlebih dahulu agar quiz dapat dibuka.'}
              </p>
              {(showQuizButton || (pathCompleted && !quizFinished)) && (
                <a
                  className="video-link"
                  href={`/quiz?id=${encodeURIComponent(quiz.id)}`}
                  onClick={(event) => {
                    event.preventDefault();
                    navigate(`/quiz?id=${encodeURIComponent(quiz.id)}`);
                  }}
                >
                  Lanjut ke Quiz
                </a>
              )}
              {pathCompleted && quizFinished && !showQuizButton && <span className="quiz-complete-label">Selesai</span>}
            </div>
          )}
        </div>
      </section>
    </DashboardLayout>
  );
}

function AdminPage({ navigate }) {
  const [tab, setTab] = useState('dashboard');
  const [materials, setMaterials] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [users, setUsers] = useState([]);
  const [apiLoading, setApiLoading] = useState(true);
  const [userSearch, setUserSearch] = useState('');
  const [materialForm, setMaterialForm] = useState(null);
  const [contentBlocks, setContentBlocks] = useState([{ title: '', subtitle: '', text: '', image: '' }]);
  const [materialImageFile, setMaterialImageFile] = useState(null);
  const [materialImagePreview, setMaterialImagePreview] = useState('');
  const [quizForm, setQuizForm] = useState(null);
  const currentUser = getCurrentUser();

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  const createEmptyContentBlock = () => ({ title: '', subtitle: '', text: '', image: '' });

  const escapeHtml = (value) => String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const buildContentHtml = (blocks) => blocks.map((block) => {
    const header = block.title || block.subtitle
      ? `<div class="section-header">${block.title ? `<h3 class="sub-title">${escapeHtml(block.title)}</h3>` : ''}${block.subtitle ? `<h4 class="section-subtitle">${escapeHtml(block.subtitle)}</h4>` : ''}</div>`
      : '';
    const body = [
      block.text ? `<p>${escapeHtml(block.text)}</p>` : '',
      block.image ? `<div class="content-image"><img src="${escapeHtml(block.image)}" alt=""/></div>` : ''
    ].join('');
    return `<section class="content-section">${header}<div class="section-body">${body}</div></section>`;
  }).join('');

  const parseContentHtml = (html) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    const sections = Array.from(tmp.querySelectorAll('.content-section'));
    if (!sections.length) return [createEmptyContentBlock()];
    return sections.map((section) => ({
      title: section.querySelector('h3')?.textContent.trim() || '',
      subtitle: section.querySelector('h4')?.textContent.trim() || '',
      text: section.querySelector('p')?.textContent.trim() || '',
      image: section.querySelector('img')?.getAttribute('src') || ''
    }));
  };

  const readFileAsDataURL = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const addContentBlock = () => setContentBlocks((prev) => [...prev, createEmptyContentBlock()]);
  const updateContentBlock = (index, nextBlock) => setContentBlocks((prev) => prev.map((block, idx) => (idx === index ? nextBlock : block)));
  const removeContentBlock = (index) => setContentBlocks((prev) => (prev.length > 1 ? prev.filter((_, idx) => idx !== index) : [createEmptyContentBlock()]));

  const loadFromApi = async () => {
    if (!getToken()) {
      setApiLoading(false);
      return;
    }
    try {
      const [nextMaterials, nextUsers, nextQuizzes] = await Promise.all([fetchMaterials(), fetchUsers(), fetchQuizzes()]);
      setMaterials(nextMaterials);
      setUsers(nextUsers);
      setQuizzes(nextQuizzes);
    } catch (error) {
      console.error(error);
    } finally {
      setApiLoading(false);
    }
  };

  useEffect(() => {
    loadFromApi();
  }, []);

  const refresh = () => {
    setApiLoading(true);
    loadFromApi();
  };

  const openMaterialForm = (material) => {
    if (material) {
      setMaterialForm({ ...material, url: material.url || '' });
      setMaterialImagePreview(material.image || '');
      setMaterialImageFile(null);
      setContentBlocks(parseContentHtml(material.content || ''));
    } else {
      setMaterialForm({
        id: Date.now(),
        name: '',
        topic: '',
        path: 'website',
        desc: '',
        content: '',
        image: '',
        url: '',
        createdByAdmin: true
      });
      setMaterialImagePreview('');
      setMaterialImageFile(null);
      setContentBlocks([createEmptyContentBlock()]);
    }
  };

  const submitMaterial = async (event) => {
    event.preventDefault();

    let imageValue = materialForm.image || '';
    if (materialImageFile) {
      try {
        imageValue = await readFileAsDataURL(materialImageFile);
      } catch (error) {
        alert('Gagal memproses gambar. Coba pilih file lain atau gunakan URL gambar.');
        return;
      }
    }

    const hasBlocks = contentBlocks.some((block) => block.title || block.subtitle || block.text || block.image);
    const contentHtml = hasBlocks
      ? buildContentHtml(contentBlocks)
      : materialForm.content || `<p>${escapeHtml(materialForm.desc || '')}</p>`;

    const item = {
      ...materialForm,
      content: contentHtml,
      image: imageValue || '',
      createdByAdmin: true
    };

    try {
      const exists = materialForm.id && materials.some((material) => Number(material.id) === Number(materialForm.id));
      if (exists) {
        await updateMaterial(materialForm.id, item);
      } else {
        await createMaterial(item);
      }
      const next = await fetchMaterials();
      setMaterials(next);
      setMaterialForm(null);
      setMaterialImageFile(null);
      setMaterialImagePreview('');
      setContentBlocks([createEmptyContentBlock()]);
    } catch (error) {
      alert(error.message || 'Gagal menyimpan materi.');
    }
  };

  const deleteMaterial = async (id) => {
    if (!window.confirm('Yakin ingin menghapus materi ini?')) return;
    try {
      await apiDeleteMaterial(id);
      setMaterials((prev) => prev.filter((material) => Number(material.id) !== Number(id)));
    } catch (error) {
      alert(error.message || 'Gagal menghapus materi.');
    }
  };

  const openQuizForm = (quiz) => {
    setQuizForm(quiz ? { ...quiz, questionItems: quiz.questionItems || [] } : {
      id: Date.now(),
      name: '',
      path: 'website',
      duration: 30,
      questionItems: []
    });
  };

  const updateQuestion = (index, nextQuestion) => {
    setQuizForm({
      ...quizForm,
      questionItems: quizForm.questionItems.map((question, itemIndex) => itemIndex === index ? nextQuestion : question)
    });
  };

  const submitQuiz = async (event) => {
    event.preventDefault();
    const item = { ...quizForm, questions: quizForm.questionItems.length };

    try {
      const exists = quizForm.id && quizzes.some((quiz) => Number(quiz.id) === Number(quizForm.id));
      if (exists) {
        await updateQuiz(quizForm.id, item);
      } else {
        await createQuiz(item);
      }
      const next = await fetchQuizzes();
      setQuizzes(next);
      setQuizForm(null);
    } catch (error) {
      alert(error.message || 'Gagal menyimpan quiz.');
    }
  };

  const deleteQuiz = async (id) => {
    if (!window.confirm('Yakin ingin menghapus quiz ini?')) return;
    try {
      await apiDeleteQuiz(id);
      setQuizzes((prev) => prev.filter((quiz) => Number(quiz.id) !== Number(id)));
    } catch (error) {
      alert(error.message || 'Gagal menghapus quiz.');
    }
  };

  const deleteUser = async (user) => {
    if (!window.confirm(`Yakin ingin menghapus pengguna ${user.email}?`)) return;
    try {
      await apiDeleteUser(user.id);
      setUsers((prev) => prev.filter((item) => item.id !== user.id));
    } catch (error) {
      alert(error.message || 'Gagal menghapus pengguna.');
    }
  };

  const filteredUsers = users.filter((user) => {
    const query = userSearch.toLowerCase();
    return String(user.namaLengkap || '').toLowerCase().includes(query) || String(user.email || '').toLowerCase().includes(query);
  });

  const tabs = [
    ['dashboard', ChartNoAxesCombined, 'Dashboard'],
    ['materials', BookOpen, 'Kelola Materi'],
    ['quizzes', ClipboardList, 'Kelola Quiz'],
    ['users', Users, 'Kelola Pengguna'],
    ['settings', Settings, 'Pengaturan']
  ];

  return (
    <div className="admin-container react-admin-page">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-box"><img src={images.logo} alt="Logo LearnIT" className="logo-img" /></div>
          <h2 className="logo-text">Learn<span>IT</span></h2>
        </div>
        <nav className="sidebar-menu">
          {tabs.map(([key, Icon, label]) => (
            <button type="button" key={key} className={`menu-item admin-menu-button ${tab === key ? 'active' : ''}`} onClick={() => setTab(key)}>
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="logout-area">
          <button type="button" className="logout-btn admin-menu-button" onClick={() => { logout(); navigate('/'); }}>
            <LogOut size={18} />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{tabs.find(([key]) => key === tab)?.[2]}</h1>
            <p>Kelola platform pembelajaran LearnIT</p>
          </div>
          <div className="admin-name-only">{currentUser?.namaLengkap || 'Admin'}</div>
        </header>

        {tab === 'dashboard' && (
          <>
            <section className="stats-grid">
              <Stat icon={<Users />} color="purple" title="Total Pengguna" value={users.length} text="terdaftar" />
              <Stat icon={<FileText />} color="green" title="Total Materi" value={materials.length} text="dipublikasikan" />
              <Stat icon={<PenLine />} color="orange" title="Total Quiz" value={quizzes.length} text="aktif" />
              <Stat icon={<CheckCircle2 />} color="yellow" title="Progress" value="100%" text="tersambung React" />
            </section>
            <section className="dashboard-grid">
              <div className="section-card"><h2>Materi Terbaru</h2>{materials.slice(-3).reverse().map((item) => <div className="list-item" key={item.id}><strong>{item.name}</strong><p>{item.topic || 'Tanpa topik'}</p></div>)}</div>
              <div className="section-card"><h2>Pengguna Terbaru</h2>{users.slice(-3).reverse().map((item) => <div className="list-item" key={item.email}><strong>{item.namaLengkap}</strong><p>{item.email}</p></div>)}</div>
            </section>
          </>
        )}

        {tab === 'materials' && (
          <section>
            <div className="section-header"><h2>Kelola Materi Pembelajaran</h2><button type="button" className="btn btn-primary" onClick={() => openMaterialForm()}><Plus size={16} /> Tambah Materi</button></div>
            <AdminTable headers={['Nama Materi', 'Alur', 'Topik', 'Deskripsi', 'Aksi']}>
              {materials.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.name}</strong></td>
                  <td>{pathLabels[item.path] || item.path}</td>
                  <td>{item.topic}</td>
                  <td>{item.desc}</td>
                  <td><div className="action-buttons"><button className="action-btn edit" onClick={() => openMaterialForm(item)}><Edit3 size={14} /> Edit</button><button className="action-btn delete" onClick={() => deleteMaterial(item.id)}><Trash2 size={14} /> Hapus</button></div></td>
                </tr>
              ))}
            </AdminTable>
          </section>
        )}

        {tab === 'quizzes' && (
          <section>
            <div className="section-header"><h2>Kelola Quiz</h2><button type="button" className="btn btn-primary" onClick={() => openQuizForm()}><Plus size={16} /> Tambah Quiz</button></div>
            <AdminTable headers={['Nama Quiz', 'Alur Terkait', 'Jumlah Soal', 'Durasi', 'Aksi']}>
              {quizzes.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.name}</strong></td>
                  <td>{pathLabels[item.path] || item.path}</td>
                  <td>{item.questionItems?.length || item.questions || 0}</td>
                  <td>{item.duration} menit</td>
                  <td><div className="action-buttons"><button className="action-btn edit" onClick={() => openQuizForm(item)}><Edit3 size={14} /> Edit</button><button className="action-btn delete" onClick={() => deleteQuiz(item.id)}><Trash2 size={14} /> Hapus</button></div></td>
                </tr>
              ))}
            </AdminTable>
          </section>
        )}

        {tab === 'users' && (
          <section>
            <div className="section-header"><h2>Kelola Pengguna</h2><div className="search-bar"><input value={userSearch} onChange={(event) => setUserSearch(event.target.value)} placeholder="Cari pengguna..." /></div></div>
            <AdminTable headers={['Nama Lengkap', 'Email', 'Tanggal Daftar', 'Quiz Selesai', 'Aksi']}>
              {filteredUsers.map((item) => (
                <tr key={item.email}>
                  <td><strong>{item.namaLengkap}</strong></td>
                  <td>{item.email}</td>
                  <td>{item.tglDaftar ? new Date(item.tglDaftar).toLocaleDateString('id-ID') : '-'}</td>
                  <td>{item.quizScores ? Object.keys(item.quizScores).length : 0}</td>
                  <td><button className="action-btn delete" onClick={() => deleteUser(item)}><Trash2 size={14} /> Hapus</button></td>
                </tr>
              ))}
            </AdminTable>
          </section>
        )}

        {tab === 'settings' && (
          <section className="settings-container">
            <div className="settings-card"><h2>Pengaturan Sistem</h2><p>Halaman admin sekarang sudah berjalan di React.</p><button className="btn btn-primary" onClick={refresh}>Refresh Data</button></div>
          </section>
        )}
      </main>

      {materialForm && (
        <Modal title={materials.some((item) => Number(item.id) === Number(materialForm.id)) ? 'Edit Materi' : 'Tambah Materi Baru'} onClose={() => setMaterialForm(null)}>
          <form onSubmit={submitMaterial} className="react-admin-form">
            <div className="form-group">
              <label>Nama Materi</label>
              <input value={materialForm.name} onChange={(event) => setMaterialForm({ ...materialForm, name: event.target.value })} placeholder="Nama materi" required />
            </div>
            <div className="form-group">
              <label>Topik</label>
              <input value={materialForm.topic} onChange={(event) => setMaterialForm({ ...materialForm, topic: event.target.value })} placeholder="Topik" required />
            </div>
            <div className="form-group">
              <label>Alur Pembelajaran</label>
              <select value={materialForm.path} onChange={(event) => setMaterialForm({ ...materialForm, path: event.target.value })}>
                {Object.entries(pathLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Deskripsi</label>
              <textarea value={materialForm.desc} onChange={(event) => setMaterialForm({ ...materialForm, desc: event.target.value })} placeholder="Deskripsi" rows="4" required />
            </div>
            <div className="form-group">
              <label>Isi / Detail Materi</label>
              <div className="content-builder">
                <div className="content-builder-header">
                  <span>Konten Materi</span>
                  <button type="button" className="btn btn-secondary" onClick={addContentBlock}><Plus size={14} /> Tambah Blok</button>
                </div>
                <div className="content-block-list">
                  {contentBlocks.map((block, index) => (
                    <div className="content-block" key={index}>
                      <div className="content-block-controls">
                        <button type="button" className="action-btn delete" onClick={() => removeContentBlock(index)}>Hapus Blok</button>
                      </div>
                      <div className="form-group">
                        <label>Sub Judul (opsional)</label>
                        <input value={block.title} onChange={(event) => updateContentBlock(index, { ...block, title: event.target.value })} placeholder="Sub judul..." />
                      </div>
                      <div className="form-group">
                        <label>Judul Contoh / Penjelasan (opsional)</label>
                        <input value={block.subtitle} onChange={(event) => updateContentBlock(index, { ...block, subtitle: event.target.value })} placeholder="Contoh: Pengertian Website" />
                      </div>
                      <div className="form-group">
                        <label>Paragraf</label>
                        <textarea value={block.text} onChange={(event) => updateContentBlock(index, { ...block, text: event.target.value })} placeholder="Tulis paragraf..." rows="3" />
                      </div>
                      <div className="form-group">
                        <label>Gambar (opsional)</label>
                        <input type="file" accept="image/*" onChange={async (event) => {
                          const file = event.target.files?.[0];
                          if (!file) return;
                          const dataUrl = await readFileAsDataURL(file);
                          updateContentBlock(index, { ...block, image: dataUrl });
                        }} />
                        {block.image && <img src={block.image} alt="Preview" className="content-image-preview" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <small className="muted">Gunakan tombol "Tambah Blok" untuk menambahkan paragraf atau gambar. Gambar dapat diunggah dari file.</small>
            </div>
            <div className="form-group">
              <label>Gambar Materi</label>
              <input value={materialForm.image} onChange={(event) => setMaterialForm({ ...materialForm, image: event.target.value })} placeholder="URL gambar atau kosongkan untuk unggah" />
            </div>
            <div className="form-group">
              <label>Unggah Gambar (pilihan)</label>
              <input type="file" accept="image/*" onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                setMaterialImageFile(file);
                setMaterialImagePreview(await readFileAsDataURL(file));
              }} />
              {materialImagePreview && <img src={materialImagePreview} alt="Preview materi" className="image-preview" />}
            </div>
            <div className="form-group">
              <label>Link Halaman Materi</label>
              <input value={materialForm.url} onChange={(event) => setMaterialForm({ ...materialForm, url: event.target.value })} placeholder="Opsional, misalnya materi/nama-materi.html" />
            </div>
            <button className="btn btn-primary" type="submit">Simpan</button>
          </form>
        </Modal>
      )}

      {quizForm && (
        <Modal title={quizzes.some((item) => Number(item.id) === Number(quizForm.id)) ? 'Edit Quiz' : 'Tambah Quiz Baru'} onClose={() => setQuizForm(null)}>
          <form onSubmit={submitQuiz} className="react-admin-form">
            <input value={quizForm.name} onChange={(event) => setQuizForm({ ...quizForm, name: event.target.value })} placeholder="Nama quiz" required />
            <select value={quizForm.path} onChange={(event) => setQuizForm({ ...quizForm, path: event.target.value })}>{Object.entries(pathLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select>
            <input type="number" value={quizForm.duration} onChange={(event) => setQuizForm({ ...quizForm, duration: Number(event.target.value) })} min="5" placeholder="Durasi" required />
            <button type="button" className="btn btn-secondary" onClick={() => setQuizForm({ ...quizForm, questionItems: [...quizForm.questionItems, { text: '', options: { a: '', b: '', c: '', d: '' }, correct: 'a' }] })}>Tambah Soal</button>
            {quizForm.questionItems.map((question, index) => (
              <div className="question-editor" key={index}>
                <strong>Soal {index + 1}</strong>
                <textarea value={question.text} onChange={(event) => updateQuestion(index, { ...question, text: event.target.value })} placeholder="Pertanyaan" required />
                {['a', 'b', 'c', 'd'].map((key) => <input key={key} value={question.options?.[key] || ''} onChange={(event) => updateQuestion(index, { ...question, options: { ...question.options, [key]: event.target.value } })} placeholder={`Jawaban ${key.toUpperCase()}`} required />)}
                <select value={question.correct} onChange={(event) => updateQuestion(index, { ...question, correct: event.target.value })}>{['a', 'b', 'c', 'd'].map((key) => <option key={key} value={key}>Jawaban {key.toUpperCase()}</option>)}</select>
              </div>
            ))}
            <button className="btn btn-primary" type="submit">Simpan</button>
          </form>
        </Modal>
      )}
    </div>
  );
}

function AdminTable({ headers, children }) {
  return (
    <div className="table-responsive">
      <table className="table">
        <thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
        <tbody>{children?.length ? children : <tr><td colSpan={headers.length} className="empty-state">Tidak ada data.</td></tr>}</tbody>
      </table>
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="modal show">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{title}</h2>
          <button type="button" className="modal-close" onClick={onClose}>x</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function DynamicQuiz({ navigate }) {
  const params = new URLSearchParams(window.location.search);
  const quizId = Number(params.get('id'));
  const [materials, setMaterials] = useState([]);
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [progressData, setProgressData] = useState({});
  const [previousScore, setPreviousScore] = useState(null);
  const [remaining, setRemaining] = useState(30 * 60);

  useEffect(() => {
    if (!quizId) {
      setLoading(false);
      return;
    }
    const tasks = [fetchQuiz(quizId), fetchMaterials()];
    if (getToken()) tasks.push(fetchMyProgress(), fetchMyScores());

    Promise.all(tasks)
      .then((results) => {
        const quizData = results[0];
        setQuiz(quizData);
        setMaterials(results[1]);
        setRemaining(Number(quizData?.duration || 30) * 60);
        if (results[2]) setProgressData(results[2]);
        if (results[3]) {
          const row = results[3].find((item) => Number(item.quiz_id) === Number(quizId));
          setPreviousScore(row ? Number(row.score) : null);
        }
      })
      .catch(() => setQuiz(null))
      .finally(() => setLoading(false));
  }, [quizId]);

  useEffect(() => {
    if (!quiz || score !== null) return undefined;
    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [quiz, score]);

  useEffect(() => {
    if (remaining === 0 && quiz && score === null) {
      submitQuiz();
    }
  }, [remaining]);

  if (loading) {
    return (
      <DashboardLayout active="alur" navigate={navigate} title="Memuat quiz..." subtitle="Mengambil data dari database.">
        <div className="materi-empty">Memuat...</div>
      </DashboardLayout>
    );
  }

  if (!quiz) {
    return (
      <DashboardLayout active="alur" navigate={navigate} title="Quiz tidak ditemukan" subtitle="Data quiz belum tersedia atau sudah dihapus.">
        <section className="quiz-wrapper"><div className="quiz-card"><p>Silakan kembali ke materi.</p></div></section>
      </DashboardLayout>
    );
  }

  const quizPath = quiz.path || 'website';
  const pathMaterials = materials.filter((item) => (item.path || 'website') === quizPath);
  const pathCompleted = pathMaterials.length > 0 && pathMaterials.every((item) => Number(progressData[item.id] || 0) >= 100);
  const questions = Array.isArray(quiz.questionItems) ? quiz.questionItems : [];

  async function submitQuiz() {
    const correct = questions.reduce((total, question, index) => total + (answers[index] === question.correct ? 1 : 0), 0);
    const nextScore = questions.length ? Math.round((correct / questions.length) * 100) : 0;
    if (getToken()) {
      try {
        await submitScore(quiz.id, nextScore, questions.length, correct);
      } catch (error) {
        console.error(error);
      }
    }
    setScore(nextScore);
    setPreviousScore(nextScore);
  }

  const displayScore = score ?? (previousScore !== null ? Number(previousScore) : null);
  const minutes = String(Math.floor(remaining / 60)).padStart(2, '0');
  const seconds = String(remaining % 60).padStart(2, '0');

  return (
    <DashboardLayout active="alur" navigate={navigate} title={quiz.name} subtitle={`Jawab ${questions.length} pertanyaan berdasarkan materi yang sudah dipelajari.`}>
      <a
        href={`/detail-materi?alur=${encodeURIComponent(quizPath)}`}
        className="back-link"
        onClick={(event) => {
          event.preventDefault();
          navigate(`/detail-materi?alur=${encodeURIComponent(quizPath)}`);
        }}
      >
        Kembali ke materi
      </a>
      {!pathCompleted && (
        <section className="quiz-wrapper"><div className="quiz-card"><h3>Quiz belum dapat diakses</h3><p>Selesaikan semua materi pada alur ini terlebih dahulu.</p></div></section>
      )}
      {pathCompleted && displayScore !== null && (
        <section className="quiz-wrapper">
          <div className="quiz-card quiz-finished-card">
            <div className="result-score">{displayScore} / 100</div>
            <div className="result-subtitle">Status: Selesai</div>
            <button type="button" className="action-btn action-primary" onClick={() => navigate('/nilai')}>Lihat Nilai</button>
          </div>
        </section>
      )}
      {pathCompleted && displayScore === null && (
        <section className="quiz-wrapper">
          <form className="quiz-card" onSubmit={(event) => { event.preventDefault(); submitQuiz(); }}>
            <div className="quiz-header">
              <div className="timer-box">Timer: <span>{minutes}:{seconds}</span></div>
              <div className="progress-box">Jumlah: <span>{questions.length} soal</span></div>
            </div>
            {questions.map((question, index) => (
              <div className="question-box" key={`${question.text}-${index}`}>
                <h3>{index + 1}. {question.text}</h3>
                {['a', 'b', 'c', 'd'].map((key) => (
                  <label key={key}>
                    <input type="radio" name={`q${index}`} value={key} checked={answers[index] === key} onChange={() => setAnswers({ ...answers, [index]: key })} />
                    {key.toUpperCase()}. {question.options?.[key]}
                  </label>
                ))}
              </div>
            ))}
            <button type="submit" className="submit-btn">Kirim Jawaban</button>
          </form>
        </section>
      )}
    </DashboardLayout>
  );
}

function Nilai({ navigate }) {
  const cards = [
    ['website', 'Pengembangan Website'],
    ['algoritma', 'Algoritma & Pemrograman'],
    ['uiux', 'Desain UI/UX'],
    ['ai', 'Kecerdasan Buatan'],
    ['mobile', 'Pemrograman Mobile']
  ];
  const [quizzes, setQuizzes] = useState([]);
  const [myScores, setMyScores] = useState([]);

  useEffect(() => {
    Promise.all([fetchQuizzes(), getToken() ? fetchMyScores() : Promise.resolve([])])
      .then(([quizList, scores]) => {
        setQuizzes(quizList);
        setMyScores(scores);
      })
      .catch(() => {});
  }, []);

  const getScore = (path) => {
    const quiz = quizzes.find((item) => String(item.path || '').trim() === path);
    if (!quiz) return null;
    const row = myScores.find((item) => Number(item.quiz_id) === Number(quiz.id));
    return row ? Number(row.score) : null;
  };

  return (
    <DashboardLayout active="nilai" navigate={navigate} title="Nilai Quiz" subtitle="Lihat nilai dari setiap kuis yang sudah kamu kerjakan.">
      <section className="hero-card"><div className="hero-left"><div className="hero-icon"><ChartNoAxesCombined /></div><div><span className="hero-badge">Hai, {getCurrentUser()?.namaLengkap || 'Pengguna'}!</span><h3>Terus belajar dan tingkatkan hasilmu!</h3></div></div></section>
      <section className="content-grid">
        {cards.map(([path, title]) => {
          const score = getScore(path);
          const status = score === null ? 'Belum dikerjakan' : score >= 80 ? 'Lulus' : score >= 60 ? 'Cukup' : 'Tidak Lulus';
          return (
            <article className="content-card" key={path}>
              <span className="badge">{title}</span>
              <h2>{score === null ? '0/0' : `${score} / 100`}</h2>
              <p>Nilai kuis untuk materi {title.toLowerCase()}.</p>
              <div className={`status ${score === null || score < 80 ? 'belum' : 'selesai'}`}>{status}</div>
            </article>
          );
        })}
      </section>
    </DashboardLayout>
  );
}

function Forum({ navigate }) {
  const [text, setText] = useState('');
  const [discussions, setDiscussions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDiscussions()
      .then(setDiscussions)
      .catch(() => setDiscussions([]))
      .finally(() => setLoading(false));
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    if (!getToken()) {
      alert('Silakan login terlebih dahulu.');
      navigate('/login');
      return;
    }

    try {
      const post = await createDiscussion(text.trim());
      setDiscussions((prev) => [post, ...prev]);
      setText('');
    } catch (error) {
      alert(error.message || 'Gagal mengirim diskusi.');
    }
  };

  return (
    <DashboardLayout active="forum" navigate={navigate} title="Forum Diskusi" subtitle="Ajukan pertanyaan dan bagikan pendapat dengan teman Anda di sini.">
      <section className="forum-header-card">
        <div><h2>Ayo Berdiskusi!</h2><p>Ajukan pertanyaan dan berbagi pendapat dengan teman Anda di sini.</p></div>
        <form onSubmit={submit} className="forum-input-card">
          <div className="textarea-box">
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows="4" placeholder="Tuliskan komentar Anda..." />
          </div>
          <button type="submit" className="btn-primary">Kirim</button>
        </form>
      </section>
      <section className="discussion-list">
        {loading && <div className="materi-empty">Memuat diskusi...</div>}
        {!loading && discussions.map((item) => (
          <Discussion
            key={item.id || `${item.author}-${item.time}`}
            item={item}
            onReply={async (replyText) => {
              const updated = await replyDiscussion(item.id, replyText);
              setDiscussions((prev) => prev.map((post) => (post.id === item.id ? updated : post)));
            }}
          />
        ))}
      </section>
    </DashboardLayout>
  );
}

function Discussion({ item, onReply }) {
  const [reply, setReply] = useState('');
  const replies = Array.isArray(item.replies) ? item.replies : [];

  return (
    <article className="discussion-card">
      <div className="discussion-header">
        <div className="discussion-author">
          <div><h3>{item.author}</h3><p>{item.time}</p></div>
        </div>
      </div>
      <p className="discussion-text">{item.text}</p>
      <form className="discussion-action reply-form" onSubmit={async (event) => {
        event.preventDefault();
        if (!reply.trim() || !onReply) return;
        try {
          await onReply(reply.trim());
          setReply('');
        } catch (error) {
          alert(error.message || 'Gagal mengirim balasan.');
        }
      }}>
        <input value={reply} onChange={(e) => setReply(e.target.value)} className="reply-input" placeholder="Berikan balasan Anda.." autoComplete="off" />
        <button type="submit" className="reply-button"><Send size={16} /></button>
      </form>
      <div className="reply-list">
        {replies.map((itemReply, index) => (
          <div className="reply-message" key={index}>
            <div className="reply-meta"><span>{itemReply.author || 'Pengguna'}</span><span>{itemReply.time || 'Baru saja'}</span></div>
            <div>{itemReply.text}</div>
          </div>
        ))}
      </div>
    </article>
  );
}

function App() {
  const [path, navigate] = useRoute();
  const page = routeMap[path] || 'landing';


  useMemo(() => {
    document.body.className = page === 'alur' ? 'learning-flow-page' : '';
  }, [page]);

  if (page === 'login') return <AuthPage mode="login" navigate={navigate} />;
  if (page === 'register') return <AuthPage mode="register" navigate={navigate} />;
  if (page === 'forgotPassword') return <ForgotPasswordPage navigate={navigate} />;
  if (page === 'resetPassword') return <ResetPasswordPage navigate={navigate} />;
  if (page === 'admin') return <AdminPage navigate={navigate} />;
  if (page === 'dashboard') return <Dashboard navigate={navigate} />;
  if (page === 'alur') return <LearningFlow navigate={navigate} />;
  if (page === 'detailMateri') return <MaterialList navigate={navigate} />;
  if (page === 'materialDetail') return <MaterialDetail navigate={navigate} />;
  if (page === 'quiz') return <DynamicQuiz navigate={navigate} />;
  if (page === 'nilai') return <Nilai navigate={navigate} />;
  if (page === 'forum') return <Forum navigate={navigate} />;
  return <Landing navigate={navigate} />;
}

export { App };
