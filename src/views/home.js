/** Главная: поиск, «Продолжить чтение», новые поступления и список разделов. */
import { $ } from '../core/dom.js';
import { escapeHtml as esc } from '../core/html.js';
import { DEFAULT_STATE, buildHash, normalizeState, toApiParams, useOl } from '../core/url-state.js';
import { GENRES } from '../config/catalog.js';
import { t, has, L, getLang, genreName, subjectLabel } from '../i18n/index.js';
import { localBooks } from '../services/local-library.js';
import { localSearch } from '../services/search/local-search.js';
import { searchEngine } from '../services/search/engine.js';
import { searchBooks, isAbortError } from '../services/open-library/index.js';
import { bookCard } from '../ui/book-card.js';
import { bookHref, bookTitle } from '../ui/book-view.js';
import { coverHtml } from '../ui/cover.js';
import { continueReadingHtml } from '../ui/continue-reading.js';
import { createSearchBox } from '../ui/search-box.js';
import { setSearchContext } from '../ui/search-context.js';
import { errorText } from '../ui/state-block.js';

const SUGGEST_COUNT = 6;
// Быстрые ссылки под поиском — темы, по которым в фонде института точно есть книги.
const QUICK_TOPICS = [
  { genre: 'economics', sub: 'insurance', src: 'local' },
  { genre: 'law', sub: 'conflict of laws', src: 'local' },
  { genre: 'law', sub: 'maritime law', src: 'local' },
  { genre: 'programming', sub: 'management information systems', src: 'local' },
  { genre: 'law', sub: 'political science', src: 'local' },
];

const countLocal = (id) => localBooks().filter((b) => b.genre === id).length;

/** Раздел строкой списка: название и число книг слева, описание и темы справа. */
function sectionHtml(g) {
  const desc = has(`genre.${g.id}.desc`) ? `<p>${esc(t(`genre.${g.id}.desc`))}</p>` : '';
  const subs = g.subs
    .map((sub) => `<a href="${esc(buildHash({ genre: g.id, sub }))}">${esc(subjectLabel(sub))}</a>`)
    .join('');
  return `<li class="sec-item">
      <div>
        <h3><a href="#/genre/${esc(g.id)}">${esc(genreName(g))}</a></h3>
        <span class="sec-count">${esc(t('genres.local', { n: countLocal(g.id) }))} · ${esc(t('genres.ol'))}</span>
      </div>
      <div>${desc}<div class="sec-subs">${subs}</div></div>
    </li>`;
}

/** Новые поступления — PDF-книги фонда, свежие сверху (по дате добавления, затем по году). */
function arrivals() {
  return localBooks()
    .filter((b) => b.format === 'pdf')
    .sort((a, b) => (b.added || '').localeCompare(a.added || '') || (b.year || 0) - (a.year || 0));
}

function renderContinue() {
  const html = continueReadingHtml();
  const host = $('#homeContinue');
  host.hidden = !html;
  host.innerHTML = html ? `<div class="container">${html}</div>` : '';
}

const SHOWCASE_SIZE = 3;
// Витрина подобрана вручную: у этих изданий тёмные, узнаваемые обложки, на светлом фоне они читаются.
// Если какой-то книги в фонде нет, место занимает следующее новое поступление.
const SHOWCASE_IDS = ['morskoe-pravo-2022-4', 'insurance-chernova-t1', 'philosophy-of-law'];

function showcaseBooks(fallback) {
  const picked = SHOWCASE_IDS.map((id) => localBooks().find((b) => b.id === id)).filter(Boolean);
  const rest = fallback.filter((b) => !picked.includes(b));
  return picked.concat(rest).slice(0, SHOWCASE_SIZE);
}

/** Витрина первого экрана: три книги стоят веером и ведут на свои страницы. */
function renderShowcase(books) {
  $('#heroShelf').innerHTML = showcaseBooks(books)
    .map(
      (b, i) =>
        `<li style="--i:${i}"><a href="${esc(bookHref(b))}" aria-label="${esc(bookTitle(b))}">${coverHtml(b)}</a></li>`,
    )
    .join('');
}

export function renderHome() {
  renderContinue();
  renderShowcase(arrivals());
  $('#genreList').innerHTML = GENRES.map(sectionHtml).join('');
  $('#arrivalsTrack').innerHTML = arrivals()
    .map((b) => bookCard(b))
    .join('');
  $('#heroTags').innerHTML =
    `<span>${esc(t('hero.popular'))}</span>` +
    QUICK_TOPICS.map(
      (p) => `<a class="tag" href="${esc(buildHash(p))}">${esc(subjectLabel(p.sub))}</a>`,
    ).join('');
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
