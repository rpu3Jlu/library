/**
 * Сетка результатов поиска. Книги фонда находятся мгновенно и без сети, поэтому показываются сразу,
 * а Open Library догружается следом под скелетонами.
 */
import { ICONS } from '../../core/icons.js';
import { $ } from '../../core/dom.js';
import { escapeHtml as esc } from '../../core/html.js';
import { formatNumber } from '../../core/format.js';
import { activeQuery, toApiParams, useOl } from '../../core/url-state.js';
import { SETTINGS } from '../../config/catalog.js';
import { t } from '../../i18n/index.js';
import { searchBooks, isAbortError } from '../../services/open-library/index.js';
import { bookCard, skeletonCards } from '../../ui/book-card.js';
import { setSearchContext } from '../../ui/search-context.js';
import { stateHtml, alertHtml, errorText } from '../../ui/state-block.js';
import { el, catalog, freshResults, searchLocal } from './state.js';
import { activeFilterCount } from './controls.js';

const MAX_PAGE = 500; // дальше Open Library страницы не отдаёт
const SUGGEST_COUNT = 6;

const retryButton = () =>
  `<button type="button" class="btn btn-outline btn-sm" data-cat="retry">${ICONS.refresh}<span>${esc(t('err.retry'))}</span></button>`;

/** Подсказки под строкой поиска показывают то же, что и сетка, — без второго запроса. */
function suggest(q, books, total, ctx) {
  catalog.box.showResults(books.slice(0, SUGGEST_COUNT), total, q, ctx);
}

function startSearch(s, fromTyping) {
  const q = activeQuery(s);
  const local = searchLocal(s);
  setSearchContext(local.context, local.matched);
  const olUsed = useOl(s);
  catalog.mode = 'grid';
  catalog.results = freshResults({ local: local.books, ctx: local, loading: olUsed, olUsed });
  renderGrid();
  if (!fromTyping) return;
  if (!olUsed || catalog.results.local.length) suggest(q, local.books, local.books.length, local);
  if (olUsed) catalog.box.setLoading(true);
}

function onSearchError(err, append, fromTyping) {
  const r = catalog.results;
  if (append) {
    r.loadingMore = false;
    r.moreError = err;
    renderMore();
    return;
  }
  r.loading = false;
  r.error = err;
  renderGrid();
  if (!fromTyping) return;
  if (r.local.length) suggest(activeQuery(catalog.state), r.local, r.local.length, r.ctx);
  else catalog.box.showError(errorText(err));
}

export async function runSearch({ append = false, fromTyping = false } = {}) {
  if (catalog.shelvesController) catalog.shelvesController.abort();
  if (catalog.controller) catalog.controller.abort();
  const controller = new AbortController();
  catalog.controller = controller;
  const s = catalog.state;
  const page = append ? catalog.results.page + 1 : 1;

  if (append) {
    catalog.results.loadingMore = true;
    catalog.results.moreError = null;
    renderMore();
  } else {
    startSearch(s, fromTyping);
    if (!useOl(s)) return;
  }

  try {
    const res = await searchBooks(toApiParams(s, page), { signal: controller.signal });
    if (controller !== catalog.controller) return;
    const r = catalog.results;
    const known = new Set(r.docs.map((d) => d.key));
    const fresh = res.docs.filter((d) => !known.has(d.key));
    Object.assign(r, { numFound: res.numFound, page, loading: false, loadingMore: false });
    r.docs = append ? r.docs.concat(fresh) : fresh;
    if (append) appendCards(fresh);
    else renderGrid();
    if (fromTyping) suggest(activeQuery(s), r.local.concat(r.docs), r.local.length + r.numFound, r.ctx);
  } catch (err) {
    if (isAbortError(err) || controller !== catalog.controller) return;
    onSearchError(err, append, fromTyping);
  } finally {
    if (controller === catalog.controller) catalog.box.setLoading(false);
  }
}

function emptyHtml(s, r) {
  const actions = [];
  if (s.full && r.olUsed) {
    actions.push({ label: t('empty.fullOff'), attrs: 'data-cat="full-off"', primary: true, icon: 'lock' });
  }
  if (activeFilterCount(s))
    actions.push({ label: t('empty.reset'), attrs: 'data-cat="reset"', icon: 'refresh' });
  const suggestion = r.ctx && r.ctx.suggestion;
  const extraHtml = suggestion
    ? `<p class="did-you-mean">${esc(t('search.didYouMean'))} <button type="button" class="link-btn" data-cat="suggest" data-q="${esc(suggestion)}">${esc(suggestion)}</button></p>`
    : '';
  const list = [t('empty.tip1'), t('empty.tipScript'), t('empty.tip2'), t('empty.tip3')];
  return stateHtml({
    icon: 'search',
    title: t('empty.title'),
    text: t('empty.text'),
    extraHtml,
    list,
    actions,
  });
}

function resultsHtml(s, r, q, total) {
  let html = '';
  if (r.error) html += alertHtml('error', t('err.partial') + ' ' + errorText(r.error), retryButton());
  if (r.olUsed && s.full && r.numFound < SETTINGS.pageSize && !r.error) {
    const showAll = `<button type="button" class="btn btn-outline btn-sm" data-cat="full-off">${esc(t('res.showAll'))}</button>`;
    html += alertHtml('info', t('res.fullNote'), showAll);
  }
  const split = r.olUsed
    ? t('res.split', { a: formatNumber(r.local.length), b: formatNumber(r.numFound) })
    : t('src.local') + (q && r.local.length ? ' · ' + t('search.inText') : '');
  const cards = r.local
    .concat(r.docs)
    .map((b) => bookCard(b, { query: q, hint: s.genre }))
    .join('');
  return (
    html +
    `<div class="res-head"><h2>${esc(t('res.found', { n: formatNumber(total) }))}</h2><small>${esc(split)}</small></div>` +
    `<div class="books" id="resultsGrid" data-hint="${esc(s.genre)}">${cards}</div><div class="more" id="moreBox"></div>`
  );
}

export function renderGrid() {
  catalog.mode = 'grid';
  const s = catalog.state;
  const r = catalog.results;
  const q = activeQuery(s);
  const total = r.local.length + r.numFound;
  el.catBody.setAttribute('aria-busy', String(r.loading));

  let html = '';
  if (s.lang === 'uzb' && r.olUsed) html += alertHtml('info', t('res.uzbNote'));
  if (s.type && s.src !== 'local') html += alertHtml('info', t('f.typeNote'));

  const failed = r.error && !r.local.length;
  if (r.loading) {
    const cards = r.local.map((b) => bookCard(b, { query: q, hint: s.genre })).join('');
    html += `<div class="res-head"><h2>${esc(t('res.searching'))}</h2></div>`;
    html += `<div class="books" data-hint="${esc(s.genre)}">${cards}${skeletonCards(r.local.length ? 6 : 10)}</div>`;
  } else if (failed) {
    html += stateHtml({
      icon: r.error.code === 'offline' ? 'wifiOff' : 'alert',
      title: t('err.title'),
      text: errorText(r.error),
      actions: [{ label: t('err.retry'), attrs: 'data-cat="retry"', primary: true, icon: 'refresh' }],
    });
  } else if (total === 0) {
    html += emptyHtml(s, r);
  } else {
    html += resultsHtml(s, r, q, total);
  }
  el.catBody.innerHTML = html;
  if (!r.loading && total > 0 && !failed) renderMore();
}

function appendCards(docs) {
  const grid = $('#resultsGrid');
  if (!grid) {
    renderGrid();
    return;
  }
  const before = grid.children.length;
  const q = activeQuery(catalog.state);
  grid.insertAdjacentHTML(
    'beforeend',
    docs.map((b) => bookCard(b, { query: q, hint: catalog.state.genre })).join(''),
  );
  renderMore();
  // Фокус на первую новую карточку: с клавиатуры и скринридером не нужно листать заново.
  const firstNew = grid.children[before];
  const btn = firstNew && firstNew.querySelector('.bcard-title button');
  if (btn) btn.focus({ preventScroll: true });
}

export function renderMore() {
  const box = $('#moreBox');
  if (!box) return;
  const r = catalog.results;
  const shown = r.local.length + r.docs.length;
  const total = r.local.length + r.numFound;
  const hasMore = r.docs.length < r.numFound && r.page < MAX_PAGE;
  const pct = total ? Math.round((shown / total) * 100) : 100;
  let html = `<small>${esc(t('res.shown', { a: formatNumber(shown), b: formatNumber(total) }))}</small>
        <div class="more-bar" aria-hidden="true"><span style="width:${pct}%"></span></div>`;
  if (r.moreError) {
    const retry = `<button type="button" class="btn btn-outline btn-sm" data-cat="more">${ICONS.refresh}<span>${esc(t('err.retry'))}</span></button>`;
    html += alertHtml('error', errorText(r.moreError), retry);
  } else if (hasMore) {
    const label = r.loadingMore ? t('res.loadingMore') : t('res.more');
    html += `<button type="button" class="btn btn-red" data-cat="more"${r.loadingMore ? ' disabled' : ''}>${esc(label)}</button>`;
  }
  box.innerHTML = html;
  const grid = $('#resultsGrid');
  if (r.loadingMore) {
    if (grid && !grid.querySelector('.sk-card')) grid.insertAdjacentHTML('beforeend', skeletonCards(4));
  } else if (grid) {
    grid.querySelectorAll('.sk-card').forEach((n) => n.remove());
  }
}
