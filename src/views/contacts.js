/** Контакты внизу каждой страницы: адреса, ссылки на карты и плавный переход к блоку из меню. */
import { $, $$ } from '../core/dom.js';
import { escapeHtml as esc } from '../core/html.js';
import { ICONS } from '../core/icons.js';
import { t, onLangChange } from '../i18n/index.js';

const MAPS = {
  spb: 'Санкт-Петербург, Университетская набережная, 7-9',
  tas: 'Ташкент, улица Шахрисабз, 16',
};
const SETTLE_MS = 4000;

/**
 * Ссылки на карты вместо встроенной карты: iframe Google Maps весит мегабайты и тянет сторонние
 * скрипты на каждую страницу сайта, а адрес нужен немногим.
 */
function renderMapLinks() {
  $$('[data-map]').forEach((node) => {
    const q = encodeURIComponent(MAPS[node.dataset.map]);
    node.innerHTML =
      `<a class="map-link" href="https://yandex.ru/maps/?text=${q}" target="_blank" rel="noopener noreferrer">${esc(t('map.y'))}${ICONS.external}</a>` +
      `<a class="map-link" href="https://www.google.com/maps/search/?api=1&amp;query=${q}" target="_blank" rel="noopener noreferrer">${esc(t('map.g'))}${ICONS.external}</a>`;
  });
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
  renderMapLinks();
  onLangChange(renderMapLinks);
}
