import { $$ } from '../core/dom.js';

/** Блоки .reveal проявляются при прокрутке; при prefers-reduced-motion показываем их сразу. */
let revealObserver = null;
export function observeReveal(root = document) {
  const items = $$('.reveal:not(.in)', root);
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );
  }
  items.forEach((el) => revealObserver.observe(el));
}
