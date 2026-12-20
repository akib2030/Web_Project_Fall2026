/* PetLinkUp — Adopter Dashboard Interactions */
document.addEventListener('DOMContentLoaded', () => {
  const profileForm = document.getElementById('profile-form');
  const validation = window.PetLinkUpValidation;
  if (profileForm && validation) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('profile-full-name').value.trim();
      const email = document.getElementById('profile-email').value.trim();
      validation.clearError('profile-full-name-error');
      validation.clearError('profile-email-error');
      let ok = true;
      if (!name) { validation.showError('profile-full-name-error', 'Name is required.'); ok = false; }
      if (!validation.isEmail(email)) { validation.showError('profile-email-error', 'Valid email is required.'); ok = false; }
      const box = document.getElementById('profile-success');
      if (ok && box) box.hidden = false;
    });
  }

  document.querySelectorAll('[data-action="cancel-appointment"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = btn.closest('tr');
      const badge = row?.querySelector('.badge');
      if (badge) {
        badge.className = 'badge badge-rejected';
        badge.textContent = 'Cancelled';
      }
      btn.disabled = true;
    });
  });
});
