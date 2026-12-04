// Suggest page: hidden timestamp and a live character counter.

import './nav.mjs';

const form = document.querySelector('.suggest-form');
const timestamp = document.querySelector('#timestamp');
const reason = document.querySelector('#reason');
const counter = document.querySelector('#reason-count');

function updateCounter() {
  counter.textContent = `${reason.value.length} / ${reason.maxLength} characters`;
}

reason.addEventListener('input', updateCounter);
updateCounter();

// Set the time when the form is actually sent.
form.addEventListener('submit', () => {
  timestamp.value = new Date().toISOString();
});
