/**
 * Каталог без запроса: «Продолжить чтение» и полки по разделам.
 * Книги Open Library догружаются, только когда полка подъезжает к экрану: очередь API держит
 * 1 запрос в секунду, и три полки разом заставили бы ждать ту, что пользователь видит.
 */
import { GENRES } from '../../config/catalog.js';
import { ICONS } from '../../core/icons.js';
import { escapeHtml as esc } from '../../core/html.js';
import { formatNumber } from '../../core/format.js';
import { progress } from '../../core/progress.js';
import { buildHash, toApiParams, useOl } from '../../core/url-state.js';
import { enhanceHScroll } from '../../ui/h-scroll.js';
import { t, L, genreName } from '../../i18n/index.js';
import { localBooks } from '../../services/local-library.js';
import { searchBooks, isAbortError } from '../../services/open-library/index.js';
import { bookCard, skeletonCards } from '../../ui/book-card.js';
import { coverHtml } from '../../ui/cover.js';
import { hitLabel, readLocalHref } from '../../ui/book-view.js';
import { setSearchContext } from '../../ui/search-context.js';
import { stateHtml, alertHtml, errorText } from '../../ui/state-block.js';
import { el, catalog, searchLocal } from './state.js';

const PALETTE_SIZE = 6;
const CONTINUE_LIMIT = 4;

export const hsButtons = (dir) =>
  `<button type="button" class="hs-btn" data-hs="${dir}" aria-label="${dir === 'prev' ? '←' : '→'}">${dir === 'prev' ? ICONS.chevL : ICONS.chevR}</button>`;

function continueReadingHtml() {
  const books = localBooks()
    .filter((b) => progress.get(b.id) && progress.percent(b) < 100)
    .sort((a, b) => (progress.get(b.id).at || 0) - (progress.get(a.id).at || 0))
    .slice(0, CONTINUE_LIMIT);
  if (!books.length) return '';
  const items = books.map((b) => {
    const p = progress.get(b.id);
    const pct = progress.percent(b);
    const where =
      b.format === 'pdf' ? hitLabel(b, p.last || 1) : L((b.chapters[p.last] || b.chapters[0]).title);
    return `<a class="cont-item" href="${esc(readLocalHref(b))}">${coverHtml(b)}
          <span class="cont-text"><b>${esc(L(b.title))}</b><small>${esc(where)} · ${pct}%</small>
          <span class="bcard-progress"><span style="width:${pct}%"></span></span></span></a>`;
  });
  return `<section class="shelf"><div class="shelf-head"><div class="shelf-title"><span class="shelf-ico g1">${ICONS.clock}</span><div><h2>${esc(t('cont.title'))}</h2></div></div></div>
      <div class="cont-row">${items.join('')}</div></section>`;
}

function shelfHtml(g, i, s, ol) {
  const local = searchLocal({ ...s, genre: g.id, sub: '' }).books;
  if (!ol && !local.length) return '';
  const count = local.length ? t('genres.local', { n: local.length }) : '';
  const cards = local.map((b) => bookCard(b, { hint: g.id })).join('');
  return `<section class="shelf" data-shelf="${esc(g.id)}" data-hint="${esc(g.id)}">
          <div class="shelf-head">
            <div class="shelf-title"><span class="shelf-ico g${i % PALETTE_SIZE}">${ICONS[g.icon] || ICONS.book}</span>
              <div><h2>${esc(genreName(g))}</h2><small data-shelf-count>${esc(count)}</small></div></div>
            <a class="shelf-link" href="${esc(buildHash({ ...s, genre: g.id, sub: '' }))}">${esc(t('shelf.seeAll'))}${ICONS.arrow}</a>
          </div>
          <div class="hs">${hsButtons('prev')}<div class="hs-track" data-shelf-track>${cards}<span class="ol-slot">${ol ? skeletonCards(local.length ? 3 : 6) : ''}</span></div>${hsButtons('next')}</div>
        </section>`;
}

/** fromMemory — перерисовка при смене языка: уже загруженные полки не запрашиваем заново. */
export function renderShelves({ fromMemory = false } = {}) {
  catalog.mode = 'shelves';
  if (catalog.controller) catalog.controller.abort();
  if (catalog.shelvesController) catalog.shelvesController.abort();
  if (!fromMemory) catalog.shelfData = {};
  catalog.shelvesController = new AbortController();
  if (catalog.shelfObserver) catalog.shelfObserver.disconnect();
  el.catBody.setAttribute('aria-busy', 'false');
  setSearchContext(new Map(), new Set());

  const s = catalog.state;
  const ol = useOl(s);
  let html = continueReadingHtml();
  if (s.lang === 'uzb' && ol) html += alertHtml('info', t('res.uzbNote'));
  if (s.type && s.src !== 'local') html += alertHtml('info', t('f.typeNote'));
  const shelves = GENRES.map((g, i) => shelfHtml(g, i, s, ol)).filter(Boolean);
  html += shelves.join('');
  if (!shelves.length) {
    const reset = { label: t('empty.reset'), attrs: 'data-cat="reset"', icon: 'refresh' };
    html += stateHtml({ icon: 'search', title: t('empty.title'), text: t('shelf.empty'), actions: [reset] });
  }
  el.catBody.innerHTML = html;
  el.catBody.querySelectorAll('.hs').forEach(enhanceHScroll);
  if (ol) watchShelves();
}

function watchShelves() {
  const sections = Array.from(el.catBody.querySelectorAll('[data-shelf]'));
  if (!('IntersectionObserver' in window)) {
    sections.forEach(loadShelf);
    return;
  }
  catalog.shelfObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        catalog.shelfObserver.unobserve(entry.target);
        loadShelf(entry.target);
      });
    },
    { rootMargin: '600px 0px' },
  );
  sections.forEach((sec) => catalog.shelfObserver.observe(sec));
}

async function fetchShelf(genreId, localN, slot) {
  const signal = catalog.shelvesController.signal;
  slot.innerHTML = skeletonCards(localN ? 3 : 6);
  const s = { ...catalog.state, genre: genreId, sub: '', q: '' };
  try {
    const res = await searchBooks(toApiParams(s, 1), { signal });
    return { docs: res.docs, numFound: res.numFound };
  } catch (err) {
    return isAbortError(err) ? null : { error: err };
  }
}

export async function loadShelf(section) {
  const genre = GENRES.find((g) => g.id === section.dataset.shelf);
  if (!genre) return;
  const slot = section.querySelector('.ol-slot');
  const localN = section.querySelectorAll('.bcard[data-uid^="local:"]').length;
  const signal = catalog.shelvesController.signal;
  let data = catalog.shelfData[genre.id];
  if (!data || data.error) {
    data = await fetchShelf(genre.id, localN, slot);
    if (!data || signal.aborted) return;
    catalog.shelfData[genre.id] = data;
  }

  const parts = localN ? [t('genres.local', { n: localN })] : [];
  if (data.error) {
    slot.innerHTML = `<div class="shelf-msg"><span>${esc(errorText(data.error))}</span>
          <button type="button" class="btn btn-outline btn-sm" data-cat="retry-shelf">${ICONS.refresh}<span>${esc(t('err.retry'))}</span></button></div>`;
  } else if (!data.docs.length) {
    parts.push(t('shelf.count', { n: 0 }));
    const fullOff = catalog.state.full
      ? `<button type="button" class="btn btn-outline btn-sm" data-cat="full-off">${esc(t('empty.fullOff'))}</button>`
      : '';
    slot.innerHTML = localN
      ? ''
      : `<div class="shelf-msg"><span>${esc(t('shelf.empty'))}</span>${fullOff}</div>`;
  } else {
    parts.push(t('shelf.count', { n: formatNumber(data.numFound) }));
    slot.innerHTML = data.docs.map((b) => bookCard(b, { hint: genre.id })).join('');
  }
  section.querySelector('[data-shelf-count]').textContent = parts.join(' · ');
}
