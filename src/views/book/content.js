/**
 * Разметка страницы книги (#/book/…). Отдельно от поведения страницы (загрузка, полка, похожие),
 * чтобы шаблон можно было менять, не трогая логику.
 */
import { GENRES } from '../../config/catalog.js';
import { ICONS } from '../../core/icons.js';
import { escapeHtml as esc } from '../../core/html.js';
import { buildHash } from '../../core/url-state.js';
import { t, L, genreName, languageName, subjectLabel } from '../../i18n/index.js';
import { getArchiveLinks, getOpenLibraryUrl } from '../../services/open-library/index.js';
import { getOpenAlexUrl } from '../../services/openalex/index.js';
import { wikisourcePageUrl } from '../../services/wikisource/index.js';
import { searchEngine } from '../../services/search/engine.js';
import * as view from '../../ui/book-view.js';
import { actionsHtml } from '../../ui/book-actions.js';
import { coverHtml } from '../../ui/cover.js';
import { hitsFor, matchedTerms } from '../../ui/search-context.js';

const MAX_PARAGRAPHS = 12;
const MAX_SUBJECTS = 10;

/** Описания Open Library пишут в markdown со сносками — показываем чистый текст абзацами. */
export function descriptionHtml(text) {
  const clean = String(text)
    .replace(/\r/g, '')
    .replace(/^\s*\[\d+\]:.*$/gm, '') // сноски-ссылки «[1]: https://…»
    .replace(/\[([^\]]+)\]\((?:[^)]+)\)/g, '$1') // [текст](url) → текст
    .replace(/\[([^\]]+)\]\[\d+\]/g, '$1') // [текст][1] → текст
    .replace(/^[-*_]{3,}\s*$/gm, '')
    .replace(/[*_]{2}([^*_]+)[*_]{2}/g, '$1')
    .trim();
  return clean
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .slice(0, MAX_PARAGRAPHS)
    .map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`)
    .join('');
}

const metaItem = (label, value) =>
  value === null || value === undefined || value === ''
    ? ''
    : `<div><small>${esc(label)}</small><b title="${esc(value)}">${esc(value)}</b></div>`;

function metaHtml(b) {
  const langs = (b.languages || []).slice(0, 3).map(languageName).join(', ');
  if (view.isPdfBook(b)) {
    return (
      metaItem(t('md.year'), b.year || t('meta.noYear')) +
      metaItem(t('md.langs'), langs) +
      metaItem(t('md.pages'), b.pageCount) +
      metaItem(t('md.type'), t('type.' + b.type))
    );
  }
  if (b.source === 'local') {
    return (
      metaItem(t('md.year'), b.year) +
      metaItem(t('md.langs'), langs) +
      metaItem(t('md.chapters'), b.chapters.length) +
      metaItem(t('md.level'), t('level.' + b.level))
    );
  }
  if (b.source === 'oa') {
    return (
      metaItem(t('md.year'), b.year || t('meta.noYear')) +
      metaItem(t('md.langs'), langs || '—') +
      metaItem(t('md.topic'), b.topic) +
      metaItem(t('md.license'), b.license ? b.license.toUpperCase() : '')
    );
  }
  if (b.source === 'ws') return metaItem(t('md.langs'), langs); // автора и года поиск Викитеки не отдаёт
  return (
    metaItem(t('md.year'), b.year || t('meta.noYear')) +
    metaItem(t('md.langs'), langs || '—') +
    metaItem(t('md.editions'), b.editionCount) +
    metaItem(t('md.pages'), b.pages)
  );
}

/** details: null | 'loading' | { error } | { description } — для онлайн-книг описание догружается. */
function descHtml(b, details) {
  if (b.source === 'local') return `<p>${esc(L(b.description))}</p>`;
  if (details === 'loading') {
    return '<span class="sk sk-line w90"></span><span class="sk sk-line w90 sk-gap"></span><span class="sk sk-line w70 sk-gap"></span>';
  }
  if (details && details.error) {
    return `<p>${esc(t('md.descErr'))} <button type="button" class="bp-toggle" data-bp="retry">${esc(t('err.retry'))}</button></p>`;
  }
  const html = details && details.description ? descriptionHtml(details.description) : '';
  return html || `<p class="bp-empty">${esc(t('md.noDesc'))}</p>`;
}

/** У главы Викитеки, открытой прямой ссылкой, фрагмента нет — пустой раздел «Фрагмент текста» не рисуем. */
function descSectionHtml(b, details) {
  if (b.source === 'ws' && !b.snippet) return '';
  const body = `<div class="bp-desc" id="bpDesc">${descHtml(b, details)}</div><button type="button" class="bp-toggle" data-bp="toggle" hidden></button>`;
  return section(t(b.source === 'ws' ? 'md.excerpt' : 'md.desc'), body);
}

const section = (title, body) => `<div class="bp-section"><h3>${esc(title)}</h3>${body}</div>`;

function hitsHtml(b) {
  const ctx = hitsFor(b.uid);
  if (!ctx || !ctx.pages.length) return '';
  const items = ctx.pages.slice(0, 6).map((p) => {
    const text = searchEngine.snippet(b.id, p, matchedTerms(), 150);
    return `<li><a href="${esc(view.readLocalHref(b, view.hitPos(b, p)))}"><b>${esc(view.hitLabel(b, p))}</b><span>${text}</span></a></li>`;
  });
  return section(t('md.hits'), `<ul class="bp-hits">${items.join('')}</ul>`);
}

/** Миниатюры страниц PDF: клик открывает читалку на этой странице. */
function pagesHtml(b) {
  if (!view.isPdfBook(b) || !view.hasPageImages(b)) return '';
  const thumbs = Array.from({ length: b.pageCount }, (_, i) => {
    const n = i + 1;
    return `<a href="${esc(view.readLocalHref(b, n))}" aria-label="${esc(view.hitLabel(b, n))}">
        <span class="bp-thumb" style="aspect-ratio:1/${b.ratios[i]}"><img src="${esc(view.pageImage(b, n))}" alt="" loading="lazy" decoding="async"></span>
        <small>${n}</small></a>`;
  });
  return section(t('md.pagesTitle'), `<div class="bp-pages">${thumbs.join('')}</div>`);
}

/** Тема фонда, совпадающая с подкатегорией раздела, ведёт в раздел с фильтром, иначе — в поиск по теме. */
function subjectHref(b, subject) {
  const genre = GENRES.find((g) => g.id === b.genre);
  if (genre && genre.subs.includes(subject))
    return buildHash({ genre: genre.id, sub: subject, src: 'local' });
  return buildHash({ q: subjectLabel(subject), field: 'subject' });
}

function subjectsHtml(b) {
  const subjects = b.subjects.filter((s) => s && s.length < 60).slice(0, MAX_SUBJECTS);
  if (!subjects.length) return '';
  const links = subjects.map((s) =>
    b.source === 'local'
      ? `<a href="${esc(subjectHref(b, s))}">${esc(subjectLabel(s))}</a>`
      : `<a href="${esc(buildHash({ q: s, field: 'subject' }))}">${esc(s)}</a>`,
  );
  return section(t('md.subjects'), `<div class="bp-subjects">${links.join('')}</div>`);
}

function tocHtml(b) {
  if (b.source !== 'local' || view.isPdfBook(b)) return '';
  const items = b.chapters.map(
    (c, i) =>
      `<li><a href="#/read/local/${encodeURIComponent(b.id)}/${i}"><i>${i + 1}</i>${esc(L(c.title))}</a></li>`,
  );
  return section(t('md.toc'), `<ol class="bp-toc">${items.join('')}</ol>`);
}

/** Одна честная фраза о том, что доступно: целиком, фрагмент или только сведения. */
function availabilityText(b) {
  if (view.isPdfBook(b)) return t('note.localPdf', { n: b.pageCount });
  if (b.source === 'ia') return t('note.ia');
  if (b.source === 'oa') return t(b.pdfUrl ? 'note.oaPdf' : 'note.oa');
  return t('note.' + view.accessKind(b));
}

function shelfButton(b, onShelf) {
  const label = t(onShelf ? 'shelf.remove' : 'shelf.add');
  return `<button type="button" class="btn btn-outline" data-bp="shelf" aria-pressed="${onShelf}">${ICONS.bookmark}<span>${esc(label)}</span></button>`;
}

const SOURCE_LINKS = {
  ol: (b) => getOpenLibraryUrl(b.key),
  ia: (b) => (getArchiveLinks(b.id) || {}).details,
  oa: (b) => getOpenAlexUrl(b.id),
  ws: (b) => wikisourcePageUrl(b.id),
};
const SOURCE_LABELS = { ol: 'md.source', ia: 'md.sourceIa', oa: 'md.sourceOa', ws: 'md.sourceWs' };

/** Ссылка «Источник данных» — туда, откуда взяты сведения о книге. */
function sourceHtml(b) {
  const href = SOURCE_LINKS[b.source] ? SOURCE_LINKS[b.source](b) : null;
  if (!href) return '';
  const label = t(SOURCE_LABELS[b.source]);
  return `<p class="bp-source"><a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a></p>`;
}

function crumbsHtml(b) {
  const genre = GENRES.find((g) => g.id === b.genre);
  const section = genre
    ? `<a href="#/genre/${esc(genre.id)}">${esc(genreName(genre))}</a><span aria-hidden="true">/</span>`
    : '';
  return `<nav class="crumbs" aria-label="${esc(t('nav.crumbs'))}"><a href="#/books">${esc(t('cat.crumb'))}</a><span aria-hidden="true">/</span>${section}<span>${esc(view.bookTitle(b))}</span></nav>`;
}

/**
 * Страница книги: том слева, сведения и действия справа, ниже — найденное, описание, страницы,
 * оглавление, темы и похожие издания (их дорисовывает views/book/index.js после загрузки).
 */
export function bookPageHtml(b, { hint = '', details = null, onShelf = false } = {}) {
  const authors = view.bookAuthors(b);
  // У изданий редакции автор и издатель совпадают — вторая строка повторила бы первую.
  const same = (a, b2) => a.trim().toLowerCase() === b2.trim().toLowerCase();
  const publisher = b.publisher && !same(b.publisher, authors) ? b.publisher : '';
  // У главы Викитеки вторая строка — сама глава: название книги уже в заголовке.
  const subtitle = b.source === 'ws' ? b.part : publisher;
  const source = sourceHtml(b);
  return `<div class="container bp">
      ${crumbsHtml(b)}
      <div class="bp-grid">
        <div class="bp-cover">${coverHtml(b, { size: 'L', hint })}</div>
        <div class="bp-info">
          <p class="bp-authors">${esc(authors)}</p>
          <h1 class="bp-title" id="bpTitle" tabindex="-1">${esc(b.source === 'ws' ? b.title : view.bookTitle(b))}</h1>
          ${subtitle ? `<p class="bp-publisher">${esc(subtitle)}</p>` : ''}
          <div class="bp-meta">${metaHtml(b)}</div>
          <p class="bp-note">${esc(availabilityText(b))}</p>
          <div class="bp-actions">${actionsHtml(b)}${shelfButton(b, onShelf)}</div>
          ${hitsHtml(b)}
          ${descSectionHtml(b, details)}
          ${pagesHtml(b)}
          ${tocHtml(b)}
          ${subjectsHtml(b)}
          ${source}
        </div>
      </div>
      <section class="bp-similar" id="bpSimilar" aria-labelledby="bpSimilarTitle" hidden></section>
    </div>`;
}
