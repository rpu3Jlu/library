import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { buildOpenAlexQuery } from '../../src/services/openalex/query.js';
import {
  abstractText,
  isValidOpenAlexId,
  normalizeOpenAlexWork,
  openAlexId,
  safeHttpUrl,
} from '../../src/services/openalex/normalize.js';
import { searchOpenAlex, getOpenAlexWork, getOpenAlexUrl } from '../../src/services/openalex/index.js';
import { clearCache } from '../../src/services/open-library/cache.js';
import { ApiError } from '../../src/services/open-library/errors.js';
import { normalizeState, useLocal, useOl, useRemote } from '../../src/core/url-state.js';
import { shelf } from '../../src/core/shelf.js';
import { bookHref, accessKind } from '../../src/ui/book-view.js';
import { actionsHtml } from '../../src/ui/book-actions.js';

const work = (extra = {}) => ({
  id: 'https://openalex.org/W4415760090',
  title: 'The <i>Economics</i> of Knowledge',
  authorships: [{ author: { display_name: 'Dominique Foray' } }, { author: { display_name: '' } }],
  publication_year: 2004,
  language: 'en',
  primary_topic: {
    display_name: 'Information Society',
    subfield: { display_name: 'General Social Sciences' },
    field: { display_name: 'Social Sciences' },
  },
  best_oa_location: {
    pdf_url: 'https://example.org/book.pdf',
    landing_page_url: 'http://example.org/record/1',
    license: 'cc-by',
  },
  open_access: { oa_url: 'https://example.org/oa' },
  ...extra,
});

describe('buildOpenAlexQuery', () => {
  it('текст, поля и темы уходят в search, фильтры — только открытые книги', () => {
    expect(buildOpenAlexQuery({ q: 'title:"x" (a,b)', subject: ['economics'] })).toEqual({
      search: 'title x a b economics',
      filter: 'type:book,is_oa:true',
      sort: '',
    });
  });
  it('язык, годы и сортировка', () => {
    const q = buildOpenAlexQuery({
      author: 'Маркс',
      language: 'rus',
      yearFrom: 2000,
      yearTo: 2010,
      sort: 'new',
    });
    expect(q.filter).toBe(
      'type:book,is_oa:true,language:ru,from_publication_date:2000-01-01,to_publication_date:2010-12-31',
    );
    expect(q.sort).toBe('publication_year:desc');
    expect(buildOpenAlexQuery({ q: 'x', sort: 'title' }).sort).toBe('display_name:asc');
    expect(buildOpenAlexQuery({ q: 'x', sort: 'junk' }).sort).toBe('');
  });
  it('без текста или с незнакомым языком запроса нет', () => {
    expect(buildOpenAlexQuery({ q: '  ', subject: [] })).toBeNull();
    expect(buildOpenAlexQuery({ q: 'law', language: 'xxx' })).toBeNull();
  });
});

describe('normalize OpenAlex', () => {
  it('работа приводится к книге сайта', () => {
    expect(normalizeOpenAlexWork(work())).toEqual({
      source: 'oa',
      uid: 'oa:W4415760090',
      id: 'W4415760090',
      title: 'The Economics of Knowledge',
      authors: ['Dominique Foray'],
      year: 2004,
      languages: ['eng'],
      topic: 'Information Society',
      subjects: ['Information Society', 'General Social Sciences', 'Social Sciences'],
      pdfUrl: 'https://example.org/book.pdf',
      landingUrl: 'http://example.org/record/1',
      license: 'cc-by',
      access: 'public',
    });
  });
  it('пустые поля — значения по умолчанию, без PDF ссылка берётся из open_access', () => {
    const book = normalizeOpenAlexWork({
      id: 'https://openalex.org/W1',
      best_oa_location: { pdf_url: 'javascript:alert(1)' },
      open_access: { oa_url: 'https://repo.example/1' },
      publication_year: 99999,
    });
    expect(book).toMatchObject({ title: '—', authors: [], year: null, languages: [], topic: '' });
    expect(book.pdfUrl).toBeNull();
    expect(book.landingUrl).toBe('https://repo.example/1');
  });
  it('чужой или негодный идентификатор отбрасывается', () => {
    expect(normalizeOpenAlexWork(work({ id: 'https://evil.example/W1' }))).toBeNull();
    expect(normalizeOpenAlexWork(work({ id: 'https://openalex.org/A123' }))).toBeNull();
    expect(normalizeOpenAlexWork(null)).toBeNull();
    expect(openAlexId('https://openalex.org/W42')).toBe('W42');
    expect(isValidOpenAlexId('W42')).toBe(true);
    expect(isValidOpenAlexId('W42/../x')).toBe(false);
    expect(isValidOpenAlexId('w42')).toBe(false);
  });
  it('ссылки: только http и https', () => {
    expect(safeHttpUrl('https://a.example/x?y=1')).toBe('https://a.example/x?y=1');
    expect(safeHttpUrl('http://a.example')).toBe('http://a.example/');
    expect(safeHttpUrl('javascript:alert(1)')).toBeNull();
    expect(safeHttpUrl('data:text/html,x')).toBeNull();
    expect(safeHttpUrl('/relative')).toBeNull();
    expect(safeHttpUrl(42)).toBeNull();
  });
  it('описание собирается из инвертированного индекса, теги вырезаются', () => {
    expect(abstractText({ world: [1], Hello: [0], '<b>again</b>': [2] })).toBe('Hello world again');
    expect(abstractText({ x: [-1, 1e9, 'a'] })).toBe('');
    expect(abstractText(null)).toBe('');
  });
  it('описание есть, только если его запросили', () => {
    expect(normalizeOpenAlexWork(work())).not.toHaveProperty('description');
    const withAbstract = normalizeOpenAlexWork(work({ abstract_inverted_index: { Текст: [0] } }));
    expect(withAbstract.description).toBe('Текст');
  });
});

describe('API OpenAlex', () => {
  beforeEach(() => clearCache());
  afterEach(() => vi.unstubAllGlobals());

  const respond = (body, status = 200) =>
    vi.fn(async () => ({ ok: status < 400, status, json: async () => body }));

  it('строит адрес поиска и разбирает ответ', async () => {
    const fetchMock = respond({
      meta: { count: 25000 },
      results: [work(), { id: 'bad' }],
    });
    vi.stubGlobal('fetch', fetchMock);
    const res = await searchOpenAlex({ q: 'economics', page: 2, limit: 10, language: 'eng' });
    const url = new URL(fetchMock.mock.calls[0][0]);
    expect(url.origin + url.pathname).toBe('https://api.openalex.org/works');
    expect(url.searchParams.get('search')).toBe('economics');
    expect(url.searchParams.get('filter')).toBe('type:book,is_oa:true,language:en');
    expect(url.searchParams.get('per-page')).toBe('10');
    expect(url.searchParams.get('page')).toBe('2');
    expect(url.searchParams.get('select')).toContain('abstract_inverted_index');
    expect(url.searchParams.has('mailto')).toBe(false);
    expect(res).toMatchObject({ numFound: 10000, page: 2, limit: 10 });
    expect(res.docs.map((d) => d.id)).toEqual(['W4415760090']);
  });
  it('пустой запрос не тратит лимит', async () => {
    const fetchMock = respond({});
    vi.stubGlobal('fetch', fetchMock);
    expect((await searchOpenAlex({ subject: [] })).docs).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it('кривой ответ — ошибка parse', async () => {
    vi.stubGlobal('fetch', respond({ meta: {} }));
    await expect(searchOpenAlex({ q: 'x' })).rejects.toMatchObject({ code: 'parse' });
  });
  it('работа по идентификатору; негодный идентификатор в сеть не уходит', async () => {
    const fetchMock = respond(work({ abstract_inverted_index: { Hi: [0] } }));
    vi.stubGlobal('fetch', fetchMock);
    expect(await getOpenAlexWork('W4415760090')).toMatchObject({ uid: 'oa:W4415760090', description: 'Hi' });
    expect(fetchMock.mock.calls[0][0]).toMatch(/^https:\/\/api\.openalex\.org\/works\/W4415760090\?select=/);
    await expect(getOpenAlexWork('../W1')).rejects.toBeInstanceOf(ApiError);
    expect(getOpenAlexUrl('W1')).toBe('https://openalex.org/W1');
    expect(getOpenAlexUrl('x')).toBeNull();
  });
});

describe('OpenAlex в каталоге, на полке и на странице книги', () => {
  beforeEach(() => localStorage.clear());

  it('источник oa: без фонда, без типа издания и без «только полные»', () => {
    const s = normalizeState({ src: 'oa', type: 'journal' });
    expect(s).toMatchObject({ src: 'oa', type: '' });
    expect(useRemote(s)).toBe(true);
    expect(useOl(s)).toBe(false);
    expect(useLocal(s)).toBe(false);
  });
  it('книга ведёт на свою страницу', () => {
    const book = normalizeOpenAlexWork(work());
    expect(bookHref(book)).toBe('#/book/oa/W4415760090');
    expect(accessKind(book)).toBe('oa');
  });
  it('кнопка: PDF, если есть, иначе страница издателя; ссылки внешние и проверенные', () => {
    const book = normalizeOpenAlexWork(work());
    const pdf = actionsHtml(book);
    expect(pdf).toContain('href="https://example.org/book.pdf"');
    expect(pdf).toContain('rel="noopener noreferrer"');
    const landing = actionsHtml({ ...book, pdfUrl: null });
    expect(landing).toContain('href="http://example.org/record/1"');
    expect(actionsHtml({ ...book, pdfUrl: 'javascript:alert(1)', landingUrl: 'javascript:x' })).toBe('');
  });
  it('на полке хранится снимок без описания', () => {
    const book = normalizeOpenAlexWork(work({ abstract_inverted_index: { long: [0] } }));
    shelf.add(book);
    const item = shelf.items()[0];
    expect(item.book).toMatchObject({ source: 'oa', id: 'W4415760090', pdfUrl: book.pdfUrl });
    expect(item.book).not.toHaveProperty('description');
  });
});
