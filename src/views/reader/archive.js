/** Режим полных книг Open Library: встроенный просмотрщик Internet Archive. */
import { t } from '../../i18n/index.js';
import { getArchiveLinks } from '../../services/open-library/index.js';
import { bookTitle } from '../../ui/book-view.js';
import { el, reader } from './state.js';

// Встроенной странице нужны скрипты и всплывающие окна, но перенаправить наш сайт она не должна.
const SANDBOX = 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms';

function headerText(b) {
  if (!b) return t('rd.iaFallback');
  return bookTitle(b) + (b.authors && b.authors.length ? ' — ' + b.authors[0] : '');
}

export function renderArchive() {
  const links = getArchiveLinks(reader.iaId);
  el.rdSec.textContent = 'Internet Archive · ' + t('badge.full');
  el.rdBook.textContent = headerText(reader.book);
  el.rdPdf.hidden = false;
  el.rdPdf.href = links.pdf;
  el.rdPdf.removeAttribute('download');
  el.rdPdf.setAttribute('target', '_blank');
  el.rdExternal.href = links.details;
  el.rdExternal.setAttribute('aria-label', t('act.archive'));
  el.rdExternal.title = t('act.archive');
  el.rdFootText.textContent = t('rd.iaNote');
  el.rdFoot.hidden = false;

  // iframe пересоздаём только при смене книги: смена языка интерфейса не должна перезагружать книгу.
  const current = el.rdFrame.querySelector('iframe');
  if (current && current.dataset.ia === reader.iaId) return;
  if (current) current.remove();
  el.rdFrame.classList.remove('loaded');
  const frame = document.createElement('iframe');
  frame.dataset.ia = reader.iaId;
  frame.src = links.embed;
  frame.title = el.rdBook.textContent;
  frame.allow = 'fullscreen';
  frame.setAttribute('allowfullscreen', '');
  frame.referrerPolicy = 'no-referrer-when-downgrade';
  frame.setAttribute('sandbox', SANDBOX);
  frame.addEventListener('load', () => el.rdFrame.classList.add('loaded'));
  el.rdFrame.appendChild(frame);
}

export function removeArchiveFrame() {
  const frame = el.rdFrame.querySelector('iframe');
  if (frame) frame.remove();
}
