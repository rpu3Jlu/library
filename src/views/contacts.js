/** Контакты внизу каждой страницы: вкладки городов, карта и плавный переход к блоку из меню. */
import { $, $$ } from '../core/dom.js';

const MAPS = {
  spb: 'Санкт-Петербург, Университетская набережная, 7-9',
  tas: 'Ташкент, улица Шахрисабз, 16',
};
const SETTLE_MS = 4000;

export function setContactsTab(tab) {
  $$('.tabs [role="tab"]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
  $$('[data-panel]').forEach((p) => {
    p.hidden = p.dataset.panel !== tab;
  });
  const q = encodeURIComponent(MAPS[tab]);
  $('#mapFrame').src = `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
  $('#gmapLink').href = `https://www.google.com/maps/search/?api=1&query=${q}`;
  $('#ymapLink').href = `https://yandex.ru/maps/?text=${q}`;
}

let watch = null;

/**
 * Пока страница едет вниз и ещё несколько секунд после, полки с книгами догружаются и меняют высоту.
 * Держим блок контактов на месте, пока пользователь сам не начнёт листать.
 */
export function scrollToContacts() {
  const section = $('#contacts');
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (watch) watch.stop();
  const settle = () => {
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    if (Math.abs(section.getBoundingClientRect().top - offset) > 8) {
      section.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  };
  const observer = 'ResizeObserver' in window ? new ResizeObserver(settle) : null;
  const userEvents = ['wheel', 'touchstart', 'keydown'];
  const stop = () => {
    if (observer) observer.disconnect();
    clearTimeout(timer);
    userEvents.forEach((ev) => window.removeEventListener(ev, stop));
    watch = null;
  };
  const timer = setTimeout(stop, SETTLE_MS);
  if (observer) observer.observe($('#main'));
  userEvents.forEach((ev) => window.addEventListener(ev, stop, { passive: true }));
  if ('onscrollend' in window) window.addEventListener('scrollend', settle, { once: true });
  watch = { stop };
  section.focus({ preventScroll: true });
  section.classList.remove('contacts-flash');
  void section.offsetWidth; // перезапуск CSS-анимации подсветки
  section.classList.add('contacts-flash');
}

export function initContacts() {
  $$('.tabs [role="tab"]').forEach((b) => b.addEventListener('click', () => setContactsTab(b.dataset.tab)));
  setContactsTab('spb');
}
