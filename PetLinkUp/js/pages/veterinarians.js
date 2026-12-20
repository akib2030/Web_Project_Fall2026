/* PetLinkUp — Veterinarians Directory & Details */
document.addEventListener('DOMContentLoaded', () => {
  const data = window.PetLinkUpData;
  const helpers = window.PetLinkUpHelpers;
  const validation = window.PetLinkUpValidation;
  if (!data || !helpers) return;

  const vetList = document.getElementById('vet-list');
  if (vetList) {
    const searchInput = document.getElementById('vet-search');
    const specSelect = document.getElementById('vet-specialization');
    const emptyState = document.getElementById('vet-empty-state');
    const resultsCount = document.getElementById('vet-results-count');

    function renderVets() {
      const q = (searchInput?.value || '').trim().toLowerCase();
      const spec = (specSelect?.value || '').trim().toLowerCase();
      const approved = data.veterinarians.filter((v) => v.approvalStatus === 'Approved');
      const filtered = approved.filter((v) => {
        const matchesQ = !q || `${v.fullName} ${v.clinicName} ${v.address}`.toLowerCase().includes(q);
        const matchesS = !spec || v.specialization.toLowerCase() === spec;
        return matchesQ && matchesS;
      });

      vetList.innerHTML = filtered.map((v) => `
        <article class="card vet-card" data-vet-id="${v.id}">
          <img class="card-image card-image-vet" src="${helpers.resolveAsset(v.profileImage)}" alt="Profile photo of ${v.fullName}" width="400" height="300" loading="lazy">
          <div class="card-body">
            <h3 class="card-title">${v.fullName}</h3>
            <p class="card-meta">${v.specialization}</p>
            <p class="card-text">${v.clinicName} &bull; ${v.address}</p>
            <a class="btn btn-secondary" href="veterinarian-details.html?id=${v.id}">View Profile</a>
          </div>
        </article>
      `).join('');

      if (resultsCount) resultsCount.textContent = `Showing ${filtered.length} veterinarian${filtered.length === 1 ? '' : 's'}`;
      if (emptyState) emptyState.hidden = filtered.length > 0;
    }

    renderVets();
    searchInput?.addEventListener('input', renderVets);
    specSelect?.addEventListener('change', renderVets);
  }

  const vetDetail = document.getElementById('vet-detail');
  if (vetDetail) {
    const params = new URLSearchParams(window.location.search);
    const vetId = params.get('id') || 'vet-001';
    const vet = data.veterinarians.find((v) => v.id === vetId) || data.veterinarians[0];
    if (vet) {
      document.getElementById('vet-image').src = helpers.resolveAsset(vet.profileImage);
      document.getElementById('vet-name').textContent = vet.fullName;
      document.getElementById('vet-specialization-value').textContent = vet.specialization;
      document.getElementById('vet-qualifications').textContent = vet.qualifications;
      document.getElementById('vet-clinic').textContent = vet.clinicName;
      document.getElementById('vet-address').textContent = vet.address;
      document.getElementById('vet-phone').textContent = vet.phone;
      document.getElementById('vet-email').textContent = vet.email;
      const availList = document.getElementById('vet-availability');
      if (availList) {
        availList.innerHTML = vet.availability.map((slot) => `<li>${slot}</li>`).join('');
      }
    }

    const user = helpers.getCurrentUser();
    const reqBtn = document.getElementById('request-appointment-button');
    const aptSection = document.getElementById('appointment-section');
    const aptForm = document.getElementById('appointment-form');

    if (reqBtn && user && user.role === 'Adopter' && aptSection) {
      reqBtn.addEventListener('click', (e) => {
        e.preventDefault();
        aptSection.hidden = false;
        aptSection.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (aptForm && validation) {
      aptForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const dateVal = document.getElementById('appointment-date').value;
        const timeVal = document.getElementById('appointment-time').value;
        const reasonVal = document.getElementById('appointment-reason').value.trim();
        let ok = true;
        validation.clearError('appointment-date-error');
        validation.clearError('appointment-time-error');
        validation.clearError('appointment-reason-error');

        if (!dateVal) { validation.showError('appointment-date-error', 'Select a date.'); ok = false; }
        if (!timeVal) { validation.showError('appointment-time-error', 'Select a time.'); ok = false; }
        if (!reasonVal) { validation.showError('appointment-reason-error', 'Enter a reason.'); ok = false; }

        const msgBox = document.getElementById('appointment-form-message');
        if (ok && msgBox) {
          msgBox.className = 'alert alert-success';
          msgBox.textContent = 'Appointment request recorded (Status: Pending, demo only).';
          msgBox.hidden = false;
          aptForm.reset();
        }
      });
    }
  }
});
