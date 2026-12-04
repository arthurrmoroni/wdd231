// Small helpers shared by the cards and the dialog.

const PRICE_NAMES = { 1: 'Budget', 2: 'Moderate', 3: 'Special occasion' };

// Visual euro signs are hidden from screen readers; the word is read instead.
export function priceLabel(price) {
  return `<span aria-hidden="true">${'€'.repeat(price)}</span> ${PRICE_NAMES[price]}`;
}

export function priceName(price) {
  return PRICE_NAMES[price] ?? '';
}

// Each dish image has a 400px and a 600px version for sharper phones.
export function imageAttributes(image, sizes = '(min-width: 760px) 360px, calc(100vw - 2rem)') {
  const large = image.replace('.webp', '-600.webp');
  return `src="${image}" srcset="${image} 400w, ${large} 600w" sizes="${sizes}" width="400" height="300"`;
}
