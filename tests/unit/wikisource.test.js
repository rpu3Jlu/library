import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { buildWikisourceQuery, hasUserText } from '../../src/services/wikisource/query.js';
import {
  isValidWikisourceId,
  normalizePageInfo,
  normalizeSearchHit,
  snippetText,
  splitTitle,
  wikisourcePageUrl,
} from '../../src/services/wikisource/normalize.js';
import {
  searchWikisource,
  getWikisourceBook,
  getWikisourceText,
} from '../../src/services/wikisource/index.js';
import { clearCache } from '../../src/services/open-library/cache.js';
import { ApiError } from '../../src/services/open-library/errors.js';
import { normalizeState, useLocal, useOl, useRemote } from '../../src/core/url-state.js';
import { shelf } from '../../src/core/shelf.js';
import { bookHref, bookTitle, accessKind } from '../../src/ui/book-view.js';
import { actionsHtml } from '../../src/ui/book-actions.js';

describe('buildWikisourceQuery', () => {
  it('текст пользователя чистится, название ищется через intitle', () => {
    expect(buildWikisourceQuery({ q: 'кодекс* (уголовный)' })).toBe('кодекс уголовный');
    expect(buildWikisourceQuery({ title: 'Капитал"', author: 'Маркс' })).toBe('intitle:"Капитал" Маркс');
  });
  it('английские темы разделов не уходят в поиск', () => {
    expect(buildWikisourceQuery({ subject: ['economics'] })).toBe('');
    expect(hasUserText({ subject: ['economics'] })).toBe(false);
    expect(hasUserText({ q: 'право' })).toBe(true);
    expect(hasUserText({ author: '  ' })).toBe(false);
  });
  it('другой язык или годы издания — искать нечего', () => {
    expect(buildWikisourceQuery({ q: 'x', language: 'eng' })).toBe('');
    expect(buildWikisourceQuery({ q: 'x', language: 'rus' })).toBe('x');
    expect(buildWikisourceQuery({ q: 'x', yearFrom: 1900 })).toBe('');
  });
});

describe('normalize Викитеки', () => {
  it('название делится на книгу и часть', () => {
    expect(splitTitle('Уголовный кодекс Российской Федерации/Глава 9')).toEqual({
      title: 'Уголовный кодекс Российской Федерации',
      part: 'Глава 9',
    });
    expect(splitTitle('Книга/Том 1/Глава 2')).toEqual({ title: 'Книга', part: 'Том 1 / Глава 2' });
    expect(splitTitle('Евгений Онегин')).toEqual({ title: 'Евгений Онегин', part: '' });
    expect(splitTitle('')).toEqual({ title: '—', part: '' });
  });
  it('строка поиска → книга сайта, фрагмент без HTML', () => {
    const book = normalizeSearchHit({
      pageid: 32918,
      title: 'Уголовный кодекс Российской Федерации/Глава 9',
      snippet: 'предусмотренных <span class="searchmatch">Кодексом</span> &amp; <script>x</script>',
    });
    expect(book).toEqual({
      source: 'ws',
      uid: 'ws:32918',
      id: '32918',
      title: 'Уголовный кодекс Российской Федерации',
      part: 'Глава 9',
      authors: [],
      year: null,
      subjects: [],
      languages: ['rus'],
      snippet: '…предусмотренных Кодексом & x…',
      access: 'public',
    });
    expect(snippetText('')).toBe('');
  });
  it('негодный номер страницы отбрасывается', () => {
    expect(normalizeSearchHit({ pageid: '1; drop', title: 'x' })).toBeNull();
    expect(normalizeSearchHit({ pageid: 0, title: 'x' })).toBeNull();
    expect(normalizeSearchHit({ pageid: 5 })).toBeNull();
    expect(normalizeSearchHit(null)).toBeNull();
    expect(isValidWikisourceId('123')).toBe(true);
    expect(isValidWikisourceId('01')).toBe(false);
    expect(wikisourcePageUrl('7')).toBe('https://ru.wikisource.org/w/index.php?curid=7');
    expect(wikisourcePageUrl('x')).toBeNull();
  });
  it('сведения о странице: только существующая статья основного пространства', () => {
    const info = (p) => ({ query: { pages: [p] } });
    expect(normalizePageInfo(info({ pageid: 7, ns: 0, title: 'А/Б' }), '7')).toMatchObject({
      uid: 'ws:7',
      title: 'А',
      part: 'Б',
    });
    expect(normalizePageInfo(info({ pageid: 7, missing: true }), '7')).toBeNull();
    expect(normalizePageInfo(info({ pageid: 7, ns: 4, title: 'Викитека:Правила' }), '7')).toBeNull();
    expect(normalizePageInfo(info({ pageid: 8, ns: 0, title: 'x' }), '7')).toBeNull();
    expect(normalizePageInfo({}, '7')).toBeNull();
  });
});

describe('API Викитеки', () => {
  beforeEach(() => clearCache());
  afterEach(() => vi.unstubAllGlobals());

  const respond = (body) => vi.fn(async () => ({ ok: true, status: 200, json: async () => body }));

  it('строит адрес поиска и разбирает ответ', async () => {
    const fetchMock = respond({
      query: {
        searchinfo: { totalhits: 44628 },
        search: [
          { pageid: 1, title: 'Кодекс/Глава 1', snippet: 'a' },
          { pageid: 'x', title: 'bad' },
        ],
      },
    });
    vi.stubGlobal('fetch', fetchMock);
    const res = await searchWikisource({ q: 'кодекс', page: 3, limit: 20 });
    const url = new URL(fetchMock.mock.calls[0][0]);
    expect(url.origin + url.pathname).toBe('https://ru.wikisource.org/w/api.php');
    expect(Object.fromEntries(url.searchParams)).toMatchObject({
      action: 'query',
      list: 'search',
      srsearch: 'кодекс',
      srnamespace: '0',
      srlimit: '20',
      sroffset: '40',
      origin: '*',
      format: 'json',
    });
    expect(res).toMatchObject({ numFound: 10000, page: 3, limit: 20 });
    expect(res.docs.map((d) => d.uid)).toEqual(['ws:1']);
  });
  it('без текста пользователя в сеть не ходим', async () => {
    const fetchMock = respond({});
    vi.stubGlobal('fetch', fetchMock);
    expect((await searchWikisource({ subject: ['law'] })).docs).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it('ошибка MediaWiki в теле ответа и кривой ответ', async () => {
    vi.stubGlobal('fetch', respond({ error: { code: 'nosuchpageid' } }));
    await expect(getWikisourceText('5')).rejects.toMatchObject({ code: 'notFound' });
    vi.stubGlobal('fetch', respond({ query: {} }));
    await expect(searchWikisource({ q: 'x' })).rejects.toMatchObject({ code: 'parse' });
  });
  it('текст страницы приходит очищенным и с разделённым названием', async () => {
    const fetchMock = respond({
      parse: {
        title: 'Кодекс/Глава 2',
        pageid: 2,
        text: '<p onclick="x()">Статья <script>bad()</script>1</p>',
      },
    });
    vi.stubGlobal('fetch', fetchMock);
    const page = await getWikisourceText('2');
    expect(page).toEqual({ id: '2', title: 'Кодекс', part: 'Глава 2', html: '<p>Статья 1</p>' });
    const url = new URL(fetchMock.mock.calls[0][0]);
    expect(url.searchParams.get('action')).toBe('parse');
    expect(url.searchParams.get('pageid')).toBe('2');
    await expect(getWikisourceText('2 OR 1')).rejects.toBeInstanceOf(ApiError);
    await expect(getWikisourceBook('abc')).rejects.toBeInstanceOf(ApiError);
  });
  it('сведения о странице для прямой ссылки', async () => {
    vi.stubGlobal(
      'fetch',
      respond({ query: { pages: [{ pageid: 9, ns: 0, title: 'Слово о полку Игореве' }] } }),
    );
    expect(await getWikisourceBook('9')).toMatchObject({ uid: 'ws:9', title: 'Слово о полку Игореве' });
  });
});

describe('Викитека в каталоге, на полке и на странице книги', () => {
  beforeEach(() => localStorage.clear());
  const book = normalizeSearchHit({ pageid: 32918, title: 'Кодекс/Глава 9', snippet: 'текст' });

  it('источник ws: без фонда, без типа издания и без «только полные»', () => {
    const s = normalizeState({ src: 'ws', type: 'textbook' });
    expect(s).toMatchObject({ src: 'ws', type: '' });
    expect(useRemote(s)).toBe(true);
    expect(useOl(s)).toBe(false);
    expect(useLocal(s)).toBe(false);
  });
  it('ссылка на страницу, название с главой, доступ — текст на сайте', () => {
    expect(bookHref(book)).toBe('#/book/ws/32918');
    expect(bookTitle(book)).toBe('Кодекс. Глава 9');
    expect(accessKind(book)).toBe('ws');
  });
  it('кнопки: читать на сайте и открыть в Викитеке', () => {
    const html = actionsHtml(book);
    expect(html).toContain('href="#/read/ws/32918"');
    expect(html).toContain('href="https://ru.wikisource.org/w/index.php?curid=32918"');
    expect(html).toContain('rel="noopener noreferrer"');
  });
  it('на полке хранится снимок с частью и фрагментом', () => {
    shelf.add(book);
    expect(shelf.items()[0].book).toMatchObject({
      source: 'ws',
      id: '32918',
      part: 'Глава 9',
      snippet: '…текст…',
    });
  });
});
