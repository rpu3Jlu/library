/**
 * Режим чтения текстов Викитеки (#/read/ws/<pageid>): та же раскладка, что у текстовых книг фонда,
 * но одна страница Викитеки — одна «глава», без оглавления и прогресса по главам.
 * Разметка приходит уже очищенной (services/wikisource/sanitize.js) — сюда чужой HTML как есть не попадает.
 */
import { ICONS } from '../../core/icons.js';
import { escapeHtml as esc } from '../../core/html.js';
import { t } from '../../i18n/index.js';
import { getWikisourceText, wikisourcePageUrl } from '../../services/wikisource/index.js';
import { isAbortError } from '../../services/open-library/index.js';
import { stateHtml, errorText } from '../../ui/state-block.js';
import { el, reader } from './state.js';

const ws = { id: null, text: null, error: null, controller: null };

const loadingHtml = () =>
  '<span class="sk sk-line w90"></span><span class="sk sk-line w90 sk-gap"></span>'.repeat(4) +
  `<p class="sr-only" role="status">${esc(t('rd.wsLoading'))}</p>`;

function navHtml(pageUrl) {
  const source = pageUrl
    ? `<a class="btn btn-outline" href="${esc(pageUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.external}<span>${esc(t('act.wikisource'))}</span></a>`
    : '<span></span>';
  return `${source}<div class="rd-end"><button type="button" class="btn btn-red btn-sm" data-rd="back">${esc(t('rd.back'))}</button></div>
    <p class="rd-license">${esc(t('rd.wsNote'))}</p>`;
}

function bodyHtml() {
  if (ws.error) {
    const retry = { label: t('err.retry'), attrs: 'data-rd="ws-retry"', icon: 'refresh', primary: true };
    return stateHtml({ icon: 'alert', title: t('err.title'), text: errorText(ws.error), actions: [retry] });
  }
  return ws.text ? ws.text.html : loadingHtml();
}

/** Шапка и текст; при смене языка интерфейса вызывается повторно — без нового запроса. */
export function renderWikisource() {
  const text = ws.text;
  const pageUrl = wikisourcePageUrl(ws.id);
  el.rdSec.textContent = t('src.ws') + ' · ' + t('badge.ws');
  el.rdBook.textContent = text ? text.title : t('src.ws');
  el.rdPdf.hidden = true;
  el.rdExternal.href = pageUrl;
  el.rdExternal.setAttribute('aria-label', t('act.wikisource'));
  el.rdExternal.title = t('act.wikisource');
  el.rdKicker.textContent = text && text.part ? text.title : t('src.ws');
  el.rdChTitle.textContent = text ? text.part || text.title : '';
  el.rdContent.innerHTML = bodyHtml();
  el.rdToc.innerHTML = '';
  el.rdNav.innerHTML = text ? navHtml(pageUrl) : '';
}

async function load() {
  if (ws.controller) ws.controller.abort();
  const controller = new AbortController();
  ws.controller = controller;
  ws.error = null;
  const id = ws.id;
  try {
    ws.text = await getWikisourceText(id, { signal: controller.signal });
  } catch (err) {
    if (isAbortError(err)) return;
    ws.error = err;
  }
  if (ws.controller !== controller || reader.mode !== 'ws' || ws.id !== id) return;
  renderWikisource();
}

/** Открывает страницу; повторное открытие той же страницы (смена языка, «Назад») не перезагружает текст. */
export function startWikisource(id) {
  if (ws.id === id && ws.text) return;
  Object.assign(ws, { id, text: null, error: null });
  renderWikisource();
  load();
}

export function retryWikisource() {
  ws.error = null;
  renderWikisource();
  load();
}

export function stopWikisource() {
  if (ws.controller) ws.controller.abort();
  ws.controller = null;
}
