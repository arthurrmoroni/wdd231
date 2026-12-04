// Restaurants page: fetch, filter, sort and display every restaurant.

import './nav.mjs';
import { getRestaurants } from './data.mjs';
import { renderCards, handleCardClicks } from './cards.mjs';
import { getFavorites, getFilters, saveFilters } from './storage.mjs';

const list = document.querySelector('#restaurant-list');
const count = document.querySelector('#results-count');
const filtersForm = document.querySelector('#filters');
const areaSelect = document.querySelector('#area');
const priceSelect = document.querySelector('#price');
const sortSelect = document.querySelector('#sort');
const favoritesOnly = document.querySelector('#favorites-only');
const clearButton = document.querySelector('#clear-filters');

const DEFAULT_FILTERS = { area: 'all', price: 'all', sort: 'name', favoritesOnly: false };

let restaurants = [];

// Builds the area options with how many places each area has.
function fillAreaOptions() {
  const totals = restaurants.reduce((acc, restaurant) => {
    acc[restaurant.area] = (acc[restaurant.area] ?? 0) + 1;
    return acc;
  }, {});

  Object.keys(totals)
    .sort()
    .forEach((area) => {
      const option = document.createElement('option');
      option.value = area;
      option.textContent = `${area} (${totals[area]})`;
      areaSelect.append(option);
    });
}

function readFilters() {
  return {
    area: areaSelect.value,
    price: priceSelect.value,
    sort: sortSelect.value,
    favoritesOnly: favoritesOnly.checked
  };
}

function setFilters(filters) {
  areaSelect.value = filters.area;
  priceSelect.value = filters.price;
  sortSelect.value = filters.sort;
  favoritesOnly.checked = filters.favoritesOnly;

  // An area saved earlier may not exist anymore.
  if (!areaSelect.value) {
    areaSelect.value = 'all';
  }
}

function sortRestaurants(items, sort) {
  const sorted = [...items];
  if (sort === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
  } else if (sort === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
  } else {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }
  return sorted;
}

function showRestaurants() {
  const filters = readFilters();
  const favorites = getFavorites();
  saveFilters(filters);

  const matches = restaurants.filter((restaurant) =>
    (filters.area === 'all' || restaurant.area === filters.area)
    && (filters.price === 'all' || restaurant.price === Number(filters.price))
    && (!filters.favoritesOnly || favorites.includes(restaurant.id)));

  count.textContent = `Showing ${matches.length} of ${restaurants.length} restaurants`;

  if (matches.length === 0) {
    list.innerHTML = filters.favoritesOnly && favorites.length === 0
      ? '<p class="status-message">You have no favorites yet. Tap the heart on a restaurant to save it.</p>'
      : '<p class="status-message">No restaurants match these filters. Try another area or price.</p>';
    list.removeAttribute('aria-busy');
    return;
  }

  renderCards(list, sortRestaurants(matches, filters.sort), 2, 3);
}

async function init() {
  const data = await getRestaurants();

  if (!data) {
    count.textContent = '';
    list.innerHTML = '<p class="status-message error">Sorry, the restaurant list could not be loaded. Please refresh the page or try again later.</p>';
    list.removeAttribute('aria-busy');
    return;
  }

  restaurants = data;
  fillAreaOptions();
  setFilters({ ...DEFAULT_FILTERS, ...getFilters() });
  showRestaurants();

  filtersForm.addEventListener('change', showRestaurants);
  filtersForm.addEventListener('submit', (event) => event.preventDefault());
  clearButton.addEventListener('click', () => {
    setFilters(DEFAULT_FILTERS);
    showRestaurants();
  });

  // With "Favorites only" on, removing a favorite should update the list.
  handleCardClicks(list, restaurants, () => {
    if (favoritesOnly.checked) {
      showRestaurants();
    }
  });
}

init();
