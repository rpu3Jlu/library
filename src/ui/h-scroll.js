import { ICONS } from '../core/icons.js';
import { escapeHtml as esc } from '../core/html.js';
import { t } from '../i18n/index.js';

/**
 * Горизонтальная лента (жанры, полки с книгами):
 *  - колесо мыши крутит ленту вбок, пока ей есть куда ехать, потом отдаёт прокрутку странице;
 *  - мышью можно тянуть ленту; на телефоне работает обычный свайп;
 *  - стрелки «назад/вперёд» и затухание краёв показывают, что есть ещё карточки.
 * Ожидаемая разметка: .hs > (.hs-track + [data-hs="prev"] + [data-hs="next"])
 */
export function enhanceHScroll(root) {
  const track = root && root.querySelector('.hs-track');
  if (!track || track.dataset.hsReady) return;
  track.dataset.hsReady = '1';
  const prev = root.querySelector('[data-hs="prev"]');
  const next = root.querySelector('[data-hs="next"]');

  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const atStart = track.scrollLeft <= 2;
    const atEnd = track.scrollLeft >= max - 2;
    root.classList.toggle('can-left', max > 2 && !atStart);
    root.classList.toggle('can-right', max > 2 && !atEnd);
    if (prev) prev.disabled = atStart;
    if (next) next.disabled = atEnd || max <= 2;
  };
  track.addEventListener('scroll', update, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(track);
  window.addEventListener('load', update);
  update();

  // Привязка к карточкам (scroll-snap) мешает плавной прокрутке колесом — на время прокрутки отключаем её.
  let snapTimer = null;
  const pauseSnap = () => {
    track.style.scrollSnapType = 'none';
    clearTimeout(snapTimer);
    snapTimer = setTimeout(() => {
      track.style.scrollSnapType = '';
    }, 220);
  };

  track.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; // тачпад уже листает вбок
      const max = track.scrollWidth - track.clientWidth;
      if (max <= 2) return;
      const forward = e.deltaY > 0;
      if ((forward && track.scrollLeft >= max - 1) || (!forward && track.scrollLeft <= 1)) return;
      e.preventDefault();
      pauseSnap();
      const delta = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
      track.scrollLeft += delta * 1.15;
    },
    { passive: false },
  );

  // Перетаскивание мышью. Касания не трогаем — у них нативная прокрутка.
  let drag = null;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: false, id: e.pointerId };
  });
  track.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true;
      try {
        track.setPointerCapture(drag.id);
      } catch {
        /* захват указателя не критичен: лента всё равно едет за мышью */
      }
      track.classList.add('dragging');
      track.style.scrollSnapType = 'none';
    }
    if (drag.moved) track.scrollLeft = drag.left - dx;
  });
  const endDrag = () => {
    if (!drag) return;
    const moved = drag.moved;
    drag = null;
    track.classList.remove('dragging');
    track.style.scrollSnapType = '';
    if (moved) {
      track.dataset.justDragged = '1';
      setTimeout(() => {
        delete track.dataset.justDragged;
      }, 60);
    }
  };
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  // После перетаскивания браузер шлёт click — гасим его, чтобы не открыть карточку случайно.
  track.addEventListener(
    'click',
    (e) => {
      if (track.dataset.justDragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
  track.addEventListener('dragstart', (e) => e.preventDefault());

  const step = (dir) =>
    track.scrollBy({ left: dir * Math.max(240, track.clientWidth * 0.8), behavior: 'smooth' });
  if (prev) prev.addEventListener('click', () => step(-1));
  if (next) next.addEventListener('click', () => step(1));
}

/** Стрелки ленты: подпись для скринридера словами, а не символом «←». */
export const hsButtons = (dir) =>
  `<button type="button" class="hs-btn" data-hs="${dir}" aria-label="${esc(t('hs.' + dir))}">${dir === 'prev' ? ICONS.chevL : ICONS.chevR}</button>`;
