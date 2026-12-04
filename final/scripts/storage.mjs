// Everything the site keeps in localStorage lives here.

const FAVORITES_KEY = 'porto-plates-favorites';
const FILTERS_KEY = 'porto-plates-filters';
const SUGGESTIONS_KEY = 'porto-plates-suggestions';

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked; the site still works without it.
  }
}

export function getFavorites() {
  return read(FAVORITES_KEY, []);
}

export function toggleFavorite(id) {
  const favorites = getFavorites();
  const updated = favorites.includes(id)
    ? favorites.filter((favoriteId) => favoriteId !== id)
    : [...favorites, id];

  write(FAVORITES_KEY, updated);
  return updated.includes(id);
}

export function getFilters() {
  return read(FILTERS_KEY, null);
}

export function saveFilters(filters) {
  write(FILTERS_KEY, filters);
}

// Counts each suggestion once, even if the thank-you page is reloaded.
export function recordSuggestion(timestamp) {
  const data = read(SUGGESTIONS_KEY, { count: 0, last: '' });

  if (timestamp && timestamp !== data.last) {
    data.count += 1;
    data.last = timestamp;
    write(SUGGESTIONS_KEY, data);
  }

  return data.count;
}
