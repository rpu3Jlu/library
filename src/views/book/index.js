/**
 * Страница книги: #/book/local/<id> и #/book/ol/<OL…W>.
 * У книги есть свой адрес — ссылкой можно поделиться, «Назад» возвращает в каталог на то же место.
 * Книгу Open Library по прямой ссылке ищем в реестре (уже показана), на полке (снимок) или запрашиваем.
 */
import { $ } from '../../core/dom.js';
import { escapeHtml as esc } from '../../core/html.js';
import { getBook } from '../../core/registry.js';
import { shelf } from '../../core/shelf.js';
import { t, onLangChange } from '../../i18n/index.js';
import { findLocalBook, localBooks } from '../../services/local-library.js';
import { findWork, getBookDetails, isAbortError, searchBooks } from '../../services/open-library/index.js';
import { bookCard, skeletonCards } from '../../ui/book-card.js';
import { enhanceHScroll, hsButtons } from '../../ui/h-scroll.js';
import { nameCover } from '../../ui/motion.js';
import { stateHtml, errorText } from '../../ui/state-block.js';
import { bookPageHtml } from './content.js';

const COLLAPSE_AFTER_PX = 260; // длиннее — описание сворачивается, чтобы похожие издания были на виду
const SIMILAR_LIMIT = 10;

const page = { root: null, book: null, details: null, controller: null };

function render({ focus = false } = {}) {
  const b = page.book;
  page.root.innerHTML = bookPageHtml(b, { details: page.details, onShelf: shelf.has(b.uid) });
  const desc = $('#bpDesc', page.root);
  const toggle = $('[data-bp="toggle"]', page.root);
  if (desc && toggle && desc.scrollHeight > COLLAPSE_AFTER_PX) {
    desc.classList.add('clamped');
    toggle.hidden = false;
    toggle.textContent = t('md.more');
  }
  nameCover($('.bp-cover .volume-box', page.root));
  if (focus) $('#bpTitle', page.root).focus({ preventScroll: true });
  renderSimilar();
}

/** uid книги на странице — чтобы при возврате обложка «вернулась» в свою карточку. */
export const currentBookUid = () => (page.book ? page.book.uid : null);

/** Описание книги Open Library — отдельный запрос; страница показывается сразу, текст догружается. */
async function loadDetails() {
  const b = page.book;
  if (b.source !== 'ol') return;
  page.details = 'loading';
  render();
  try {
    page.details = await getBookDetails(b.key, { signal: page.controller.signal });
  } catch (err) {
    if (isAbortError(err)) return;
    page.details = { error: err };
  }
  if (page.book === b) render();
}

/** Похожие: у фонда — книги того же раздела, у Open Library — по первой теме книги. */
async function similarBooks(b, signal) {
  if (b.source === 'local') {
    return localBooks()
      .filter((x) => x.genre === b.genre && x.id !== b.id)
      .slice(0, SIMILAR_LIMIT);
  }
  if (!b.subjects.length) return [];
  const res = await searchBooks({ subject: b.subjects[0], limit: SIMILAR_LIMIT + 1 }, { signal });
  return res.docs.filter((x) => x.key !== b.key).slice(0, SIMILAR_LIMIT);
}

let similarFor = null;
let similarCache = [];

async function renderSimilar() {
  const host = $('#bpSimilar', page.root);
  const b = page.book;
  const paint = (books) => {
    host.hidden = !books.length;
    host.innerHTML = `<h2 id="bpSimilarTitle">${esc(t('book.similar'))}</h2>
      <div class="hs hs-grid">${hsButtons('prev')}<div class="hs-track">${books.map((x) => bookCard(x)).join('')}</div>${hsButtons('next')}</div>`;
    enhanceHScroll($('.hs', host));
  };
  if (similarFor === b.uid) {
    paint(similarCache);
    return;
  }
  if (b.source === 'ol') paint([]);
  try {
    similarCache = await similarBooks(b, page.controller.signal);
    similarFor = b.uid;
    if (page.book === b) paint(similarCache);
  } catch {
    /* без похожих страница остаётся полноценной — ошибку не показываем */
  }
}

async function resolveBook(kind, id) {
  if (kind === 'local') return findLocalBook(id);
  const key = '/works/' + id;
  const uid = 'ol:' + key;
  const known = getBook(uid) || (shelf.items().find((item) => item.uid === uid) || {}).book;
  return known || findWork(key, { signal: page.controller.signal });
}

/** Вызывается роутером. @returns {Promise<boolean>} false — книги нет, роутер уводит в каталог */
export async function showBook(kind, id) {
  if (page.controller) page.controller.abort();
  page.controller = new AbortController();
  const signal = page.controller.signal;
  const uid = kind === 'local' ? `local:${id}` : `ol:/works/${id}`;
  if (!page.book || page.book.uid !== uid) {
    page.root.innerHTML = `<div class="container bp"><div class="books">${skeletonCards(1)}</div></div>`;
  }
  let book;
  try {
    book = await resolveBook(kind, id);
  } catch (err) {
    if (isAbortError(err)) return true;
    page.root.innerHTML = `<div class="container bp">${stateHtml({ icon: 'alert', title: t('err.title'), text: errorText(err) })}</div>`;
    return true;
  }
  if (signal.aborted) return true;
  if (!book) return false;
  page.book = book;
  page.details = null;
  render({ focus: true });
  loadDetails();
  return true;
}

export function hideBook() {
  if (page.controller) page.controller.abort();
}

function onClick(e) {
  const action = e.target.closest('[data-bp]');
  if (!action || !page.book) return;
  if (action.dataset.bp === 'shelf') {
    shelf.toggle(page.book);
    render();
    $('[data-bp="shelf"]', page.root).focus();
  } else if (action.dataset.bp === 'retry') {
    loadDetails();
  } else if (action.dataset.bp === 'toggle') {
    const collapsed = $('#bpDesc', page.root).classList.toggle('clamped');
    action.textContent = t(collapsed ? 'md.more' : 'md.less');
  }
}

export function initBookPage() {
  page.root = $('#view-book');
  page.root.addEventListener('click', onClick);
  onLangChange(() => {
    if (page.book && !page.root.hidden) render();
  });
}
