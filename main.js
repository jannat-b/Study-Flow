/* ==========================================================================
   StudyFlow — main.js
   Shared behaviour loaded on every internal page: mobile sidebar, dark mode,
   toast notifications, and small helpers other scripts rely on.
   ========================================================================== */

/* Apply saved theme as early as possible to avoid a flash of the wrong theme */
(function applyStoredTheme() {
  const saved = localStorage.getItem('studyflow-theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  initMobileSidebar();
  initDarkModeToggles();
  initUserMenuStub();
});

/* ---------- Mobile sidebar (hamburger drawer) ---------- */
function initMobileSidebar() {
  const hamburger = document.querySelector('.hamburger-btn');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  if (!hamburger || !sidebar || !overlay) return;

  const open = () => {
    sidebar.classList.add('open');
    overlay.classList.add('show');
    hamburger.setAttribute('aria-expanded', 'true');
  };
  const close = () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
    hamburger.setAttribute('aria-expanded', 'false');
  };

  hamburger.addEventListener('click', () => {
    sidebar.classList.contains('open') ? close() : open();
  });
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
  // Close drawer after choosing a link on mobile
  sidebar.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', close);
  });
}

/* ---------- Dark mode ---------- */
function initDarkModeToggles() {
  const toggles = document.querySelectorAll('[data-theme-toggle]');
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  toggles.forEach((t) => { t.checked = isDark; });

  toggles.forEach((toggle) => {
    toggle.addEventListener('change', () => {
      const dark = toggle.checked;
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      localStorage.setItem('studyflow-theme', dark ? 'dark' : 'light');
      // Keep every toggle on the current page (if more than one) in sync
      toggles.forEach((t) => { t.checked = dark; });
    });
  });
}

/* Theme option cards used on settings.html (light/dark preview tiles) */
function setTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode);
  localStorage.setItem('studyflow-theme', mode);
  document.querySelectorAll('[data-theme-toggle]').forEach((t) => { t.checked = mode === 'dark'; });
  document.querySelectorAll('.theme-option').forEach((el) => {
    el.classList.toggle('selected', el.dataset.theme === mode);
  });
}

/* ---------- Notification / user menu stub (visual only, no backend) ---------- */
function initUserMenuStub() {
  const notifBtn = document.querySelector('[data-notif-btn]');
  if (notifBtn) {
    notifBtn.addEventListener('click', () => {
      showToast('You are all caught up — no new notifications.', 'success');
    });
  }
}

/* ---------- Toast helper (used across pages) ---------- */
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon = type === 'success' ? 'fa-circle-check' : type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-info';
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 200ms ease';
    setTimeout(() => toast.remove(), 220);
  }, 2800);
}

/* ---------- Simple modal helpers reused by planner/calendar/assignments/profile ---------- */
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('show');
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('show');
}
document.addEventListener('click', (e) => {
  if (e.target.classList && e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('show');
  }
});
