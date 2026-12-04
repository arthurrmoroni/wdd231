// Home page: random featured restaurants and the favorites summary.

import './nav.mjs';
import { getRestaurants } from './data.mjs';
import { renderCards, handleCardClicks } from './cards.mjs';
import { getFavorites } from './storage.mjs';

const spotlight = document.querySelector('#spotlight');
const summary = document.querySelector('#favorites-summary');

// Fisher–Yates shuffle on a copy, then keep the first items.
function pickRandom(list, count) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function showFavoritesSummary(restaurants) {
  const favorites = getFavorites();
  const names = restaurants
    .filter((restaurant) => favorites.includes(restaurant.id))
    .map((restaurant) => restaurant.name);

  summary.textContent = names.length
    ? `Your saved favorites (${names.length}): ${names.join(', ')}.`
    : 'Tip: tap the heart on any restaurant to save it. Your favorites stay on this device.';
}

async function init() {
  const restaurants = await getRestaurants();

  if (!restaurants) {
    spotlight.innerHTML = '<p class="status-message error">Sorry, the featured restaurants could not be loaded. Please try again later.</p>';
    spotlight.removeAttribute('aria-busy');
    return;
  }

  renderCards(spotlight, pickRandom(restaurants, 3), 3);
  handleCardClicks(spotlight, restaurants, () => showFavoritesSummary(restaurants));
  showFavoritesSummary(restaurants);
}

init();
