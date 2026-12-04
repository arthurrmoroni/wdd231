// Form action page: shows the data sent from the suggest form.

import './nav.mjs';
import { priceName } from './format.mjs';
import { recordSuggestion } from './storage.mjs';

const params = new URLSearchParams(window.location.search);
const submission = document.querySelector('#submission');
const countMessage = document.querySelector('#suggestion-count');

function formatDate(value) {
  const date = new Date(value);
  return value && !Number.isNaN(date.getTime())
    ? date.toLocaleString('en-GB', { dateStyle: 'long', timeStyle: 'short' })
    : '';
}

const fields = [
  ['Your name', params.get('firstName')],
  ['Email', params.get('email')],
  ['Restaurant', params.get('restaurant')],
  ['Area', params.get('area')],
  ['Signature dish', params.get('dish')],
  ['Price range', priceName(params.get('price'))],
  ['Why it belongs in the guide', params.get('reason')],
  ['Eaten there recently', params.get('visited') ? 'Yes' : 'No'],
  ['Sent on', formatDate(params.get('timestamp'))]
];

fields.forEach(([label, value]) => {
  const term = document.createElement('dt');
  term.textContent = label;

  const detail = document.createElement('dd');
  detail.textContent = value || '—'; // textContent never runs markup from the URL

  submission.append(term, detail);
});

const total = recordSuggestion(params.get('timestamp'));
countMessage.textContent = total > 0
  ? `You have sent ${total} suggestion${total === 1 ? '' : 's'} from this device. Thank you for helping the guide grow!`
  : 'No suggestion was received. Use the form to tell us about a place.';
