/**
 * Приведение ответов Open Library к своему формату. Данные чужие и бывают любыми,
 * поэтому каждое поле проверяется по типу, а идентификаторы — регулярками до подстановки в ссылки.
 */
const ACCESS_VALUES = ['public', 'borrowable', 'printdisabled', 'unclassified', 'no_ebook'];

export const isValidWorkKey = (key) => typeof key === 'string' && /^\/works\/OL\d+W$/.test(key);
export const isValidIaId = (id) => typeof id === 'string' && /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(id);

export const strList = (value, limit) =>
  Array.isArray(value) ? value.filter((v) => typeof v === 'string').slice(0, limit) : [];

export function normalizeDoc(doc) {
  if (!doc || !isValidWorkKey(doc.key)) return null;
  return {
    source: 'ol',
    uid: 'ol:' + doc.key,
    key: doc.key,
    title: typeof doc.title === 'string' && doc.title.trim() ? doc.title.trim() : '—',
    authors: strList(doc.author_name, 4),
    year: Number.isInteger(doc.first_publish_year) ? doc.first_publish_year : null,
    coverId: Number.isInteger(doc.cover_i) && doc.cover_i > 0 ? doc.cover_i : null,
    subjects: strList(doc.subject, 14),
    languages: strList(doc.language, 12).filter((c) => /^[a-z]{3}$/.test(c)),
    editionCount: Number.isInteger(doc.edition_count) ? doc.edition_count : null,
    pages: Number.isInteger(doc.number_of_pages_median) ? doc.number_of_pages_median : null,
    access: ACCESS_VALUES.includes(doc.ebook_access) ? doc.ebook_access : 'no_ebook',
    ia: strList(doc.ia, 3).filter(isValidIaId),
  };
}

/** description у произведения бывает строкой или объектом { type, value }. */
export function extractText(value) {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && typeof value.value === 'string') return value.value;
  return '';
}

export function normalizeWork(raw, key) {
  const data = raw && typeof raw === 'object' ? raw : {};
  const isRedirect = data.type && data.type.key === '/type/redirect' && isValidWorkKey(data.location);
  return {
    key,
    title: typeof data.title === 'string' ? data.title : '',
    description: extractText(data.description).trim(),
    subjects: strList(data.subjects, 20),
    covers: Array.isArray(data.covers) ? data.covers.filter((c) => Number.isInteger(c) && c > 0) : [],
    firstPublishDate: typeof data.first_publish_date === 'string' ? data.first_publish_date : '',
    // Объединённые записи Open Library отвечают «перенаправлением» на актуальный ключ.
    redirect: isRedirect ? data.location : null,
  };
}
