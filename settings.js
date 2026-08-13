/* ==========================================================================
   StudyFlow — settings.js
   Theme tile selection (works with the dark-mode toggle in main.js),
   save-preference feedback, and logout confirmation.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Highlight the correct theme tile on load
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  document.querySelectorAll('.theme-option').forEach((el) => {
    el.classList.toggle('selected', el.dataset.theme === current);
  });

  document.querySelectorAll('.theme-option').forEach((el) => {
    el.addEventListener('click', () => setTheme(el.dataset.theme));
    el.setAttribute('tabindex', '0');
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
  });

  const saveBtn = document.getElementById('save-settings');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      showToast('Settings saved successfully.', 'success');
    });
  }

  document.querySelectorAll('[data-logout]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast('Logging out...', 'success');
      setTimeout(() => { window.location.href = 'index.html'; }, 600);
    });
  });
});
