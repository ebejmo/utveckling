import { state } from './state.js';
import { render } from './render.js';

export function initApp() {
  render();
  bindEvents();
}

function bindEvents() {
  document.addEventListener('click', (e) => {
    const t = e.target;

    if (t?.id === 'inc') {
      state.count += 1;
      render();
    }

    if (t?.id === 'dec') {
      state.count -= 1;
      render();
    }
  });
}
