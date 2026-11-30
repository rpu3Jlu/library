/**
 * Значок доступа (в подсказках поиска) и кнопки действий на странице книги.
 * Набор кнопок зависит от того, что с книгой реально можно сделать: прочитать на сайте,
 * в Internet Archive, открыть фрагмент или только посмотреть сведения в Open Library.
 */
import { ICONS } from '../core/icons.js';
import { escapeHtml as esc } from '../core/html.js';
import { progress } from '../core/progress.js';
import { t } from '../i18n/index.js';
import { getArchiveLinks, getOpenLibraryUrl } from '../services/open-library/index.js';
import { safeHttpUrl } from '../services/openalex/normalize.js';
import { wikisourcePageUrl } from '../services/wikisource/index.js';
import { accessKind, firstIa, isPdfBook, localPdf, readLocalHref } from './book-view.js';

const BADGES = {
  local: { cls: 'b-local', icon: 'book', key: 'badge.local' },
  full: { cls: 'b-full', icon: 'check', key: 'badge.full' },
  fragment: { cls: 'b-fragment', icon: 'lock', key: 'badge.fragment' },
  none: { cls: 'b-none', icon: '', key: 'badge.none' },
  oa: { cls: 'b-full', icon: 'check', key: 'badge.oa' },
  ws: { cls: 'b-full', icon: 'book', key: 'badge.ws' },
};

export function badgeHtml(kind) {
  const b = BADGES[kind] || BADGES.none;
  return `<span class="badge ${b.cls}">${b.icon ? ICONS[b.icon] : ''}${esc(t(b.key))}</span>`;
}

const externalAttrs = 'target="_blank" rel="noopener noreferrer"';
const button = (cls, href, attrs, icon, label) =>
  `<a class="btn ${cls}" href="${esc(href)}" ${attrs}>${icon}<span>${esc(label)}</span></a>`;

function localActions(b) {
  const started = progress.get(b.id);
  const label = started && progress.percent(b) < 100 ? t('act.continue') : t('act.read');
  let html = button('btn-red', readLocalHref(b), '', ICONS.book, label);
  const pdf = localPdf(b);
  if (!pdf) return html;
  html += button('btn-outline', pdf, 'download', ICONS.download, t('act.pdf'));
  if (isPdfBook(b)) {
    html += button('btn-ghost', pdf, 'target="_blank" rel="noopener"', ICONS.external, t('act.openPdf'));
  }
  return html;
}

/**
 * У книг Open Library PDF в Internet Archive почти всегда есть, у произвольной записи архива — не всегда,
 * поэтому для неё вместо «Скачать PDF» ведём на страницу записи: там все форматы, что есть.
 */
function fullActions(b) {
  const ia = firstIa(b);
  const read = button('btn-red', `#/read/ia/${encodeURIComponent(ia)}`, '', ICONS.book, t('act.readFree'));
  const links = getArchiveLinks(ia);
  if (!links) return read;
  if (b.source === 'ia') {
    return read + button('btn-outline', links.details, externalAttrs, ICONS.external, t('act.archive'));
  }
  return read + button('btn-outline', links.pdf, externalAttrs, ICONS.download, t('act.pdf'));
}

/**
 * OpenAlex сам книг не хранит — только ссылки на издателя или репозиторий. Прямой PDF есть не всегда,
 * тогда ведём на страницу издателя. Ссылка проверяется ещё раз: снимок на полке мог пролежать долго.
 */
function openAlexActions(b) {
  const pdf = safeHttpUrl(b.pdfUrl);
  if (pdf) return button('btn-red', pdf, externalAttrs, ICONS.external, t('act.openPdf'));
  const landing = safeHttpUrl(b.landingUrl);
  return landing ? button('btn-red', landing, externalAttrs, ICONS.external, t('act.publisher')) : '';
}

/** Текст Викитеки читается на сайте; оригинал — на самой Викитеке (там правки и соседние главы). */
function wikisourceActions(b) {
  const read = button('btn-red', `#/read/ws/${encodeURIComponent(b.id)}`, '', ICONS.book, t('act.read'));
  const page = wikisourcePageUrl(b.id);
  return page ? read + button('btn-outline', page, externalAttrs, ICONS.external, t('act.wikisource')) : read;
}

export function actionsHtml(b) {
  const kind = accessKind(b);
  if (kind === 'local') return localActions(b);
  if (kind === 'full') return fullActions(b);
  if (kind === 'oa') return openAlexActions(b);
  if (kind === 'ws') return wikisourceActions(b);
  // Фрагмент и «нет электронной версии» ведут в Open Library: там издания и правила выдачи.
  const label = t(kind === 'fragment' ? 'act.fragment' : 'act.ol');
  return button('btn-outline', getOpenLibraryUrl(b.key), externalAttrs, ICONS.external, label);
}
