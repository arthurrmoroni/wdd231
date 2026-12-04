// Fetches the restaurant list from the local JSON file.

const DATA_URL = 'data/restaurants.json';

export async function getRestaurants() {
  try {
    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const restaurants = await response.json();
    return restaurants;
  } catch (error) {
    console.error('Could not load the restaurant data:', error);
    return null;
  }
}
