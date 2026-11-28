/**
 * Разметка окна «Подробнее о книге». Отдельно от поведения окна (фокус, загрузка, закрытие),
 * чтобы шаблон можно было менять, не рискуя сломать доступность.
 */
import { GENRES } from '../config/catalog.js';
import { ICONS } from '../core/icons.js';
import { escapeHtml as esc } from '../core/html.js';
import { buildHash } from '../core/url-state.js';
import { t, L, languageName, subjectLabel } from '../i18n/index.js';
import { getOpenLibraryUrl } from '../services/open-library/index.js';
import { searchEngine } from '../services/search/engine.js';
import * as view from './book-view.js';
import { badgesFor, actionsHtml } from './book-actions.js';
import { coverHtml } from './cover.js';
import { hitsFor, matchedTerms } from './search-context.js';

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
  return (
    metaItem(t('md.year'), b.year || t('meta.noYear')) +
    metaItem(t('md.langs'), langs || '—') +
    metaItem(t('md.editions'), b.editionCount) +
    metaItem(t('md.pages'), b.pages)
  );
}

/** details: null | 'loading' | { error } | ответ getBookDetails — только для книг Open Library. */
function descHtml(b, details) {
  if (b.source === 'local') return `<p>${esc(L(b.description))}</p>`;
  if (details === 'loading') {
    return '<span class="sk sk-line w90"></span><span class="sk sk-line w90 sk-gap"></span><span class="sk sk-line w70 sk-gap"></span>';
  }
  if (details && details.error) {
    return `<p>${esc(t('md.descErr'))} <button type="button" class="md-toggle" data-md="retry">${esc(t('err.retry'))}</button></p>`;
  }
  const html = details && details.description ? descriptionHtml(details.description) : '';
  return html || `<p class="md-empty">${esc(t('md.noDesc'))}</p>`;
}

const section = (title, body) => `<div class="md-section"><h3>${esc(title)}</h3>${body}</div>`;

function hitsHtml(b) {
  const ctx = hitsFor(b.uid);
  if (!ctx || !ctx.pages.length) return '';
  const items = ctx.pages.slice(0, 6).map((p) => {
    const text = searchEngine.snippet(b.id, p, matchedTerms(), 150);
    return `<li><a href="${esc(view.readLocalHref(b, view.hitPos(b, p)))}"><b>${esc(view.hitLabel(b, p))}</b><span>${text}</span></a></li>`;
  });
  return section(t('md.hits'), `<ul class="md-hits">${items.join('')}</ul>`);
}

/** Миниатюры страниц PDF: клик открывает читалку на этой странице. */
function pagesHtml(b) {
  if (!view.isPdfBook(b) || !view.hasPageImages(b)) return '';
  const thumbs = Array.from({ length: b.pageCount }, (_, i) => {
    const n = i + 1;
    return `<a href="${esc(view.readLocalHref(b, n))}" aria-label="${esc(view.hitLabel(b, n))}">
        <span class="md-thumb" style="aspect-ratio:1/${b.ratios[i]}"><img src="${esc(view.pageImage(b, n))}" alt="" loading="lazy" decoding="async"></span>
        <small>${n}</small></a>`;
  });
  return section(t('md.pagesTitle'), `<div class="md-pages">${thumbs.join('')}</div>`);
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
  return section(t('md.subjects'), `<div class="md-subjects">${links.join('')}</div>`);
}

function tocHtml(b) {
  if (b.source !== 'local' || view.isPdfBook(b)) return '';
  const items = b.chapters.map(
    (c, i) =>
      `<li><a href="#/read/local/${encodeURIComponent(b.id)}/${i}"><i>${i + 1}</i>${esc(L(c.title))}</a></li>`,
  );
  return section(t('md.toc'), `<ol class="md-toc">${items.join('')}</ol>`);
}

function noteHtml(b) {
  const kind = view.accessKind(b);
  const pdfBook = view.isPdfBook(b);
  const icons = {
    local: pdfBook ? ICONS.download : ICONS.book,
    full: ICONS.check,
    fragment: ICONS.lock,
    none: ICONS.info,
  };
  const text = pdfBook ? t('note.localPdf', { n: b.pageCount }) : t('note.' + kind);
  return `<div class="note note-${kind}">${icons[kind]}<p>${esc(text)}</p></div>`;
}

export function modalHtml(b, { hint = '', details = null } = {}) {
  const source =
    b.source === 'ol'
      ? `<p class="md-source">${ICONS.info}<a href="${esc(getOpenLibraryUrl(b.key))}" target="_blank" rel="noopener noreferrer">${esc(t('md.source'))}</a></p>`
      : '';
  return `<div class="md-grid">
      <div class="md-cover">${coverHtml(b, { size: 'L', hint, large: true })}</div>
      <div>
        <div class="md-badges">${badgesFor(b)}</div>
        <h2 class="md-title" id="mdTitle">${esc(view.bookTitle(b))}</h2>
        <p class="md-authors">${esc(view.bookAuthors(b))}</p>
        ${b.publisher ? `<p class="md-publisher">${ICONS.book}<span>${esc(b.publisher)}</span></p>` : ''}
        <div class="md-meta">${metaHtml(b)}</div>
        ${noteHtml(b)}
        <div class="md-actions">${actionsHtml(b, { inModal: true })}</div>
        ${hitsHtml(b)}
        ${section(t('md.desc'), `<div class="md-desc" id="mdDesc">${descHtml(b, details)}</div><button type="button" class="md-toggle" data-md="toggle" hidden></button>`)}
        ${pagesHtml(b)}
        ${tocHtml(b)}
        ${subjectsHtml(b)}
        ${source}
      </div>
    </div>`;
}
