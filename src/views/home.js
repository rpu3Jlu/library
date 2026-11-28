/** Главная: лента разделов, новые поступления, быстрые ссылки и поиск с подсказками. */
import { $ } from '../core/dom.js';
import { ICONS } from '../core/icons.js';
import { escapeHtml as esc } from '../core/html.js';
import { DEFAULT_STATE, buildHash, normalizeState, toApiParams, useOl } from '../core/url-state.js';
import { GENRES } from '../config/catalog.js';
import { t, has, L, getLang, genreName, subjectLabel } from '../i18n/index.js';
import { localBooks } from '../services/local-library.js';
import { localSearch } from '../services/search/local-search.js';
import { searchEngine } from '../services/search/engine.js';
import { searchBooks, isAbortError } from '../services/open-library/index.js';
import { bookCard } from '../ui/book-card.js';
import { createSearchBox } from '../ui/search-box.js';
import { setSearchContext } from '../ui/search-context.js';
import { errorText } from '../ui/state-block.js';
import { observeReveal } from '../ui/reveal.js';

const PALETTE_SIZE = 6;
const SUGGEST_COUNT = 6;
const FAME = [
  { y: '1724', k: 1 },
  { y: '1869', k: 2 },
  { y: '1896', k: 3 },
  { ic: 'medal', k: 4 },
  { y: '2010', k: 5 },
  { ic: 'code', k: 6 },
];
const WHY = ['diploma', 'flask', 'target', 'globe', 'home', 'city'];
// Быстрые ссылки под поиском. src: 'local' — темы, по которым в фонде точно есть книги.
const POPULAR = [
  { genre: 'economics', sub: 'insurance', src: 'local' },
  { genre: 'law', sub: 'conflict of laws', src: 'local' },
  { genre: 'law', sub: 'maritime law', src: 'local' },
  { genre: 'programming', sub: 'management information systems', src: 'local' },
  { genre: 'law', sub: 'political science', src: 'local' },
  { genre: 'programming', sub: 'python' },
];

const countLocal = (id) => localBooks().filter((b) => !id || b.genre === id).length;

function genreCardHtml(g, i) {
  const desc = has(`genre.${g.id}.desc`) ? `<p>${esc(t(`genre.${g.id}.desc`))}</p>` : '';
  const subs = g.subs.map((s) => `<span>${esc(subjectLabel(s))}</span>`).join('');
  return `<a class="gcard g${i % PALETTE_SIZE}" href="#/genre/${esc(g.id)}">
      <span class="gcard-ico">${ICONS[g.icon] || ICONS.book}</span>
      <h3>${esc(genreName(g))}</h3>${desc}
      <span class="gcard-subs">${subs}</span>
      <span class="gcard-foot"><span>${esc(t('genres.local', { n: countLocal(g.id) }))}<small>${esc(t('genres.ol'))}</small></span><span class="gcard-go">${ICONS.arrow}</span></span>
    </a>`;
}

function allBooksCardHtml() {
  return `<a class="gcard gcard-all" href="#/books">
      <span class="gcard-ico">${ICONS.grid}</span><h3>${esc(t('genres.all'))}</h3><p>${esc(t('genres.all.d'))}</p>
      <span class="gcard-foot"><span>${esc(t('genres.local', { n: countLocal('') }))}<small>${esc(t('genres.ol'))}</small></span><span class="gcard-go">${ICONS.arrow}</span></span></a>`;
}

/** Новые поступления — PDF-книги фонда, свежие сверху (по дате добавления, затем по году). */
function arrivals() {
  return localBooks()
    .filter((b) => b.format === 'pdf')
    .sort((a, b) => (b.added || '').localeCompare(a.added || '') || (b.year || 0) - (a.year || 0));
}

export function renderHome() {
  $('#fameGrid').innerHTML = FAME.map(
    (f) => `<article class="card fame-card reveal">
      <div class="fame-year">${f.y ? esc(f.y) : ICONS[f.ic]}</div>
      <h3>${esc(t(`fame.${f.k}t`))}</h3><p>${esc(t(`fame.${f.k}d`))}</p></article>`,
  ).join('');
  $('#whyGrid').innerHTML = WHY.map(
    (ic, i) => `<article class="card reveal">
      <span class="why-num" aria-hidden="true">0${i + 1}</span><div class="why-ico">${ICONS[ic]}</div>
      <h3>${esc(t(`why.${i + 1}t`))}</h3><p>${esc(t(`why.${i + 1}d`))}</p></article>`,
  ).join('');
  $('#genreTrack').innerHTML = allBooksCardHtml() + GENRES.map(genreCardHtml).join('');
  $('#arrivalsTrack').innerHTML = arrivals()
    .map((b) => bookCard(b))
    .join('');
  $('#heroTags').innerHTML =
    `<span>${esc(t('hero.popular'))}</span>` +
    POPULAR.map((p) => `<a class="tag" href="${esc(buildHash(p))}">${esc(subjectLabel(p.sub))}</a>`).join('');
  observeReveal();
}

/** Поиск на главной: книги фонда показываются сразу, Open Library — следом; Enter ведёт в каталог. */
export function initHeroSearch() {
  let controller = null;
  const box = createSearchBox($('#heroSearch'), {
    async onQuery(q) {
      if (controller) controller.abort();
      if (!q) {
        box.setLoading(false);
        return;
      }
      controller = new AbortController();
      const mine = controller;
      const state = normalizeState({ ...DEFAULT_STATE, q });
      const found = localSearch(state, localBooks(), searchEngine, {
        titleOf: (b) => L(b.title),
        locale: getLang(),
      });
      const local = found.books;
      setSearchContext(found.context, found.matched);
      if (local.length) box.showResults(local.slice(0, SUGGEST_COUNT), local.length, q, found);
      if (!useOl(state)) return;
      box.setLoading(true);
      try {
        // Те же параметры, что у каталога: после Enter каталог возьмёт ответ из кэша, без второго запроса.
        const res = await searchBooks(toApiParams(state, 1), { signal: mine.signal });
        box.showResults(
          local.concat(res.docs).slice(0, SUGGEST_COUNT),
          local.length + res.numFound,
          q,
          found,
        );
      } catch (err) {
        if (isAbortError(err)) return;
        if (local.length) box.showResults(local.slice(0, SUGGEST_COUNT), local.length, q, found);
        else box.showError(errorText(err));
      } finally {
        if (mine === controller) box.setLoading(false);
      }
    },
    onSubmit(q) {
      if (controller) controller.abort();
      location.hash = buildHash({ q });
    },
  });
}
