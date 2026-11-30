/** Главная: поиск, «Продолжить чтение», новые поступления и список разделов. */
import { oneIssuePerJournal } from '../core/journals.js';
import { $ } from '../core/dom.js';
import { escapeHtml as esc } from '../core/html.js';
import { ICONS } from '../core/icons.js';
import { DEFAULT_STATE, buildHash, normalizeState, toApiParams, useRemote } from '../core/url-state.js';
import { GENRES } from '../config/catalog.js';
import { t, has, L, getLang, genreName, subjectLabel } from '../i18n/index.js';
import { localBooks } from '../services/local-library.js';
import { localSearch } from '../services/search/local-search.js';
import { searchEngine } from '../services/search/engine.js';
import { isAbortError } from '../services/open-library/index.js';
import { searchRemote } from '../services/remote-search.js';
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

// В карточке раздела видны первые темы; остальные — в самом разделе, иначе карточка превращается в облако тегов.
const VISIBLE_SUBS = 4;

/** Раздел карточкой: значок в цвете раздела, число книг фонда, описание и первые темы. */
function sectionHtml(g, i) {
  const desc = has(`genre.${g.id}.desc`) ? `<p>${esc(t(`genre.${g.id}.desc`))}</p>` : '';
  const rest = g.subs.length - VISIBLE_SUBS;
  const subs =
    g.subs
      .slice(0, VISIBLE_SUBS)
      .map((sub) => `<a href="${esc(buildHash({ genre: g.id, sub }))}">${esc(subjectLabel(sub))}</a>`)
      .join('') +
    (rest > 0
      ? `<a class="sec-more" href="#/genre/${esc(g.id)}">${esc(t('genres.more', { n: rest }))}</a>`
      : '');
  const n = countLocal(g.id);
  return `<li class="sec-item" style="--cv-bg: var(--cv-${i}-bg); --cv-ink: var(--cv-${i}-ink)">
      <span class="sec-ico" aria-hidden="true">${ICONS[g.icon] || ''}</span>
      <h3><a href="#/genre/${esc(g.id)}">${esc(genreName(g))}</a></h3>
      <span class="sec-count">${esc(t('genres.local', { n }))} · ${esc(t('genres.ol'))}</span>
      ${desc}
      <div class="sec-subs">${subs}</div>
    </li>`;
}

/** Новые поступления — PDF-книги фонда, свежие сверху (по дате добавления, затем по году); от журнала — последний номер. */
function arrivals() {
  return oneIssuePerJournal(
    localBooks()
      .filter((b) => b.format === 'pdf')
      .sort((a, b) => (b.added || '').localeCompare(a.added || '') || (b.year || 0) - (a.year || 0)),
  );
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

// Коды языков фонда (MARC) → подписи. Показываются три основных языка фонда; редкие (одна книга) не в счёт.
const LANG_LABELS = { rus: 'RU', uzb: 'UZ', eng: 'EN' };

/** Цифры фонда рядом с «О библиотеке» считаются из данных: при новой книге они меняются сами. */
function renderFacts() {
  const books = localBooks();
  // Языки по числу изданий: самый частый первым.
  const byCount = new Map();
  books
    .flatMap((b) => b.languages || [])
    .filter((c) => LANG_LABELS[c])
    .forEach((c) => byCount.set(c, (byCount.get(c) || 0) + 1));
  const langs = [...byCount.entries()].sort((x, y) => y[1] - x[1]).map(([code]) => LANG_LABELS[code]);
  const facts = [
    ['facts.books', String(books.length)],
    ['facts.full', String(books.filter((b) => b.format === 'text').length)],
    ['facts.langs', langs.join(' · ')],
    ['facts.sections', String(GENRES.length)],
  ];
  $('#aboutFacts').innerHTML = facts
    .map(([key, value]) => `<div><dt>${esc(t(key))}</dt><dd>${esc(value)}</dd></div>`)
    .join('');
}

export function renderHome() {
  renderContinue();
  renderFacts();
  renderShowcase(arrivals());
  $('#genreList').innerHTML = GENRES.map((g, i) => sectionHtml(g, i)).join('');
  $('#arrivalsTrack').innerHTML = arrivals()
    .map((b) => bookCard(b))
    .join('');
  $('#heroTags').innerHTML =
    `<span>${esc(t('hero.popular'))}</span>` +
    QUICK_TOPICS.map(
      (p) => `<a class="tag" href="${esc(buildHash(p))}">${esc(subjectLabel(p.sub))}</a>`,
    ).join('');
}

/** Поиск на главной: книги фонда показываются сразу, онлайн-источники — следом; Enter ведёт в каталог. */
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
      if (!useRemote(state)) return;
      box.setLoading(true);
      try {
        // Те же параметры, что у каталога: после Enter каталог возьмёт ответ из кэша, без второго запроса.
        const res = await searchRemote(toApiParams(state, 1), state.src, { signal: mine.signal });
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
