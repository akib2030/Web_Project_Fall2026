/* PetLinkUp — Homepage Dynamic Hydration */
document.addEventListener('DOMContentLoaded', () => {
  const data = window.PetLinkUpData;
  const helpers = window.PetLinkUpHelpers;
  if (!data || !helpers) return;

  const heroImg = document.querySelector('.hero-image');
  if (heroImg) {
    heroImg.src = helpers.resolveAsset('assets/images/general/hero-pet.jpg');
  }

  const featuredContainer = document.getElementById('featured-pets');
  if (featuredContainer && Array.isArray(data.pets)) {
    const featured = data.pets.slice(0, 3);
    featuredContainer.innerHTML = featured.map((pet) => `
      <article class="card pet-card" data-pet-id="${pet.id}">
        <img class="card-image" src="${helpers.resolveAsset(pet.image)}" alt="Photo of ${pet.name}, a ${pet.breed} ${pet.species.toLowerCase()}" width="400" height="300" loading="lazy">
        <div class="card-body">
          <h3 class="card-title">${pet.name}</h3>
          <p class="card-meta">${pet.species} &bull; ${pet.breed} &bull; ${pet.age}</p>
          <span class="badge ${helpers.badgeClassForStatus(pet.availabilityStatus)}">${pet.availabilityStatus}</span>
          <a class="btn btn-secondary" href="pages/pet-details.html?id=${pet.id}">View Details</a>
        </div>
      </article>
    `).join('');
  }

  const articleImgs = document.querySelectorAll('.article-card .card-image');
  if (articleImgs[0] && data.articles[0]) {
    articleImgs[0].src = helpers.resolveAsset(data.articles[0].image);
  }
  if (articleImgs[1] && data.articles[1]) {
    articleImgs[1].src = helpers.resolveAsset(data.articles[1].image);
  }
});
