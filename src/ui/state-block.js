/**
 * Блоки состояний: «ничего не найдено», ошибка, примечание.
 * attrs и extraHtml собираются только из своих строк — внешние данные сюда не передаются.
 */
import { ICONS } from '../core/icons.js';
import { escapeHtml as esc } from '../core/html.js';
import { t } from '../i18n/index.js';

const actionButton = (a) =>
  `<button type="button" class="btn ${a.primary ? 'btn-red' : 'btn-outline'}" ${a.attrs}>${a.icon ? ICONS[a.icon] : ''}<span>${esc(a.label)}</span></button>`;

export function stateHtml({
  icon = 'search',
  title = '',
  text = '',
  list = [],
  actions = [],
  extraHtml = '',
}) {
  return `<div class="state" role="status">
      <div class="state-ico">${ICONS[icon] || ICONS.info}</div>
      <h3>${esc(title)}</h3>
      ${text ? `<p>${esc(text)}</p>` : ''}
      ${extraHtml}
      ${list.length ? `<ul>${list.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : ''}
      ${actions.length ? `<div class="state-actions">${actions.map(actionButton).join('')}</div>` : ''}
    </div>`;
}

export function alertHtml(kind, text, actionHtml = '') {
  const isError = kind === 'error';
  return `<div class="alert${isError ? ' alert-error' : ''}" role="${isError ? 'alert' : 'note'}">
      ${isError ? ICONS.alert : ICONS.info}<div class="alert-body"><span>${esc(text)}</span>${actionHtml}</div></div>`;
}

/** Текст ошибки сети по её коду (offline, timeout…) на текущем языке. */
export const errorText = (err) => t('err.' + ((err && err.code) || 'unknown'));
