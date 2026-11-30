/**
 * Обложка книги. Под картинкой всегда лежит заглушка с названием и автором: у многих книг
 * Open Library обложки нет, а битая картинка удаляется (см. watchBrokenCovers) и открывает заглушку.
 */
import { escapeHtml as esc } from '../core/html.js';
import { L } from '../i18n/index.js';
import { getCoverUrl } from '../services/open-library/index.js';
import { getArchiveCoverUrl } from '../services/internet-archive/index.js';
import { genreIndex, bookTitle } from './book-view.js';

// Цвет переплёта по разделу (порядок как в config/catalog.js); видно на корешке и на заглушке без снимка.
const BINDINGS = ['#5b4322', '#25405c', '#2f4f45'];
const BINDING_FALLBACK = '#4a4038';
const DEFAULT_PAGES = 300; // у фонда в данных только число страниц фрагмента — берём среднюю книгу
const MAX_PAGES = 1800;

/**
 * Толщина тома растёт как корень из числа страниц: иначе брошюра в 40 страниц и том в 1800
 * не поместились бы в один масштаб.
 */
export function bookDepth(pages) {
  const n = Number.isInteger(pages) && pages > 0 ? Math.min(pages, MAX_PAGES) : DEFAULT_PAGES;
  return Number((0.05 + 0.33 * Math.sqrt(n / MAX_PAGES)).toFixed(3));
}

/** На обложке — короткое название: подзаголовок после двоеточия остаётся в подписи под книгой. */
export function shortTitle(title) {
  const head = String(title || '')
    .split(':')[0]
    .trim();
  const words = head.split(/\s+/);
  return words.length > 7 ? `${words.slice(0, 7).join(' ')}…` : head;
}

/** Кегль ярлыка подбирается под самое длинное слово, чтобы оно не рвалось посередине. */
export function labelSize(title) {
  const longest = Math.max(...title.split(/\s+/).map((w) => w.length), 1);
  return Math.min(title.length > 44 ? 8.8 : 10.4, 98 / longest).toFixed(1);
}

function pagesOf(b) {
  if (b.source !== 'local') return b.pages;
  return b.format === 'pdf' ? null : b.chapters.length * 40;
}

function coverUrl(b, size) {
  if (b.source === 'ol') return getCoverUrl(b.coverId, size);
  if (b.source === 'ia') return getArchiveCoverUrl(b.id);
  // У OpenAlex и Викитеки обложек нет — рисуется типографская заглушка.
  return b.source === 'local' ? b.cover || null : null;
}

/**
 * Обложка — объёмная книга: передняя сторона, обрез страниц, верхний обрез и корешок.
 * В покое видна только передняя сторона; поворот при наведении задаёт CSS (.volume).
 * Под снимком всегда лежит ярлык с названием: если снимка нет или он битый, книга остаётся узнаваемой.
 */
export function coverHtml(b, { size = 'M', hint = '' } = {}) {
  const gi = genreIndex(b, hint);
  const binding = BINDINGS[gi] || BINDING_FALLBACK;
  const title = shortTitle(bookTitle(b));
  const author = b.source === 'local' ? L(b.author) : b.authors[0] || '';
  const url = coverUrl(b, size);
  const img = url
    ? `<img class="cv-img" src="${esc(url)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`
    : '';
  return `<span class="volume-box" aria-hidden="true">
      <span class="volume" style="--depth:${bookDepth(pagesOf(b))};--c:${binding}">
        <span class="cover${url ? ' cover-scan' : ''}">
          <span class="cv-label"><span class="cv-title" style="font-size:${labelSize(title)}cqw">${esc(title)}</span><span class="cv-author">${esc(author)}</span></span>
          ${img}
        </span>
        <span class="edge edge-pages"></span><span class="edge edge-top"></span><span class="edge edge-spine"></span>
      </span>
    </span>`;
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
