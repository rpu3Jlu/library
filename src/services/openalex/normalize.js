/**
 * Приведение работ OpenAlex к формату книги сайта.
 * Авторы и ссылки часто пустые, обложек нет вовсе, название может прийти с HTML-тегами,
 * а описание — только в виде «инвертированного индекса» слов. Всё это проверяется здесь,
 * до того как данные попадут в разметку.
 */
import { stripHtml } from '../internet-archive/normalize.js';
import { LANGUAGE_CODES } from './query.js';

const MAX_AUTHORS = 4;
const MAX_DESCRIPTION = 4000;
const MAX_WORDS = 3000;
const MIN_YEAR = 1000;
const MAX_YEAR = 2100;

const MARC_BY_CODE = Object.fromEntries(Object.entries(LANGUAGE_CODES).map(([marc, code]) => [code, marc]));

export const isValidOpenAlexId = (id) => typeof id === 'string' && /^W\d{1,12}$/.test(id);

/** «https://openalex.org/W123» → «W123»; всё, что не похоже на работу, отбрасывается. */
export function openAlexId(value) {
  const match = /^https:\/\/openalex\.org\/(W\d{1,12})$/.exec(String(value || ''));
  return match ? match[1] : null;
}

/** Ссылки приходят от издателей и репозиториев: пропускаем только http(s), чтобы не получить javascript:. */
export function safeHttpUrl(value) {
  if (typeof value !== 'string' || value.length > 2000) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

const text = (value) => (typeof value === 'string' ? stripHtml(value).replace(/\s+/g, ' ').trim() : '');

/**
 * Описание OpenAlex хранит как { слово: [позиции] } — собираем обратно в текст.
 * Позиции ограничены: огромный или битый индекс не должен вешать страницу.
 */
export function abstractText(index) {
  if (!index || typeof index !== 'object') return '';
  const words = [];
  for (const [word, positions] of Object.entries(index)) {
    if (!Array.isArray(positions)) continue;
    for (const pos of positions) {
      if (Number.isInteger(pos) && pos >= 0 && pos < MAX_WORDS) words[pos] = word;
    }
  }
  const joined = words.filter(Boolean).join(' ');
  return stripHtml(joined).slice(0, MAX_DESCRIPTION);
}

function year(value) {
  return Number.isInteger(value) && value >= MIN_YEAR && value <= MAX_YEAR ? value : null;
}

function authorList(authorships) {
  if (!Array.isArray(authorships)) return [];
  const names = authorships.map((a) => text(a && a.author && a.author.display_name)).filter(Boolean);
  return [...new Set(names)].slice(0, MAX_AUTHORS);
}

/** Тема работы и её более общие разделы: тема — для страницы книги, разделы — как темы для ссылок. */
function topicOf(primary) {
  if (!primary || typeof primary !== 'object') return { topic: '', subjects: [] };
  const name = (v) => text(v && typeof v === 'object' ? v.display_name : v);
  const topic = name(primary);
  const subjects = [...new Set([topic, name(primary.subfield), name(primary.field)].filter(Boolean))];
  return { topic, subjects };
}

function links(raw) {
  const best = raw.best_oa_location && typeof raw.best_oa_location === 'object' ? raw.best_oa_location : {};
  const oa = raw.open_access && typeof raw.open_access === 'object' ? raw.open_access : {};
  return {
    pdfUrl: safeHttpUrl(best.pdf_url),
    landingUrl: safeHttpUrl(best.landing_page_url) || safeHttpUrl(oa.oa_url),
    license: typeof best.license === 'string' ? best.license.slice(0, 40) : '',
  };
}

/** @returns {object|null} книга сайта или null, если идентификатор негодный */
export function normalizeOpenAlexWork(raw) {
  const id = raw && typeof raw === 'object' ? openAlexId(raw.id) : null;
  if (!id) return null;
  const marc = MARC_BY_CODE[raw.language];
  const book = {
    source: 'oa',
    uid: 'oa:' + id,
    id,
    title: text(raw.title || raw.display_name) || '—',
    authors: authorList(raw.authorships),
    year: year(raw.publication_year),
    languages: marc ? [marc] : [],
    ...topicOf(raw.primary_topic),
    ...links(raw),
    access: 'public',
  };
  // Описание есть только если его запросили (поле abstract_inverted_index в select).
  if ('abstract_inverted_index' in raw) book.description = abstractText(raw.abstract_inverted_index);
  return book;
}
