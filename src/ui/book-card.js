/**
 * Карточка книги — одна для главной, каталога, полок и подсказок, чтобы книга везде выглядела одинаково.
 * Объект книги кладётся в реестр, в разметке остаётся только uid (см. core/registry.js).
 */
import { escapeHtml as esc, highlight } from '../core/html.js';
import { progress } from '../core/progress.js';
import { register } from '../core/registry.js';
import { t } from '../i18n/index.js';
import { searchEngine } from '../services/search/engine.js';
import { accessKind, bookTitle, bookAuthors, readLocalHref, hitLabel, hitPos } from './book-view.js';
import { coverHtml } from './cover.js';
import { hitsFor, matchedTerms } from './search-context.js';

/**
 * У книг фонда подсвечиваем по основам слов (понимает латиницу и кириллицу, разные окончания),
 * у Open Library — простым совпадением подстроки.
 */
function marked(b, text, query) {
  if (b.source === 'local' && hitsFor(b.uid)) return searchEngine.markup(text, matchedTerms());
  return highlight(text, query);
}

/** Строка «стр. 3 · …найденный текст…» под карточкой книги фонда. */
function hitLineHtml(b) {
  const ctx = hitsFor(b.uid);
  if (!ctx || !ctx.pages.length) return '';
  const page = ctx.pages[0];
  const snippet = searchEngine.snippet(b.id, page, matchedTerms(), 120);
  if (!snippet) return '';
  return `<a class="bcard-hit" href="${esc(readLocalHref(b, hitPos(b, page)))}"><b>${esc(hitLabel(b, page))}</b> ${snippet}</a>`;
}

/** Одна строка о том, что с книгой можно сделать, — вместо набора значков и кнопок. */
function accessLine(b) {
  const kind = accessKind(b);
  if (kind === 'local') {
    return b.format === 'pdf'
      ? t('card.localPdf', { n: b.pageCount })
      : t('card.localText', { n: b.chapters.length });
  }
  return t('card.' + kind);
}

/**
 * Карточка — обложка и три строки: название, «автор, год», доступность. Действия живут в окне книги:
 * в сетке из десятков книг кнопки у каждой превращаются в шум.
 */
export function bookCard(b, { query = '', hint = '' } = {}) {
  register(b);
  const pct = accessKind(b) === 'local' ? progress.percent(b) : 0;
  const title = bookTitle(b);
  const byline = [bookAuthors(b), b.year].filter(Boolean).join(', ');
  return `<article class="bcard" data-uid="${esc(b.uid)}">
      <button type="button" class="bcard-cover" data-action="details" aria-label="${esc(t('act.detailsOf'))}: ${esc(title)}">
        ${coverHtml(b, { hint })}
      </button>
      <h3 class="bcard-title"><button type="button" data-action="details">${marked(b, title, query)}</button></h3>
      <p class="bcard-author">${marked(b, byline, query)}</p>
      <p class="bcard-access">${esc(accessLine(b))}</p>
      ${hitLineHtml(b)}
      ${pct ? `<div class="bcard-progress" title="${pct}%"><span style="width:${pct}%"></span></div>` : ''}
    </article>`;
}

/** Скелетоны держат место под карточки, пока идёт запрос: сетка не прыгает, когда приходят книги. */
export function skeletonCards(count) {
  const one = `<div class="bcard sk-card" aria-hidden="true"><span class="sk sk-cover"></span>
      <span class="sk sk-line w90"></span><span class="sk sk-line w50"></span><span class="sk sk-line w40"></span></div>`;
  return one.repeat(count);
}
