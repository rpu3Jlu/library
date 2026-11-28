import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { sanitizeTerm, buildQuery } from '../../src/services/open-library/query.js';
import {
  normalizeDoc,
  normalizeWork,
  extractText,
  isValidIaId,
  isValidWorkKey,
} from '../../src/services/open-library/normalize.js';
import { ApiError, isAbortError, httpError } from '../../src/services/open-library/errors.js';
import { readCache, writeCache, clearCache } from '../../src/services/open-library/cache.js';
import { createQueue } from '../../src/services/open-library/queue.js';
import {
  searchBooks,
  getBookDetails,
  getCoverUrl,
  getArchiveLinks,
  getOpenLibraryUrl,
} from '../../src/services/open-library/index.js';

describe('sanitizeTerm / buildQuery', () => {
  it('убирает синтаксис Solr из ввода', () => {
    expect(sanitizeTerm('title:"x" OR (a && b)*')).toBe('title x OR a b');
  });
  it('собирает фильтры внутрь q', () => {
    const q = buildQuery({
      q: 'python',
      subject: ['computer programming'],
      language: 'rus',
      fullOnly: true,
      yearFrom: 1990,
    });
    expect(q).toBe(
      'python subject:"computer programming" language:rus ebook_access:public first_publish_year:[1990 TO *]',
    );
  });
  it('игнорирует невалидный язык и пустые темы', () => {
    expect(buildQuery({ title: 'War', language: 'russian', subject: ['', '  '] })).toBe('title:"War"');
  });
});

describe('normalize', () => {
  it('проверяет ключи и идентификаторы перед подстановкой в ссылки', () => {
    expect(isValidWorkKey('/works/OL45804W')).toBe(true);
    expect(isValidWorkKey('/works/OL1W/../../x')).toBe(false);
    expect(isValidIaId('alice00carr')).toBe(true);
    expect(isValidIaId('javascript:alert(1)')).toBe(false);
  });
  it('нормализует документ поиска и отбрасывает мусор', () => {
    const doc = normalizeDoc({
      key: '/works/OL1W',
      title: '  Капитал ',
      author_name: ['Маркс', 42],
      first_publish_year: 1867,
      cover_i: -1,
      language: ['rus', 'Russian'],
      ebook_access: 'weird',
      ia: ['ok_id', 'bad id'],
    });
    expect(doc).toMatchObject({
      uid: 'ol:/works/OL1W',
      title: 'Капитал',
      authors: ['Маркс'],
      year: 1867,
      coverId: null,
      languages: ['rus'],
      access: 'no_ebook',
      ia: ['ok_id'],
    });
    expect(normalizeDoc({ key: 'bad' })).toBeNull();
    expect(normalizeDoc(null)).toBeNull();
  });
  it('описание бывает строкой или объектом', () => {
    expect(extractText('abc')).toBe('abc');
    expect(extractText({ type: '/type/text', value: 'xyz' })).toBe('xyz');
    expect(extractText(5)).toBe('');
  });
  it('распознаёт перенаправление объединённой записи и не падает на пустом ответе', () => {
    expect(
      normalizeWork({ type: { key: '/type/redirect' }, location: '/works/OL2W' }, '/works/OL1W').redirect,
    ).toBe('/works/OL2W');
    expect(normalizeWork(null, '/works/OL1W')).toMatchObject({ key: '/works/OL1W', description: '' });
  });
});

describe('errors', () => {
  it('сводит HTTP-статусы к кодам', () => {
    expect(httpError(404).code).toBe('notFound');
    expect(httpError(429).code).toBe('rateLimited');
    expect(httpError(503).code).toBe('server');
    expect(httpError(418).code).toBe('http');
    expect(new ApiError('nonsense').code).toBe('unknown');
  });
  it('узнаёт отмену в обоих видах', () => {
    expect(isAbortError(new ApiError('aborted'))).toBe(true);
    expect(isAbortError(new DOMException('x', 'AbortError'))).toBe(true);
    expect(isAbortError(new ApiError('timeout'))).toBe(false);
  });
});

describe('cache', () => {
  beforeEach(() => clearCache());

  it('кладёт ответ в память и sessionStorage', () => {
    writeCache('k', { v: 1 });
    expect(readCache('k')).toEqual({ v: 1 });
    expect(sessionStorage.getItem('spbu-ol:v1:k')).toContain('"v":1');
  });
  it('устаревшая запись из sessionStorage выбрасывается', () => {
    sessionStorage.setItem('spbu-ol:v1:old', JSON.stringify({ t: 0, v: 'stale' }));
    expect(readCache('old', 31 * 60 * 1000)).toBeUndefined();
    expect(sessionStorage.getItem('spbu-ol:v1:old')).toBeNull();
  });
});

describe('queue', () => {
  afterEach(() => vi.useRealTimers());

  it('выпускает запросы не чаще заданного интервала', async () => {
    vi.useFakeTimers();
    const queue = createQueue(1000);
    const started = [];
    const signal = new AbortController().signal;
    [1, 2].forEach((n) => queue.acquire(signal).then(() => started.push(n)));
    await vi.advanceTimersByTimeAsync(0);
    expect(started).toEqual([1]);
    await vi.advanceTimersByTimeAsync(999);
    expect(started).toEqual([1]);
    await vi.advanceTimersByTimeAsync(1);
    expect(started).toEqual([1, 2]);
  });
  it('отменённый запрос уходит из очереди', async () => {
    vi.useFakeTimers();
    const queue = createQueue(1000);
    const ctrl = new AbortController();
    const result = queue.acquire(ctrl.signal).catch((e) => e.code);
    ctrl.abort();
    expect(await result).toBe('aborted');
    expect(queue.size()).toBe(0);
  });
});

describe('searchBooks / getBookDetails', () => {
  beforeEach(() => clearCache());
  afterEach(() => vi.unstubAllGlobals());

  const respond = (body, status = 200) =>
    vi.fn(async () => ({ ok: status < 400, status, json: async () => body }));

  it('нормализует ответ и кэширует его', async () => {
    const fetchMock = respond({
      numFound: 1,
      docs: [{ key: '/works/OL7W', title: 'Book' }, { key: 'junk' }],
    });
    vi.stubGlobal('fetch', fetchMock);
    const res = await searchBooks({ q: 'book', limit: 5 });
    expect(res).toMatchObject({ numFound: 1, page: 1, limit: 5 });
    expect(res.docs.map((d) => d.key)).toEqual(['/works/OL7W']);
    const url = new URL(fetchMock.mock.calls[0][0]);
    expect(url.searchParams.get('q')).toBe('book');
    await searchBooks({ q: 'book', limit: 5 });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  it('пустой запрос не ходит в сеть', async () => {
    const fetchMock = respond({});
    vi.stubGlobal('fetch', fetchMock);
    expect((await searchBooks({})).docs).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it('ошибка HTTP превращается в ApiError с кодом', async () => {
    vi.stubGlobal('fetch', respond({}, 503));
    await expect(searchBooks({ q: 'down' })).rejects.toMatchObject({ code: 'server' });
  });
  it('проходит по перенаправлению записи один раз', async () => {
    const fetchMock = vi.fn(async (url) => ({
      ok: true,
      status: 200,
      json: async () =>
        url.includes('OL1W')
          ? { type: { key: '/type/redirect' }, location: '/works/OL2W' }
          : { title: 'Real', description: { value: 'Text' } },
    }));
    vi.stubGlobal('fetch', fetchMock);
    const details = await getBookDetails('/works/OL1W');
    expect(details).toMatchObject({ key: '/works/OL1W', title: 'Real', description: 'Text' });
  });
  it('отклоняет невалидный ключ без запроса', async () => {
    await expect(getBookDetails('../etc')).rejects.toMatchObject({ code: 'badKey' });
  });
});

describe('ссылки', () => {
  it('строятся только из проверенных идентификаторов', () => {
    expect(getCoverUrl(12, 'L')).toBe('https://covers.openlibrary.org/b/id/12-L.jpg');
    expect(getCoverUrl(12, 'XL')).toBe('https://covers.openlibrary.org/b/id/12-M.jpg');
    expect(getCoverUrl(0)).toBeNull();
    expect(getArchiveLinks('bad id')).toBeNull();
    expect(getArchiveLinks('abc').pdf).toBe('https://archive.org/download/abc/abc.pdf');
    expect(getOpenLibraryUrl('/works/OL1W')).toBe('https://openlibrary.org/works/OL1W');
    expect(getOpenLibraryUrl('evil')).toBe('https://openlibrary.org');
  });
});
