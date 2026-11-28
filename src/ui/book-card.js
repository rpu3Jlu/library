/**
 * Карточка книги — одна для главной, каталога, полок и подсказок, чтобы книга везде выглядела одинаково.
 * Объект книги кладётся в реестр, в разметке остаётся только uid (см. core/registry.js).
 */
import { ICONS } from '../core/icons.js';
import { escapeHtml as esc, highlight } from '../core/html.js';
import { progress } from '../core/progress.js';
import { register } from '../core/registry.js';
import { t, languageName } from '../i18n/index.js';
import { searchEngine } from '../services/search/engine.js';
import { accessKind, bookTitle, bookAuthors, readLocalHref, hitLabel, hitPos } from './book-view.js';
import { badgeHtml, formatBadge, actionsHtml } from './book-actions.js';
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

function metaHtml(b) {
  const langs = (b.languages || []).slice(0, 2).map(languageName).join(', ');
  const year = b.year ? esc(b.year) : esc(t('meta.noYear'));
  const type = b.source === 'local' ? `<span>${ICONS.layers}${esc(t('type.' + b.type))}</span>` : '';
  return `<span>${ICONS.calendar}${year}</span>${langs ? `<span>${ICONS.globe}${esc(langs)}</span>` : ''}${type}`;
}

export function bookCard(b, { query = '', hint = '' } = {}) {
  register(b);
  const kind = accessKind(b);
  const pct = kind === 'local' ? progress.percent(b) : 0;
  const title = bookTitle(b);
  return `<article class="bcard" data-uid="${esc(b.uid)}">
      <button type="button" class="bcard-cover" data-action="details" aria-label="${esc(t('act.detailsOf'))}: ${esc(title)}">
        ${kind === 'local' ? `<span class="bcard-flag">${badgeHtml('local')}</span>` : ''}
        ${coverHtml(b, { hint })}
      </button>
      <div class="bcard-body">
        <h3 class="bcard-title"><button type="button" data-action="details">${marked(b, title, query)}</button></h3>
        <p class="bcard-author">${marked(b, bookAuthors(b), query)}</p>
        <p class="bcard-meta">${metaHtml(b)}</p>
        <div class="bcard-badges">${kind === 'local' ? formatBadge(b) : badgeHtml(kind)}</div>
        ${hitLineHtml(b)}
        ${pct ? `<div class="bcard-progress" title="${pct}%"><span style="width:${pct}%"></span></div>` : ''}
        <div class="bcard-actions">${actionsHtml(b)}</div>
      </div>
    </article>`;
}

/** Скелетоны держат место под карточки, пока идёт запрос: сетка не прыгает, когда приходят книги. */
export function skeletonCards(count) {
  const one = `<div class="bcard sk-card" aria-hidden="true"><div class="cover sk"></div>
      <div class="bcard-body"><span class="sk sk-line w90"></span><span class="sk sk-line w50"></span><span class="sk sk-line w40"></span><span class="sk sk-btn"></span></div></div>`;
  return one.repeat(count);
}
