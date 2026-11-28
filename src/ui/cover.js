/**
 * Обложка книги. Под картинкой всегда лежит заглушка с названием и автором: у многих книг
 * Open Library обложки нет, а битая картинка удаляется (см. watchBrokenCovers) и открывает заглушку.
 */
import { GENRES } from '../config/catalog.js';
import { ICONS } from '../core/icons.js';
import { escapeHtml as esc } from '../core/html.js';
import { genreName, L } from '../i18n/index.js';
import { getCoverUrl } from '../services/open-library/index.js';
import { genreIndex, bookTitle } from './book-view.js';

const PALETTE_SIZE = 6; // в CSS заведено 6 вариантов цвета заглушки: .cv-g0 … .cv-g5

export function coverHtml(b, { size = 'M', hint = '', large = false } = {}) {
  const gi = genreIndex(b, hint);
  const genre = GENRES[gi];
  const cls = gi >= 0 ? `cv-g${gi % PALETTE_SIZE}` : 'cv-gx';
  const label = genre ? genreName(genre) : 'Open Library';
  const icon = ICONS[(genre && genre.icon) || 'book'] || ICONS.book;
  const author = b.source === 'local' ? L(b.author) : b.authors[0] || '';
  const url = b.source === 'ol' ? getCoverUrl(b.coverId, size) : b.cover || null;
  const classes = ['cover', large && 'cover-lg', url && b.source === 'local' && 'cover-real'].filter(Boolean);
  return `<div class="${classes.join(' ')}">
      <div class="cv-ph ${cls}" aria-hidden="true">
        <span class="cv-ph-sec">${icon}${esc(label)}</span>
        <span class="cv-ph-title">${esc(bookTitle(b))}</span>
        <span class="cv-ph-line"></span>
        <span class="cv-ph-author">${esc(author)}</span>
      </div>
      ${url ? `<img class="cv-img" src="${esc(url)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ''}
    </div>`;
}

/**
 * Open Library на отсутствующую обложку иногда отдаёт картинку 1×1 вместо 404.
 * Ловим и ошибку, и такую «пустышку», чтобы под ней показалась заглушка.
 */
export function watchBrokenCovers() {
  const isCover = (el) => el instanceof HTMLImageElement && el.classList.contains('cv-img');
  document.addEventListener(
    'error',
    (e) => {
      if (isCover(e.target)) e.target.remove();
    },
    true,
  );
  document.addEventListener(
    'load',
    (e) => {
      if (isCover(e.target) && e.target.naturalWidth < 10) e.target.remove();
    },
    true,
  );
}
