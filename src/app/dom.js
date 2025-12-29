export function getAppRoot() {
  const el = document.querySelector('#app');
  if (!el) throw new Error('#app not found');
  return el;
}
