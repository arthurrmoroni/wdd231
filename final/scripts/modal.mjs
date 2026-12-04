// Accessible restaurant details dialog built on the native <dialog> element.

import { priceLabel, imageAttributes } from './format.mjs';

let lastTrigger = null;

function getDialog() {
  const dialog = document.querySelector('#restaurant-dialog');

  if (!dialog.dataset.ready) {
    dialog.setAttribute('aria-labelledby', 'dialog-title');

    // Click on the dark backdrop closes the dialog.
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    // Return focus to the button that opened it (Esc also triggers "close").
    dialog.addEventListener('close', () => {
      if (lastTrigger) {
        lastTrigger.focus();
      }
    });

    dialog.dataset.ready = 'true';
  }

  return dialog;
}

export function openRestaurantModal(restaurant, trigger) {
  const dialog = getDialog();
  const { name, area, address, type, dish, price, image, description, tip } = restaurant;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${address}, Porto`)}`;

  dialog.innerHTML = `
    <button class="modal-close" type="button" aria-label="Close details" autofocus>✕</button>
    <img ${imageAttributes(image, '(min-width: 640px) 576px, calc(100vw - 2rem)')} alt="${dish} illustration">
    <div class="modal-body">
      <h2 id="dialog-title">${name}</h2>
      <p>${description}</p>
      <dl class="details-list">
        <div><dt>Signature dish</dt><dd>${dish}</dd></div>
        <div><dt>Area</dt><dd>${area}</dd></div>
        <div><dt>Address</dt><dd>${address}</dd></div>
        <div><dt>Type</dt><dd>${type}</dd></div>
        <div><dt>Price</dt><dd>${priceLabel(price)}</dd></div>
      </dl>
      <p class="tip"><strong>Local tip:</strong> ${tip}</p>
      <a class="button" href="${mapUrl}" target="_blank" rel="noopener">Open in Google Maps<span class="visually-hidden"> (opens in a new tab)</span></a>
    </div>`;

  dialog.querySelector('.modal-close').addEventListener('click', () => dialog.close());

  lastTrigger = trigger;
  dialog.showModal();
}
