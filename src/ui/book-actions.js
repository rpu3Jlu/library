/**
 * Значки доступа и кнопки действий книги. Набор кнопок зависит от того, что с книгой реально можно
 * сделать: прочитать на сайте, в Internet Archive, только фрагмент или только посмотреть сведения.
 */
import { ICONS } from '../core/icons.js';
import { escapeHtml as esc } from '../core/html.js';
import { progress } from '../core/progress.js';
import { t } from '../i18n/index.js';
import { getArchiveLinks, getOpenLibraryUrl } from '../services/open-library/index.js';
import { accessKind, firstIa, isPdfBook, localPdf, readLocalHref } from './book-view.js';

const BADGES = {
  local: { cls: 'b-local', icon: 'book', key: 'badge.local' },
  full: { cls: 'b-full', icon: 'check', key: 'badge.full' },
  fragment: { cls: 'b-fragment', icon: 'lock', key: 'badge.fragment' },
  none: { cls: 'b-none', icon: '', key: 'badge.none' },
};

export function badgeHtml(kind) {
  const b = BADGES[kind] || BADGES.none;
  return `<span class="badge ${b.cls}">${b.icon ? ICONS[b.icon] : ''}${esc(t(b.key))}</span>`;
}

/** Второй значок книги фонда: «PDF · N стр.» у сканов, «Полная книга» у текстовых. */
export const formatBadge = (b) =>
  isPdfBook(b)
    ? `<span class="badge b-full">${ICONS.download}${esc(t('badge.pdf', { n: b.pageCount }))}</span>`
    : `<span class="badge b-full">${ICONS.check}${esc(t('badge.full'))}</span>`;

export const badgesFor = (b) =>
  accessKind(b) === 'local' ? badgeHtml('local') + formatBadge(b) : badgeHtml(accessKind(b));

const externalAttrs = 'target="_blank" rel="noopener noreferrer"';

/** В карточке места мало — вторичное действие становится иконкой; в окне книги — полноценной кнопкой. */
function downloadLink(href, inModal, attrs) {
  const label = esc(t('act.pdf'));
  return inModal
    ? `<a class="btn btn-outline" href="${esc(href)}" ${attrs}>${ICONS.download}<span>${label}</span></a>`
    : `<a class="icon-btn sm" href="${esc(href)}" ${attrs} title="${label}" aria-label="${label}">${ICONS.download}</a>`;
}

function localActions(b, inModal, size) {
  const started = progress.get(b.id);
  const label = started && progress.percent(b) < 100 ? t('act.continue') : t('act.read');
  const pdf = localPdf(b);
  let html = `<a class="btn btn-red${size}" href="${esc(readLocalHref(b))}">${ICONS.book}<span>${esc(label)}</span></a>`;
  if (!pdf) return html;
  html += downloadLink(pdf, inModal, 'download');
  if (inModal && isPdfBook(b)) {
    html += `<a class="btn btn-soft" href="${esc(pdf)}" target="_blank" rel="noopener">${ICONS.external}<span>${esc(t('act.openPdf'))}</span></a>`;
  }
  return html;
}

function fullActions(b, inModal, size) {
  const read = `<a class="btn btn-red${size}" href="#/read/ia/${encodeURIComponent(firstIa(b))}">${ICONS.book}<span>${esc(t('act.readFree'))}</span></a>`;
  const links = getArchiveLinks(firstIa(b));
  return links ? read + downloadLink(links.pdf, inModal, externalAttrs) : read;
}

export function actionsHtml(b, { inModal = false } = {}) {
  const kind = accessKind(b);
  const size = inModal ? '' : ' btn-sm';
  if (kind === 'local') return localActions(b, inModal, size);
  if (kind === 'full') return fullActions(b, inModal, size);
  const olUrl = esc(getOpenLibraryUrl(b.key));
  if (kind === 'fragment') {
    return `<a class="btn btn-outline${size}" href="${olUrl}" ${externalAttrs}><span>${esc(t('act.fragment'))}</span>${ICONS.external}</a>`;
  }
  // Электронной версии нет: в карточке ведём в окно со сведениями, в окне — на страницу Open Library.
  return inModal
    ? `<a class="btn btn-outline" href="${olUrl}" ${externalAttrs}><span>${esc(t('act.ol'))}</span>${ICONS.external}</a>`
    : `<button type="button" class="btn btn-soft btn-sm" data-action="details">${ICONS.info}<span>${esc(t('act.details'))}</span></button>`;
}
