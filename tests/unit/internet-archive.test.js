import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { buildArchiveQuery, archiveSort } from '../../src/services/internet-archive/query.js';
import {
  normalizeArchiveDoc,
  normalizeArchiveItem,
  parseArchiveYear,
  stripHtml,
} from '../../src/services/internet-archive/normalize.js';
import {
  searchArchive,
  getArchiveItem,
  getArchiveCoverUrl,
} from '../../src/services/internet-archive/index.js';
import { clearCache } from '../../src/services/open-library/cache.js';
import { ApiError } from '../../src/services/open-library/errors.js';
import { mergeRemote, searchRemote } from '../../src/services/remote-search.js';
import { normalizeState, useLocal, useOl, useRemote } from '../../src/core/url-state.js';
import { mergePage } from '../../src/core/paging.js';
import { shelf } from '../../src/core/shelf.js';
import { bookHref, accessKind } from '../../src/ui/book-view.js';

const FILTER = 'mediatype:texts AND NOT collection:(inlibrary OR printdisabled OR lendinglibrary)';

describe('buildArchiveQuery', () => {
  it('чистит ввод и всегда добавляет фильтр свободных текстов', () => {
    const t = 'title x OR a b';
    expect(buildArchiveQuery({ q: 'title:"x" OR (a && b)*' })).toBe(
      `(title:(${t}) OR creator:(${t}) OR subject:(${t})) AND ${FILTER}`,
    );
  });
  it('поля поиска, темы, язык и годы', () => {
    const q = buildArchiveQuery({
      title: 'Капитал',
      author: 'Маркс',
      subject: ['economics', ''],
      language: 'rus',
      yearFrom: 1900,
      yearTo: 1950,
    });
    expect(q).toBe(
      'title:"Капитал" AND creator:"Маркс" AND subject:"economics" AND language:(rus OR Russian) ' +
        `AND year:[1900 TO 1950] AND ${FILTER}`,
    );
  });
  it('язык ищется и кодом, и английским названием', () => {
    expect(buildArchiveQuery({ language: 'uzb' })).toContain('language:(uzb OR Uzbek)');
    expect(buildArchiveQuery({ language: 'eng' })).toContain('language:(eng OR English)');
    expect(buildArchiveQuery({ language: 'fre' })).toContain('language:fre');
    expect(buildArchiveQuery({ language: 'russian' })).toBe('');
  });
  it('открытый диапазон лет и тема строкой', () => {
    expect(buildArchiveQuery({ subject: 'law', yearTo: 1990 })).toBe(
      `subject:"law" AND year:[* TO 1990] AND ${FILTER}`,
    );
  });
  it('без условий пользователя запрос пустой', () => {
    expect(buildArchiveQuery({ q: '  ', subject: [] })).toBe('');
  });
  it('сортировка: новые, старые, по названию, по умолчанию — популярные', () => {
    expect(archiveSort('new')).toBe('year desc');
    expect(archiveSort('old')).toBe('year asc');
    expect(archiveSort('title')).toBe('titleSorter asc');
    expect(archiveSort('')).toBe('downloads desc');
    expect(archiveSort('junk')).toBe('downloads desc');
  });
});

describe('normalize Internet Archive', () => {
  it('поля строкой и массивом приводятся к одному виду', () => {
    const book = normalizeArchiveDoc({
      identifier: 'kapital_1906',
      title: ['  Капитал ', 'x'],
      creator: 'Маркс, Карл',
      year: '1906',
      language: ['Russian', 'eng', 'Klingon'],
      subject: 'economics; capital ;economics',
      imagecount: '412',
    });
    expect(book).toEqual({
      source: 'ia',
      uid: 'ia:kapital_1906',
      id: 'kapital_1906',
      title: 'Капитал',
      authors: ['Маркс, Карл'],
      year: 1906,
      subjects: ['economics', 'capital'],
      languages: ['rus', 'eng'],
      pages: 412,
      access: 'public',
      ia: ['kapital_1906'],
    });
  });
  it('авторов не больше четырёх, пустые поля — значения по умолчанию', () => {
    const book = normalizeArchiveDoc({ identifier: 'a1', creator: ['1', '2', '3', '4', '5', 7] });
    expect(book.authors).toEqual(['1', '2', '3', '4']);
    expect(book).toMatchObject({ title: '—', year: null, pages: null, subjects: [], languages: [] });
  });
  it('негодный идентификатор отбрасывается', () => {
    expect(normalizeArchiveDoc({ identifier: 'javascript:alert(1)' })).toBeNull();
    expect(normalizeArchiveDoc({ identifier: '../etc' })).toBeNull();
    expect(normalizeArchiveDoc({ title: 'без id' })).toBeNull();
    expect(normalizeArchiveDoc(null)).toBeNull();
  });
  it('год из year или из начала date, мусор — null', () => {
    expect(parseArchiveYear(1987)).toBe(1987);
    expect(parseArchiveYear(undefined, '1987-05-01')).toBe(1987);
    expect(parseArchiveYear(['199u'])).toBeNull();
    expect(parseArchiveYear('0012')).toBeNull();
  });
  it('описание без тегов, абзацы сохраняются', () => {
    expect(stripHtml('<p>Раз &amp; два</p><p>три<br>четыре<script>x</script></p>')).toBe(
      'Раз & два\n\nтри\nчетыреx',
    );
  });
  it('метаданные: описание, отказ для не-текстов и книг по записи', () => {
    const item = normalizeArchiveItem(
      { metadata: { title: 'T', date: '1950', description: ['<b>Один</b>', 'Два'], mediatype: 'texts' } },
      'id1',
    );
    expect(item).toMatchObject({ uid: 'ia:id1', title: 'T', year: 1950, description: 'Один\n\nДва' });
    const numeric = normalizeArchiveItem({ metadata: { title: 'T', description: '26' } }, 'id1');
    expect(numeric.description).toBe('');
    expect(normalizeArchiveItem({ metadata: { mediatype: 'movies' } }, 'id1')).toBeNull();
    expect(normalizeArchiveItem({ metadata: { collection: ['inlibrary'] } }, 'id1')).toBeNull();
    expect(normalizeArchiveItem({}, 'id1')).toBeNull();
    expect(normalizeArchiveItem({ metadata: {} }, 'bad id')).toBeNull();
  });
  it('обложка только для проверенного идентификатора', () => {
    expect(getArchiveCoverUrl('kapital_1906')).toBe('https://archive.org/services/img/kapital_1906');
    expect(getArchiveCoverUrl('a/b')).toBeNull();
  });
});

describe('API Internet Archive', () => {
  beforeEach(() => clearCache());
  afterEach(() => vi.unstubAllGlobals());

  const respond = (body, status = 200) =>
    vi.fn(async () => ({ ok: status < 400, status, json: async () => body }));

  it('строит адрес поиска и разбирает ответ', async () => {
    const fetchMock = respond({
      response: { numFound: 2, docs: [{ identifier: 'ok1' }, { identifier: 'b d' }] },
    });
    vi.stubGlobal('fetch', fetchMock);
    const res = await searchArchive({ subject: 'economics', sort: 'new', page: 2, limit: 10 });
    const url = new URL(fetchMock.mock.calls[0][0]);
    expect(url.origin + url.pathname).toBe('https://archive.org/advancedsearch.php');
    expect(url.searchParams.get('q')).toBe(`subject:"economics" AND ${FILTER}`);
    expect(url.searchParams.getAll('fl[]')).toContain('imagecount');
    expect(url.searchParams.get('sort[]')).toBe('year desc');
    expect(url.searchParams.get('rows')).toBe('10');
    expect(url.searchParams.get('page')).toBe('2');
    expect(res).toMatchObject({ numFound: 2, page: 2, limit: 10 });
    expect(res.docs.map((d) => d.id)).toEqual(['ok1']);
  });
  it('пустой запрос не уходит в сеть', async () => {
    const fetchMock = respond({});
    vi.stubGlobal('fetch', fetchMock);
    expect((await searchArchive({})).docs).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it('кривой ответ поиска — ошибка parse', async () => {
    vi.stubGlobal('fetch', respond({ nope: true }));
    await expect(searchArchive({ q: 'x' })).rejects.toMatchObject({ code: 'parse' });
  });
  it('запись по идентификатору; негодный идентификатор в сеть не уходит', async () => {
    const fetchMock = respond({ metadata: { title: 'Книга', mediatype: 'texts' } });
    vi.stubGlobal('fetch', fetchMock);
    expect(await getArchiveItem('book_1')).toMatchObject({ uid: 'ia:book_1', title: 'Книга' });
    expect(fetchMock.mock.calls[0][0]).toBe('https://archive.org/metadata/book_1');
    await expect(getArchiveItem('a b')).rejects.toBeInstanceOf(ApiError);
  });
});

const olDoc = (n, ia = []) => ({ source: 'ol', uid: `ol:/works/OL${n}W`, key: `/works/OL${n}W`, ia });
const iaDoc = (id) => ({ source: 'ia', uid: 'ia:' + id, id, ia: [id] });
const page = (docs, numFound) => ({ docs, numFound, page: 1, limit: 20 });

describe('объединение выдачи', () => {
  it('чередует книги, складывает numFound и убирает сканы, уже показанные Open Library', () => {
    const res = mergeRemote([
      page([olDoc(1, ['scan1']), olDoc(2)], 100),
      page([iaDoc('scan1'), iaDoc('a'), iaDoc('b')], 50),
    ]);
    expect(res.docs.map((d) => d.uid)).toEqual(['ol:/works/OL1W', 'ia:a', 'ol:/works/OL2W', 'ia:b']);
    expect(res).toMatchObject({ numFound: 150, page: 1, limit: 20 });
  });
  it('догрузка следующей страницы не дублирует книги архива', () => {
    const first = mergePage({ docs: [] }, page([iaDoc('a')], 5), 1, false);
    const next = mergePage(first, page([iaDoc('a'), iaDoc('b')], 5), 2, true);
    expect(next.fresh.map((d) => d.id)).toEqual(['b']);
  });

  beforeEach(() => clearCache());
  afterEach(() => vi.unstubAllGlobals());

  const byHost = (ol, ia) =>
    vi.fn(async (url) => {
      // OpenAlex в этих тестах отвечает пустой выдачей: проверяется пара Open Library + архив.
      if (url.includes('openalex.org'))
        return { ok: true, status: 200, json: async () => ({ meta: { count: 0 }, results: [] }) };
      const body = url.includes('archive.org') ? ia : ol;
      if (body instanceof Error) throw body;
      return { ok: true, status: 200, json: async () => body };
    });

  it('src=ia ходит только в архив, src=ol — только в Open Library, local — никуда', async () => {
    const fetchMock = byHost({ numFound: 0, docs: [] }, { response: { numFound: 0, docs: [] } });
    vi.stubGlobal('fetch', fetchMock);
    await searchRemote({ q: 'law' }, 'ia');
    expect(fetchMock.mock.calls.every(([u]) => u.startsWith('https://archive.org/'))).toBe(true);
    fetchMock.mockClear();
    await searchRemote({ q: 'law' }, 'ol');
    expect(fetchMock.mock.calls.every(([u]) => u.startsWith('https://openlibrary.org/'))).toBe(true);
    fetchMock.mockClear();
    expect((await searchRemote({ q: 'law' }, 'local')).docs).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it('все источники: если один не ответил, показываем второй', async () => {
    vi.stubGlobal(
      'fetch',
      byHost(new TypeError('down'), { response: { numFound: 1, docs: [{ identifier: 'x1' }] } }),
    );
    const res = await searchRemote({ q: 'law' }, '');
    expect(res.docs.map((d) => d.uid)).toEqual(['ia:x1']);
  });
  it('все источники: упали все — ошибка', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => Promise.reject(new TypeError('down'))),
    );
    await expect(searchRemote({ q: 'law2' }, '')).rejects.toBeInstanceOf(ApiError);
  });
});

describe('Internet Archive в состоянии каталога, на полке и в ссылках', () => {
  beforeEach(() => localStorage.clear());

  it('источник ia: без фонда, без типа издания и без фильтра «только полные»', () => {
    const s = normalizeState({ src: 'ia', type: 'journal' });
    expect(s).toMatchObject({ src: 'ia', type: '' });
    expect(useRemote(s)).toBe(true);
    expect(useOl(s)).toBe(false);
    expect(useLocal(s)).toBe(false);
    expect(useLocal(normalizeState({}))).toBe(true);
  });
  it('книга архива ведёт на свою страницу и читается целиком', () => {
    const book = normalizeArchiveDoc({ identifier: 'kapital_1906' });
    expect(bookHref(book)).toBe('#/book/ia/kapital_1906');
    expect(accessKind(book)).toBe('full');
  });
  it('на полке хранится снимок книги архива', () => {
    const book = { ...normalizeArchiveDoc({ identifier: 'k1', title: 'T' }), description: 'long' };
    shelf.add(book);
    const item = shelf.items()[0];
    expect(item.book).toMatchObject({ source: 'ia', id: 'k1', title: 'T', ia: ['k1'] });
    expect(item.book).not.toHaveProperty('description');
  });
});
