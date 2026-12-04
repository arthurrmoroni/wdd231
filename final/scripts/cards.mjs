// Builds restaurant cards and handles the buttons inside them.

import { getFavorites, toggleFavorite } from './storage.mjs';
import { openRestaurantModal } from './modal.mjs';
import { priceLabel, imageAttributes } from './format.mjs';

function restaurantCard(restaurant, headingLevel, isFavorite, loading) {
  const { id, name, area, type, dish, price, image } = restaurant;

  return `
    <article class="card">
      <img ${imageAttributes(image)} alt="${dish} illustration" loading="${loading}">
      <div class="card-body">
        <div class="card-top">
          <h${headingLevel}>${name}</h${headingLevel}>
          <button class="fav-button" type="button" data-action="favorite" data-id="${id}"
            aria-pressed="${isFavorite}" aria-label="Save ${name} to favorites">${isFavorite ? '♥' : '♡'}</button>
        </div>
        <dl class="details-list">
          <div><dt>Area</dt><dd>${area}</dd></div>
          <div><dt>Signature dish</dt><dd>${dish}</dd></div>
          <div><dt>Type</dt><dd>${type}</dd></div>
          <div><dt>Price</dt><dd>${priceLabel(price)}</dd></div>
        </dl>
        <button class="button" type="button" data-action="details" data-id="${id}">
          View details<span class="visually-hidden"> about ${name}</span>
        </button>
      </div>
    </article>`;
}

// The first cards can load right away; the rest wait until they are near the screen.
export function renderCards(container, restaurants, headingLevel = 2, eagerCount = 0) {
  const favorites = getFavorites();
  container.innerHTML = restaurants
    .map((restaurant, index) => restaurantCard(
      restaurant,
      headingLevel,
      favorites.includes(restaurant.id),
      index < eagerCount ? 'eager' : 'lazy'
    ))
    .join('');
  container.removeAttribute('aria-busy');
}

// One listener for the whole grid (event delegation).
export function handleCardClicks(container, restaurants, onFavoriteChange) {
  container.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) {
      return;
    }

    const restaurant = restaurants.find((item) => item.id === button.dataset.id);

    if (button.dataset.action === 'details') {
      openRestaurantModal(restaurant, button);
      return;
    }

    const isFavorite = toggleFavorite(restaurant.id);
    button.setAttribute('aria-pressed', String(isFavorite));
    button.textContent = isFavorite ? '♥' : '♡';

    if (onFavoriteChange) {
      onFavoriteChange();
    }
  });
}
