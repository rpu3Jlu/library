/**
 * Страница книги: #/book/local/<id>, #/book/ol/<OL…W> и #/book/ia/<id>.
 * У книги есть свой адрес — ссылкой можно поделиться, «Назад» возвращает в каталог на то же место.
 * Онлайн-книгу по прямой ссылке ищем в реестре (уже показана), на полке (снимок) или запрашиваем.
 */
import { $ } from '../../core/dom.js';
import { escapeHtml as esc } from '../../core/html.js';
import { getBook } from '../../core/registry.js';
import { shelf } from '../../core/shelf.js';
import { t, onLangChange } from '../../i18n/index.js';
import { findLocalBook, localBooks } from '../../services/local-library.js';
import { findWork, getBookDetails, isAbortError, isValidIaId } from '../../services/open-library/index.js';
import { getArchiveItem } from '../../services/internet-archive/index.js';
import { searchRemote } from '../../services/remote-search.js';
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

/** Описание онлайн-книги в поиске не приходит; ответ кэшируется, поэтому для книги по ссылке запрос один. */
async function fetchDetails(b, signal) {
  if (b.source === 'ol') return getBookDetails(b.key, { signal });
  const item = await getArchiveItem(b.id, { signal });
  return { description: item ? item.description : '' };
}

/** Описание — отдельный запрос: страница показывается сразу, текст догружается. */
async function loadDetails() {
  const b = page.book;
  if (b.source === 'local') return;
  page.details = 'loading';
  render();
  try {
    page.details = await fetchDetails(b, page.controller.signal);
  } catch (err) {
    if (isAbortError(err)) return;
    page.details = { error: err };
  }
  if (page.book === b) render();
}

/** Похожие: у фонда — книги того же раздела, у онлайн-книг — по первой теме в том же источнике. */
async function similarBooks(b, signal) {
  if (b.source === 'local') {
    return localBooks()
      .filter((x) => x.genre === b.genre && x.id !== b.id)
      .slice(0, SIMILAR_LIMIT);
  }
  if (!b.subjects.length) return [];
  const params = { subject: b.subjects[0], limit: SIMILAR_LIMIT + 1 };
  const res = await searchRemote(params, b.source, { signal });
  return res.docs.filter((x) => x.uid !== b.uid).slice(0, SIMILAR_LIMIT);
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
  if (b.source !== 'local') paint([]);
  try {
    similarCache = await similarBooks(b, page.controller.signal);
    similarFor = b.uid;
    if (page.book === b) paint(similarCache);
  } catch {
    /* без похожих страница остаётся полноценной — ошибку не показываем */
  }
}

function uidOf(kind, id) {
  if (kind === 'local') return `local:${id}`;
  return kind === 'ia' ? `ia:${id}` : `ol:/works/${id}`;
}

async function resolveBook(kind, id) {
  if (kind === 'local') return findLocalBook(id);
  if (kind === 'ia' && !isValidIaId(id)) return null;
  const uid = uidOf(kind, id);
  const known = getBook(uid) || (shelf.items().find((item) => item.uid === uid) || {}).book;
  if (known) return known;
  const signal = page.controller.signal;
  return kind === 'ia' ? getArchiveItem(id, { signal }) : findWork('/works/' + id, { signal });
}

/** Вызывается роутером. @returns {Promise<boolean>} false — книги нет, роутер уводит в каталог */
export async function showBook(kind, id) {
  if (page.controller) page.controller.abort();
  page.controller = new AbortController();
  const signal = page.controller.signal;
  const uid = uidOf(kind, id);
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
