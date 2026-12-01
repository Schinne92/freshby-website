/** Linie und Glas unter dem Kopf, sobald gescrollt wird. Gilt für alle Seiten. */
export function initHeader(): void {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const update = () => header.classList.toggle('scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
}
