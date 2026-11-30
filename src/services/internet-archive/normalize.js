/**
 * Приведение ответов Internet Archive к формату книги сайта.
 * Любое поле там бывает строкой или массивом, год — числом или строкой, а описание — HTML.
 * Поэтому каждое значение проверяется по типу, а идентификатор — регуляркой до подстановки в ссылки.
 */
import { isValidIaId } from '../open-library/normalize.js';
import { LANGUAGE_NAMES } from './query.js';

const MAX_AUTHORS = 4;
const MAX_SUBJECTS = 14;
const MAX_LANGUAGES = 12;
const MIN_YEAR = 1000;
const MAX_YEAR = 2100;

const CODE_BY_NAME = Object.fromEntries(
  Object.entries(LANGUAGE_NAMES).map(([code, name]) => [name.toLowerCase(), code]),
);

/** Строка или массив → массив непустых строк. */
export function textList(value) {
  return []
    .concat(value ?? [])
    .filter((v) => typeof v === 'string')
    .map((v) => v.trim())
    .filter(Boolean);
}

const firstText = (value) => textList(value)[0] || '';

/** Темы часто приходят одной строкой через «;» — делим, чтобы каждая стала ссылкой. */
const subjectList = (value) =>
  [...new Set(textList(value).flatMap((s) => s.split(';').map((x) => x.trim())))]
    .filter(Boolean)
    .slice(0, MAX_SUBJECTS);

function languageCodes(value) {
  const codes = textList(value).map((v) => {
    const lower = v.toLowerCase();
    return CODE_BY_NAME[lower] || (/^[a-z]{3}$/.test(lower) ? lower : null);
  });
  return [...new Set(codes.filter(Boolean))].slice(0, MAX_LANGUAGES);
}

/** Год берём из year, а если его нет — из начала date («1987-05-01», «1987»). */
export function parseArchiveYear(year, date) {
  const raw = typeof year === 'number' ? String(year) : firstText(year) || firstText(date);
  const match = /^\s*(\d{4})/.exec(raw);
  const n = match ? Number(match[1]) : NaN;
  return n >= MIN_YEAR && n <= MAX_YEAR ? n : null;
}

function positiveInt(value) {
  const n = typeof value === 'number' ? value : Number.parseInt(firstText(value), 10);
  return Number.isInteger(n) && n > 0 ? n : null;
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'", nbsp: ' ' };

/** Описание показывается как текст: теги убираем, абзацы сохраняем переносами строк. */
export function stripHtml(html) {
  return String(html || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h\d)>/gi, '\n\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (_, name) => ENTITIES[name])
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Общая часть для строки поиска и метаданных: у обоих ответов одни и те же имена полей.
 * @returns {object|null} книга сайта или null, если идентификатор негодный
 */
export function normalizeArchiveDoc(doc) {
  if (!doc || !isValidIaId(doc.identifier)) return null;
  const id = doc.identifier;
  return {
    source: 'ia',
    uid: 'ia:' + id,
    id,
    title: firstText(doc.title) || '—',
    authors: textList(doc.creator).slice(0, MAX_AUTHORS),
    year: parseArchiveYear(doc.year, doc.date),
    subjects: subjectList(doc.subject),
    languages: languageCodes(doc.language),
    pages: positiveInt(doc.imagecount),
    access: 'public',
    ia: [id],
  };
}

const RESTRICTED = ['inlibrary', 'printdisabled', 'lendinglibrary'];

/**
 * Ответ /metadata/<id>. Не тексты и книги «по записи» на сайте не прочитать — для них null,
 * и страница книги уводит в каталог, как для несуществующей.
 */
export function normalizeArchiveItem(raw, id) {
  const meta = raw && typeof raw === 'object' && raw.metadata;
  if (!meta || typeof meta !== 'object' || !isValidIaId(id)) return null;
  if (meta.mediatype && meta.mediatype !== 'texts') return null;
  if (textList(meta.collection).some((c) => RESTRICTED.includes(c))) return null;
  const book = normalizeArchiveDoc({ ...meta, identifier: id });
  if (!book) return null;
  const description = stripHtml(textList(meta.description).join('\n\n'));
  // В описании архива бывает служебное значение вроде номера тома («26») — без букв это не описание.
  return { ...book, description: /\p{L}/u.test(description) ? description : '' };
}
