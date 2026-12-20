/* PetLinkUp — Veterinarian Dashboard Interactions */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('availability-form');
  const tableBody = document.querySelector('#availability-table tbody');
  const validation = window.PetLinkUpValidation;

  if (form && tableBody && validation) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const day = document.getElementById('slot-day').value;
      const start = document.getElementById('slot-start').value;
      const end = document.getElementById('slot-end').value;
      validation.clearError('slot-day-error');
      validation.clearError('slot-start-error');
      validation.clearError('slot-end-error');
      let ok = true;
      if (!day) { validation.showError('slot-day-error', 'Select a day.'); ok = false; }
      if (!start) { validation.showError('slot-start-error', 'Select start time.'); ok = false; }
      if (!end) { validation.showError('slot-end-error', 'Select end time.'); ok = false; }
      if (!ok) return;

      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${day}</td><td>${start}</td><td>${end}</td><td><button class="btn btn-danger btn-small" type="button" data-action="remove-slot">Remove</button></td>`;
      tableBody.appendChild(tr);
      const msg = document.getElementById('availability-message');
      if (msg) {
        msg.className = 'alert alert-success';
        msg.textContent = 'Availability slot added (demo).';
        msg.hidden = false;
      }
      form.reset();
    });
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="remove-slot"]');
    if (btn) btn.closest('tr')?.remove();
  });
});
