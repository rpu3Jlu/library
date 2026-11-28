/** Режим чтения текстовых книг фонда: главы, оглавление, размер шрифта, переход к следующей главе. */
import { ICONS } from '../../core/icons.js';
import { escapeHtml as esc } from '../../core/html.js';
import { store } from '../../core/storage.js';
import { progress } from '../../core/progress.js';
import { t, L, getLang } from '../../i18n/index.js';
import { localPdf } from '../../ui/book-view.js';
import { el, reader, FONT, chapterHref } from './state.js';

export function setFont(size) {
  reader.fontSize = Math.min(FONT.max, Math.max(FONT.min, size));
  store.set('eb-fs', reader.fontSize);
  el.rdContent.style.setProperty('--rfs', reader.fontSize + 'px');
}

/** Абзац — строка, блок кода — { code }. Если перевода главы нет, показываем русский текст. */
function contentHtml(chapter) {
  const lang = getLang();
  const blocks =
    chapter.content[lang] && chapter.content[lang].length ? chapter.content[lang] : chapter.content.ru;
  let first = true; // класс first — у первого абзаца текста, даже если глава начинается с кода
  return blocks
    .map((block) => {
      if (block && typeof block === 'object' && typeof block.code === 'string') {
        return `<pre><code>${esc(block.code)}</code></pre>`;
      }
      const cls = first ? ' class="first"' : '';
      first = false;
      return `<p${cls}>${esc(block)}</p>`;
    })
    .join('');
}

function tocHtml(b, current) {
  const done = (progress.get(b.id) || { max: -1 }).max;
  const items = b.chapters.map((c, i) => {
    const isDone = i <= done && i !== current;
    const cls = [i === current ? 'active' : '', isDone ? 'done' : ''].join(' ').trim();
    const aria = i === current ? ' aria-current="page"' : '';
    return `<a href="${chapterHref(b, i)}" class="${cls}"${aria}><i>${isDone ? '✓' : i + 1}</i><span>${esc(L(c.title))}</span></a>`;
  });
  return `<h2 class="rd-side-h">${esc(t('rd.toc'))}</h2>` + items.join('');
}

function navHtml(b, ch) {
  const n = b.chapters.length;
  let nav =
    ch > 0
      ? `<a class="btn btn-outline" href="${chapterHref(b, ch - 1)}">${ICONS.arrowL}<span>${esc(t('rd.prev'))}</span></a>`
      : '<span></span>';
  if (ch < n - 1) {
    const next = esc(L(b.chapters[ch + 1].title));
    nav += `<a class="btn btn-red" href="${chapterHref(b, ch + 1)}"><span>${esc(t('rd.next'))}: ${next}</span>${ICONS.arrow}</a>`;
  } else {
    nav += `<div class="rd-end"><b>🎓 ${esc(t('rd.end'))}</b><button type="button" class="btn btn-red btn-sm" data-rd="back">${esc(t('rd.back'))}</button></div>`;
  }
  return nav;
}

export function renderText() {
  const b = reader.book;
  const ch = reader.chapter;
  const chapter = b.chapters[ch];
  const pdf = localPdf(b);
  el.rdPdf.hidden = !pdf;
  if (pdf) {
    el.rdPdf.href = pdf;
    el.rdPdf.setAttribute('download', '');
    el.rdPdf.removeAttribute('target');
  }
  el.rdProg.style.width = ((ch + 1) / b.chapters.length) * 100 + '%';
  el.rdKicker.textContent = t('rd.chapter', { i: ch + 1, n: b.chapters.length });
  el.rdChTitle.textContent = L(chapter.title);
  el.rdContent.innerHTML = contentHtml(chapter);
  el.rdToc.innerHTML = tocHtml(b, ch);
  el.rdNav.innerHTML = navHtml(b, ch);
}
