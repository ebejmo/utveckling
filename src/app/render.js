import { getAppRoot } from './dom.js';
import { state } from './state.js';

export function render() {
  const root = getAppRoot();

  root.innerHTML = `
    <main>
      <h1>JS Sandbox</h1>
      <p>Counter: <strong id="count">${state.count}</strong></p>

      <div class="actions">
        <button id="dec">-</button>
        <button id="inc">+</button>
      </div>
    </main>
  `;
}
