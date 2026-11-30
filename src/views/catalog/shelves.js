/**
 * Каталог без запроса: «Продолжить чтение» и полки по разделам.
 * Онлайн-книги догружаются, только когда полка подъезжает к экрану: очередь Open Library держит
 * 1 запрос в секунду, и три полки разом заставили бы ждать ту, что пользователь видит.
 */
import { GENRES } from '../../config/catalog.js';
import { ICONS } from '../../core/icons.js';
import { escapeHtml as esc } from '../../core/html.js';
import { formatNumber } from '../../core/format.js';
import { buildHash, toApiParams, useOl, useRemote } from '../../core/url-state.js';
import { enhanceHScroll, hsButtons } from '../../ui/h-scroll.js';
import { t, genreName } from '../../i18n/index.js';
import { isAbortError } from '../../services/open-library/index.js';
import { searchRemote } from '../../services/remote-search.js';
import { bookCard, skeletonCards } from '../../ui/book-card.js';
import { continueReadingHtml } from '../../ui/continue-reading.js';
import { setSearchContext } from '../../ui/search-context.js';
import { stateHtml, alertHtml, errorText } from '../../ui/state-block.js';
import { el, catalog, searchLocal, remoteName } from './state.js';

function shelfHtml(g, s, remote) {
  const local = searchLocal({ ...s, genre: g.id, sub: '' }).books;
  if (!remote && !local.length) return '';
  const count = local.length ? t('genres.local', { n: local.length }) : '';
  const cards = local.map((b) => bookCard(b, { hint: g.id })).join('');
  return `<section class="shelf" data-shelf="${esc(g.id)}" data-hint="${esc(g.id)}">
          <div class="shelf-head">
            <div class="shelf-title">
              <div><h2>${esc(genreName(g))}</h2><small data-shelf-count>${esc(count)}</small></div></div>
            <a class="shelf-link" href="${esc(buildHash({ ...s, genre: g.id, sub: '' }))}">${esc(t('shelf.seeAll'))}${ICONS.arrow}</a>
          </div>
          <div class="hs">${hsButtons('prev')}<div class="hs-track" data-shelf-track>${cards}<span class="ol-slot">${remote ? skeletonCards(local.length ? 3 : 6) : ''}</span></div>${hsButtons('next')}</div>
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
  const remote = useRemote(s);
  let html = continueReadingHtml();
  if (s.lang === 'uzb' && useOl(s)) html += alertHtml('info', t('res.uzbNote'));
  if (s.type && s.src !== 'local') html += alertHtml('info', t('f.typeNote'));
  const shelves = GENRES.map((g) => shelfHtml(g, s, remote)).filter(Boolean);
  html += shelves.join('');
  if (!shelves.length) {
    const reset = { label: t('empty.reset'), attrs: 'data-cat="reset"', icon: 'refresh' };
    html += stateHtml({ icon: 'search', title: t('empty.title'), text: t('shelf.empty'), actions: [reset] });
  }
  el.catBody.innerHTML = html;
  el.catBody.querySelectorAll('.hs').forEach(enhanceHScroll);
  if (remote) watchShelves();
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
    const res = await searchRemote(toApiParams(s, 1), s.src, { signal });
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
    parts.push(t('shelf.count', { src: remoteName(catalog.state), n: 0 }));
    const fullOff =
      useOl(catalog.state) && catalog.state.full
        ? `<button type="button" class="btn btn-outline btn-sm" data-cat="full-off">${esc(t('empty.fullOff'))}</button>`
        : '';
    slot.innerHTML = localN
      ? ''
      : `<div class="shelf-msg"><span>${esc(t('shelf.empty'))}</span>${fullOff}</div>`;
  } else {
    parts.push(t('shelf.count', { src: remoteName(catalog.state), n: formatNumber(data.numFound) }));
    slot.innerHTML = data.docs.map((b) => bookCard(b, { hint: genre.id })).join('');
  }
  section.querySelector('[data-shelf-count]').textContent = parts.join(' · ');
}
