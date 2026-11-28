/**
 * «Продолжить чтение»: книги фонда, начатые в этом браузере. Один блок для главной и каталога —
 * чтобы вернуться к книге можно было с первого экрана.
 */
import { escapeHtml as esc } from '../core/html.js';
import { progress } from '../core/progress.js';
import { t, L } from '../i18n/index.js';
import { localBooks } from '../services/local-library.js';
import { coverHtml } from './cover.js';
import { hitLabel, readLocalHref } from './book-view.js';

const LIMIT = 4;

function itemHtml(b) {
  const p = progress.get(b.id);
  const pct = progress.percent(b);
  const where =
    b.format === 'pdf' ? hitLabel(b, p.last || 1) : L((b.chapters[p.last] || b.chapters[0]).title);
  return `<a class="cont-item" href="${esc(readLocalHref(b))}">${coverHtml(b)}
      <span class="cont-text"><b>${esc(L(b.title))}</b><small>${esc(where)} · ${pct}%</small>
      <span class="bcard-progress"><span style="width:${pct}%"></span></span></span></a>`;
}

/** Пустая строка, если читать нечего: вызывающий код просто не показывает блок. */
export function continueReadingHtml() {
  const books = localBooks()
    .filter((b) => progress.get(b.id) && progress.percent(b) < 100)
    .sort((a, b) => (progress.get(b.id).at || 0) - (progress.get(a.id).at || 0))
    .slice(0, LIMIT);
  if (!books.length) return '';
  return `<section class="shelf"><div class="shelf-head"><div class="shelf-title"><h2 id="contTitle">${esc(t('cont.title'))}</h2></div></div>
      <div class="cont-row">${books.map(itemHtml).join('')}</div></section>`;
}
