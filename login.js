/* ==========================================================================
   StudyFlow — login.js
   Client-side validation for the login form. No real authentication —
   valid input simply navigates to the dashboard.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  const emailField = document.getElementById('email');
  const passwordField = document.getElementById('password');
  const toggleBtn = document.getElementById('toggle-password');
  const googleBtn = document.getElementById('google-login');

  if (toggleBtn && passwordField) {
    toggleBtn.addEventListener('click', () => {
      const isPassword = passwordField.type === 'password';
      passwordField.type = isPassword ? 'text' : 'password';
      toggleBtn.innerHTML = isPassword
        ? '<i class="fa-solid fa-eye-slash"></i>'
        : '<i class="fa-solid fa-eye"></i>';
      toggleBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      valid = validateField(emailField, (v) => v.trim().length > 0, 'Enter your email address.') && valid;
      if (emailField.value.trim().length > 0) {
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value.trim());
        valid = validateField(emailField, () => emailOk, 'Enter a valid email address.') && valid;
      }
      valid = validateField(passwordField, (v) => v.trim().length > 0, 'Enter your password.') && valid;

      if (!valid) return;

      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Signing in...';

      // Demo only — no backend. Simulate a short delay then go to the dashboard.
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 500);
    });
  }

  if (googleBtn) {
    googleBtn.addEventListener('click', () => {
      googleBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Connecting...';
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 500);
    });
  }

  function validateField(field, testFn, message) {
    const wrapper = field.closest('.field');
    const errorEl = wrapper.querySelector('.field-error');
    const ok = testFn(field.value);
    wrapper.classList.toggle('has-error', !ok);
    if (errorEl) errorEl.textContent = message;
    return ok;
  }

  // Clear error state as the user types
  [emailField, passwordField].forEach((f) => {
    if (!f) return;
    f.addEventListener('input', () => f.closest('.field').classList.remove('has-error'));
  });
});
