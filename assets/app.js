import { formatCounter } from './helper.js';
const button = document.querySelector('#counter');
let count = 0;
button.addEventListener('click', () => { button.textContent = formatCounter(++count); });
document.querySelector('#script').textContent = 'JavaScript module loaded ✓';
try {
  const response = await fetch(new URL('../data/version.json', import.meta.url));
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const data = await response.json();
  document.querySelector('#version').textContent = 'Local JSON loaded ✓ · ' + data.version;
} catch (error) {
  document.querySelector('#version').textContent = 'Local JSON failed: ' + error.message;
}
