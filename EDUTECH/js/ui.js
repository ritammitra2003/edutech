window.UI = (function () {
  function applyTheme() {
    try {
      if (localStorage.getItem('edutech_theme') === 'dark') {
        document.documentElement.classList.add('dark');
      }
    } catch (_) {}
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('edutech_theme', isDark ? 'dark' : 'light'); } catch (_) {}
  }

  function toast(msg, type = 'info') {
    let wrap = document.getElementById('toastWrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'toastWrap';
      wrap.className = 'fixed bottom-5 right-5 z-[120] space-y-2 pointer-events-none';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    const cls = {
      success: 'bg-emerald-600 text-white',
      error: 'bg-rose-600 text-white',
      info: 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
    }[type] || 'bg-slate-900 text-white';
    el.className = `pointer-events-auto px-4 py-2.5 rounded-xl text-sm font-semibold shadow-xl transition-all duration-300 ${cls}`;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(8px)'; setTimeout(() => el.remove(), 260); }, 2800);
  }

  function renderPublicHeader(rootPrefix, activePage) {
    const user = window.Store.getCurrentUser();
    const links = [
      { key: 'home', label: 'Home', href: `${rootPrefix}index.html` },
      { key: 'courses', label: 'Courses', href: `${rootPrefix}pages/courses.html` },
      { key: 'teachers', label: 'Teachers', href: `${rootPrefix}pages/teachers.html` },
      { key: 'pricing', label: 'Pricing', href: `${rootPrefix}pages/pricing.html` },
      { key: 'about', label: 'About', href: `${rootPrefix}pages/about.html` },
      { key: 'contact', label: 'Contact', href: `${rootPrefix}pages/contact.html` }
    ];
    const header = document.getElementById('siteHeader');
    if (!header) return;
    header.innerHTML = `
      <div id="scrollProgress"></div>
      <div class="bg-gradient-to-r from-indigo-700 via-violet-700 to-fuchsia-700 text-white text-xs sm:text-sm py-2 overflow-hidden">
        <div class="ticker-track gap-10 whitespace-nowrap font-medium">
          <span>🔥 New JEE & NEET 2027 Batches Open — Use code <strong class="underline">PW10</strong> for 10% OFF or <strong class="underline">STUDY20</strong> for 20% OFF</span>
          <span>🎉 Free All-India Mock Test Series available inside the Student Portal</span>
          <span>🔥 New JEE & NEET 2027 Batches Open — Use code <strong class="underline">PW10</strong> for 10% OFF or <strong class="underline">STUDY20</strong> for 20% OFF</span>
          <span>🎉 Free All-India Mock Test Series available inside the Student Portal</span>
        </div>
      </div>
      <header class="sticky top-0 z-50 bg-white/85 dark:bg-slate-900/85 backdrop-blur-lg border-b border-slate-200/70 dark:border-slate-800/70">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <a href="${rootPrefix}index.html" class="flex items-center gap-2.5 shrink-0">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-black text-base shadow-lg shadow-indigo-500/30">SW</div>
            <div class="leading-tight">
              <div class="font-extrabold text-base sm:text-lg tracking-tight">Study<span class="text-indigo-600 dark:text-indigo-400">Wallah</span></div>
              <div class="text-[10px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">EduTech Platform</div>
            </div>
          </a>
          <nav class="hidden lg:flex items-center gap-6 text-sm font-semibold">
            ${links.map(l => `<a href="${l.href}" class="${activePage === l.key ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400'} transition">${l.label}</a>`).join('')}
          </nav>
          <div class="flex items-center gap-2">
            <button id="themeToggleBtn" title="Toggle Dark Mode" class="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-300">
              <i data-lucide="moon" class="w-5 h-5 dark:hidden"></i>
              <i data-lucide="sun" class="w-5 h-5 hidden dark:block"></i>
            </button>
            <a href="${rootPrefix}admin/admin-login.html" class="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold border border-slate-200 dark:border-slate-700 hover:border-indigo-500 transition">Admin</a>
            ${user
              ? `<a href="${rootPrefix}student/dashboard.html" class="px-4 py-1.5 rounded-full text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-500 transition shadow-sm">${user.name.split(' ')[0]}'s Portal</a>`
              : `<a href="${rootPrefix}auth/login.html" class="px-4 py-1.5 rounded-full text-sm font-bold bg-slate-900 text-white hover:bg-indigo-600 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-400 transition">Login</a>`
            }
            <button id="mobMenuBtn" class="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><i data-lucide="menu" class="w-5 h-5"></i></button>
          </div>
        </div>
        <div id="mobMenu" class="hidden lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 grid grid-cols-2 gap-2 text-sm font-semibold">
          ${links.map(l => `<a href="${l.href}" class="px-3 py-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-slate-800">${l.label}</a>`).join('')}
          <a href="${rootPrefix}student/dashboard.html" class="px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">Student Portal</a>
          <a href="${rootPrefix}admin/admin-login.html" class="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800">Admin Panel</a>
        </div>
      </header>`;
    document.getElementById('themeToggleBtn')?.addEventListener('click', toggleTheme);
    document.getElementById('mobMenuBtn')?.addEventListener('click', () => document.getElementById('mobMenu').classList.toggle('hidden'));
  }

  function renderPublicFooter(rootPrefix) {
    const footer = document.getElementById('siteFooter');
    if (!footer) return;
    footer.innerHTML = `
      <footer class="bg-slate-950 text-slate-300 mt-16 border-t border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="space-y-3">
            <div class="flex items-center gap-2.5">
              <div class="w-9 h-9 rounded-xl bg-indigo-600 text-white font-black flex items-center justify-center">SW</div>
              <span class="text-white font-extrabold text-lg">StudyWallah</span>
            </div>
            <p class="text-sm text-slate-400">Ready-to-sell multi-page EdTech platform with Student Portal, Classroom, Test Series & Admin Panel.</p>
          </div>
          <div>
            <h4 class="text-white font-bold mb-3 text-sm">Explore</h4>
            <ul class="space-y-2 text-sm text-slate-400">
              <li><a href="${rootPrefix}pages/courses.html" class="hover:text-white">All Courses</a></li>
              <li><a href="${rootPrefix}pages/teachers.html" class="hover:text-white">Faculty</a></li>
              <li><a href="${rootPrefix}pages/pricing.html" class="hover:text-white">Pricing Plans</a></li>
              <li><a href="${rootPrefix}pages/about.html" class="hover:text-white">About Us</a></li>
            </ul>
          </div>
          <div>
            <h4 class="text-white font-bold mb-3 text-sm">Portals</h4>
            <ul class="space-y-2 text-sm text-slate-400">
              <li><a href="${rootPrefix}auth/login.html" class="hover:text-white">Student Login</a></li>
              <li><a href="${rootPrefix}student/dashboard.html" class="hover:text-white">Student Dashboard</a></li>
              <li><a href="${rootPrefix}student/test-series.html" class="hover:text-white">Mock Test Series</a></li>
              <li><a href="${rootPrefix}admin/admin-login.html" class="hover:text-white">Admin Login</a></li>
            </ul>
          </div>
          <div>
            <h4 class="text-white font-bold mb-3 text-sm">Demo Credentials</h4>
            <div class="space-y-2 text-xs text-slate-400">
              <div class="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
                <div class="text-indigo-400 font-bold">Student</div>
                <div>aarav@demo.in / password123</div>
              </div>
              <div class="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
                <div class="text-amber-400 font-bold">Admin</div>
                <div>admin@edutech.in / Admin@123</div>
              </div>
            </div>
          </div>
        </div>
        <div class="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
          © 2026 StudyWallah EduTech Platform. Ready to deploy & customize.
        </div>
      </footer>`;
  }

  function renderStudentSidebar(activeKey) {
    const user = window.Store.getCurrentUser() || { name: 'Guest Student', email: 'Sign in to sync' };
    const items = [
      { key: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', href: 'dashboard.html' },
      { key: 'my-courses', label: 'My Courses', icon: 'book-open', href: 'my-courses.html' },
      { key: 'classroom', label: 'Classroom', icon: 'play-circle', href: 'classroom.html' },
      { key: 'assignments', label: 'Assignments', icon: 'clipboard-list', href: 'assignments.html' },
      { key: 'test-series', label: 'Test Series', icon: 'timer', href: 'test-series.html' },
      { key: 'my-profile', label: 'My Profile', icon: 'user', href: 'my-profile.html' }
    ];
    const el = document.getElementById('studentSidebar');
    if (!el) return;
    el.innerHTML = `
      <aside class="w-full lg:w-64 shrink-0 bg-white dark:bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 p-4 flex flex-col gap-4">
        <a href="../index.html" class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white font-black flex items-center justify-center">SW</div>
          <div>
            <div class="font-extrabold text-sm">Study<span class="text-indigo-600">Wallah</span></div>
            <div class="text-[10px] text-slate-500 uppercase font-semibold">Student Portal</div>
          </div>
        </a>
        <div class="bg-slate-50 dark:bg-slate-800/70 rounded-2xl p-3 flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-indigo-600 text-white font-black flex items-center justify-center text-sm">${user.name.split(' ').map(s=>s[0]).join('').slice(0,2)}</div>
          <div class="min-w-0">
            <div class="font-bold text-sm truncate">${user.name}</div>
            <div class="text-[11px] text-slate-500 truncate">${user.email}</div>
          </div>
        </div>
        <nav class="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
          ${items.map(i => `<a href="${i.href}" class="sidebar-link ${activeKey===i.key?'active':''} flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap transition"><i data-lucide="${i.icon}" class="w-4 h-4"></i>${i.label}</a>`).join('')}
        </nav>
        <div class="hidden lg:flex flex-col gap-2 mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
          <button id="sdThemeBtn" class="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"><i data-lucide="moon" class="w-4 h-4"></i>Toggle Dark Mode</button>
          <a href="../pages/courses.html" class="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"><i data-lucide="compass" class="w-4 h-4"></i>Browse Courses</a>
          <button id="sdLogoutBtn" class="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50"><i data-lucide="log-out" class="w-4 h-4"></i>Logout</button>
        </div>
      </aside>`;
    document.getElementById('sdThemeBtn')?.addEventListener('click', toggleTheme);
    document.getElementById('sdLogoutBtn')?.addEventListener('click', () => {
      window.Store.logoutStudent();
      window.location.href = '../auth/login.html';
    });
  }

  function renderAdminSidebar(activeKey) {
    const items = [
      { key: 'dashboard', label: 'Dashboard', icon: 'bar-chart-3', href: 'admin-dashboard.html' },
      { key: 'courses', label: 'Manage Courses', icon: 'book-open', href: 'manage-courses.html' },
      { key: 'teachers', label: 'Manage Teachers', icon: 'graduation-cap', href: 'manage-teachers.html' },
      { key: 'students', label: 'Manage Students', icon: 'users', href: 'manage-students.html' }
    ];
    const el = document.getElementById('adminSidebar');
    if (!el) return;
    el.innerHTML = `
      <aside class="w-full lg:w-64 shrink-0 bg-slate-900 text-slate-200 p-4 flex flex-col gap-4 border-r border-slate-800">
        <a href="../index.html" class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-indigo-600 text-white font-black flex items-center justify-center">SW</div>
          <div>
            <div class="font-extrabold text-sm text-white">StudyWallah</div>
            <div class="text-[10px] text-amber-400 uppercase font-bold tracking-wider">Admin Console</div>
          </div>
        </a>
        <nav class="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
          ${items.map(i => `<a href="${i.href}" class="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition ${activeKey===i.key?'bg-indigo-600 text-white':'text-slate-300 hover:bg-slate-800'}"><i data-lucide="${i.icon}" class="w-4 h-4"></i>${i.label}</a>`).join('')}
        </nav>
        <div class="hidden lg:flex flex-col gap-2 mt-auto pt-4 border-t border-slate-800">
          <a href="../index.html" class="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800"><i data-lucide="external-link" class="w-4 h-4"></i>View Live Site</a>
          <button id="adResetBtn" class="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-amber-400 hover:bg-slate-800"><i data-lucide="rotate-ccw" class="w-4 h-4"></i>Reset Demo Data</button>
          <button id="adLogoutBtn" class="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-slate-800"><i data-lucide="log-out" class="w-4 h-4"></i>Logout</button>
        </div>
      </aside>`;
    document.getElementById('adLogoutBtn')?.addEventListener('click', () => {
      window.Store.logoutAdmin();
      window.location.href = 'admin-login.html';
    });
    document.getElementById('adResetBtn')?.addEventListener('click', () => {
      window.Store.resetDB();
      window.location.reload();
    });
  }

  function requireAdmin() {
    if (!window.Store.isAdmin()) {
      window.location.href = 'admin-login.html';
      return false;
    }
    return true;
  }

  function initRevealAndIcons() {
    if (window.lucide) window.lucide.createIcons();
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    window.addEventListener('scroll', () => {
      const bar = document.getElementById('scrollProgress');
      if (!bar) return;
      const h = document.documentElement;
      bar.style.width = ((h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100) + '%';
    });
  }

  function courseCardHTML(c, rootPrefix = '') {
    const teacher = window.Store.getTeacher(c.teacherId);
    const tName = teacher ? teacher.name : 'Expert Faculty';
    const disc = c.mrp ? Math.round(((c.mrp - c.price) / c.mrp) * 100) : 0;
    return `
      <article class="card-hover bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col">
        <div class="bg-gradient-to-br ${c.color || 'from-indigo-600 to-violet-700'} p-5 text-white">
          <div class="flex items-center justify-between mb-3">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-white/20 backdrop-blur">${c.badge || 'LIVE'}</span>
            <span class="text-xs font-bold flex items-center gap-1"><i data-lucide="star" class="w-3.5 h-3.5 fill-amber-300 text-amber-300"></i>${c.rating || 4.8}</span>
          </div>
          <div class="text-xs opacity-90 font-semibold">${c.category} · ${c.mode}</div>
          <h3 class="text-xl font-black mt-0.5 leading-snug">${c.title}</h3>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between gap-4">
          <div class="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
            <div class="font-semibold flex items-center gap-1.5"><i data-lucide="user-check" class="w-4 h-4 text-indigo-500"></i>${tName}</div>
            <div class="text-xs text-slate-500 flex justify-between"><span>Starts: ${c.start}</span><span>${(c.students||0).toLocaleString('en-IN')} learners</span></div>
          </div>
          <div>
            <div class="flex items-baseline gap-2 mb-3">
              <span class="text-2xl font-black">${c.price === 0 ? 'FREE' : '₹' + Number(c.price).toLocaleString('en-IN')}</span>
              <span class="text-sm text-slate-400 line-through">₹${Number(c.mrp).toLocaleString('en-IN')}</span>
              <span class="text-xs font-extrabold text-emerald-600">${c.price === 0 ? '100% Free' : disc + '% OFF'}</span>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <a href="${rootPrefix}pages/course-details.html?id=${c.id}" class="py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-center text-xs font-bold hover:border-indigo-500 hover:text-indigo-600 transition">Explore</a>
              <a href="${rootPrefix}payment/checkout.html?course=${c.id}" class="py-2.5 rounded-xl bg-indigo-600 text-white text-center text-xs font-bold hover:bg-indigo-500 transition shadow-sm">${c.price === 0 ? 'Join Free' : 'Buy Now'}</a>
            </div>
          </div>
        </div>
      </article>`;
  }

  applyTheme();
  return {
    toggleTheme, toast,
    renderPublicHeader, renderPublicFooter,
    renderStudentSidebar, renderAdminSidebar,
    requireAdmin, initRevealAndIcons, courseCardHTML
  };
})();
