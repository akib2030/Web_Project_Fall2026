/* PetLinkUp — Demo Login & Registration Behavior */
document.addEventListener('DOMContentLoaded', () => {
  const helpers = window.PetLinkUpHelpers;
  const validation = window.PetLinkUpValidation;
  const data = window.PetLinkUpData;
  if (!helpers || !validation) return;

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    const showPw = document.getElementById('show-password');
    const pwInput = document.getElementById('login-password');
    showPw?.addEventListener('change', () => {
      if (pwInput) pwInput.type = showPw.checked ? 'text' : 'password';
    });

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const pw = pwInput?.value || '';
      let valid = true;
      validation.clearError('login-email-error');
      validation.clearError('login-password-error');

      if (!validation.isEmail(email)) {
        validation.showError('login-email-error', 'Enter a valid email address.');
        valid = false;
      }
      if (!pw) {
        validation.showError('login-password-error', 'Password is required.');
        valid = false;
      }
      if (!valid) return;

      const matched = (data?.users || []).find((u) => u.email.toLowerCase() === email.toLowerCase()) || {
        id: 'usr-demo',
        fullName: email.split('@')[0] || 'Demo Adopter',
        email,
        role: 'Adopter',
        accountStatus: 'Approved'
      };
      helpers.setCurrentUser(matched);

      const roleRoutes = {
        'Adopter': 'adopter/dashboard.html',
        'Shelter Staff': 'shelter/dashboard.html',
        'Veterinarian': 'vet/dashboard.html',
        'Administrator': 'admin/dashboard.html'
      };
      window.location.href = roleRoutes[matched.role] || 'adopter/dashboard.html';
    });
  }

  const regForm = document.getElementById('register-form');
  if (regForm) {
    const accountType = document.getElementById('account-type');
    const fieldsets = regForm.querySelectorAll('[data-role-fields]');

    function toggleRoleFields() {
      const selected = accountType?.value || '';
      fieldsets.forEach((fs) => {
        fs.hidden = fs.dataset.roleFields !== selected;
      });
    }
    accountType?.addEventListener('change', toggleRoleFields);
    toggleRoleFields();

    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const type = accountType?.value || '';
      const name = document.getElementById('register-full-name').value.trim();
      const email = document.getElementById('register-email').value.trim();
      const phone = document.getElementById('register-phone').value.trim();
      const pw = document.getElementById('register-password').value;
      const cpw = document.getElementById('register-confirm-password').value;

      let valid = true;
      ['account-type-error', 'register-full-name-error', 'register-email-error', 'register-phone-error', 'register-password-error', 'register-confirm-password-error'].forEach((id) => validation.clearError(id));

      if (!type) { validation.showError('account-type-error', 'Select an account type.'); valid = false; }
      if (!name) { validation.showError('register-full-name-error', 'Full name is required.'); valid = false; }
      if (!validation.isEmail(email)) { validation.showError('register-email-error', 'Valid email is required.'); valid = false; }
      if (!phone) { validation.showError('register-phone-error', 'Phone number is required.'); valid = false; }
      if (pw.length < 8) { validation.showError('register-password-error', 'Use at least 8 characters.'); valid = false; }
      if (pw !== cpw) { validation.showError('register-confirm-password-error', 'Passwords do not match.'); valid = false; }

      const successBox = document.getElementById('register-success');
      if (valid && successBox) {
        const needsApproval = type === 'Shelter Staff / Shelter' || type === 'Veterinarian';
        successBox.textContent = needsApproval
          ? 'Demo account created with Pending approval status. No password was saved.'
          : 'Demo Adopter account created. You can now log in.';
        successBox.hidden = false;
        regForm.reset();
        toggleRoleFields();
      }
    });
  }
});
