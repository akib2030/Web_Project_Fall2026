/* PetLinkUp — Browse Pets & Pet Details Behavior */
document.addEventListener('DOMContentLoaded', () => {
  const data = window.PetLinkUpData;
  const helpers = window.PetLinkUpHelpers;
  const validation = window.PetLinkUpValidation;
  if (!data || !helpers) return;

  const petList = document.getElementById('pet-list');
  if (petList) {
    const searchInput = document.getElementById('pet-search');
    const speciesSelect = document.getElementById('pet-species');
    const breedSelect = document.getElementById('pet-breed');
    const clearBtn = document.getElementById('clear-filters');
    const emptyState = document.getElementById('pet-empty-state');
    const resultsCount = document.getElementById('pet-results-count');

    function renderPets() {
      const q = (searchInput?.value || '').trim().toLowerCase();
      const species = (speciesSelect?.value || '').trim().toLowerCase();
      const breed = (breedSelect?.value || '').trim().toLowerCase();

      const filtered = data.pets.filter((pet) => {
        const matchesQ = !q || `${pet.name} ${pet.breed} ${pet.species} ${pet.description}`.toLowerCase().includes(q);
        const matchesS = !species || pet.species.toLowerCase() === species;
        const matchesB = !breed || pet.breed.toLowerCase().includes(breed);
        return matchesQ && matchesS && matchesB;
      });

      petList.innerHTML = filtered.map((pet) => `
        <article class="card pet-card" data-pet-id="${pet.id}">
          <img class="card-image" src="${helpers.resolveAsset(pet.image)}" alt="Photo of ${pet.name}, a ${pet.breed}" width="400" height="300" loading="lazy">
          <div class="card-body">
            <h3 class="card-title">${pet.name}</h3>
            <p class="card-meta">${pet.species} &bull; ${pet.breed} &bull; ${pet.age}</p>
            <span class="badge ${helpers.badgeClassForStatus(pet.availabilityStatus)}">${pet.availabilityStatus}</span>
            <a class="btn btn-secondary" href="pet-details.html?id=${pet.id}">View Details</a>
          </div>
        </article>
      `).join('');

      if (resultsCount) {
        resultsCount.textContent = `Showing ${filtered.length} pet${filtered.length === 1 ? '' : 's'}`;
      }
      if (emptyState) emptyState.hidden = filtered.length > 0;
    }

    renderPets();
    searchInput?.addEventListener('input', renderPets);
    speciesSelect?.addEventListener('change', renderPets);
    breedSelect?.addEventListener('change', renderPets);
    clearBtn?.addEventListener('click', () => {
      setTimeout(renderPets, 0);
    });
  }

  const petDetail = document.getElementById('pet-detail');
  if (petDetail) {
    const params = new URLSearchParams(window.location.search);
    const petId = params.get('id') || 'pet-001';
    const pet = data.pets.find((p) => p.id === petId) || data.pets[0];
    const notFound = document.getElementById('pet-not-found');

    if (!pet) {
      petDetail.hidden = true;
      if (notFound) notFound.hidden = false;
      return;
    }

    document.getElementById('pet-image').src = helpers.resolveAsset(pet.image);
    document.getElementById('pet-name').textContent = pet.name;
    document.getElementById('pet-availability').innerHTML = `<span class="badge ${helpers.badgeClassForStatus(pet.availabilityStatus)}">${pet.availabilityStatus}</span>`;
    document.getElementById('pet-species-value').textContent = pet.species;
    document.getElementById('pet-breed-value').textContent = pet.breed;
    document.getElementById('pet-age-value').textContent = pet.age;
    document.getElementById('pet-gender-value').textContent = pet.gender;
    document.getElementById('pet-size-value').textContent = pet.size;
    document.getElementById('pet-health-value').textContent = pet.healthStatus;
    document.getElementById('pet-description').textContent = pet.description;
    document.getElementById('pet-shelter').textContent = pet.shelterName || 'Happy Tails Shelter';

    const user = helpers.getCurrentUser();
    const applyBtn = document.getElementById('apply-button');
    const appSection = document.getElementById('application-section');
    const appForm = document.getElementById('adoption-form');

    if (applyBtn && user && user.role === 'Adopter' && appSection) {
      applyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        appSection.hidden = false;
        appSection.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (appForm && validation) {
      appForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = document.getElementById('application-message').value.trim();
        const agreed = document.getElementById('application-agree').checked;
        let valid = true;
        validation.clearError('application-message-error');
        validation.clearError('application-agree-error');

        if (!msg) {
          validation.showError('application-message-error', 'Please enter a short message.');
          valid = false;
        }
        if (!agreed) {
          validation.showError('application-agree-error', 'Please confirm the information.');
          valid = false;
        }
        const statusBox = document.getElementById('adoption-form-message');
        if (valid && statusBox) {
          statusBox.className = 'alert alert-success';
          statusBox.textContent = `Application submitted for ${pet.name} (Status: Pending, demo only).`;
          statusBox.hidden = false;
          appForm.reset();
        }
      });
    }
  }
});
