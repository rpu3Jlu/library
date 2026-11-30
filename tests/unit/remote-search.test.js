import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mergeRemote, searchRemote, sourcesFor } from '../../src/services/remote-search.js';
import { clearCache } from '../../src/services/open-library/cache.js';

const doc = (source, id, extra = {}) => ({ source, uid: `${source}:${id}`, id, ...extra });
const page = (docs, numFound) => ({ docs, numFound, page: 1, limit: 20 });

describe('mergeRemote: несколько источников', () => {
  it('книги чередуются по кругу, numFound складывается', () => {
    const res = mergeRemote([
      page([doc('ol', 1), doc('ol', 2)], 10),
      page([doc('ia', 'a')], 5),
      page([doc('oa', 'W1'), doc('oa', 'W2'), doc('oa', 'W3')], 7),
      page([doc('ws', '9')], 3),
    ]);
    expect(res.docs.map((d) => d.uid)).toEqual(['ol:1', 'ia:a', 'oa:W1', 'ws:9', 'ol:2', 'oa:W2', 'oa:W3']);
    expect(res).toMatchObject({ numFound: 25, page: 1, limit: 20 });
  });
  it('повторы по uid и сканы, уже показанные Open Library, отбрасываются', () => {
    const res = mergeRemote([
      page([doc('ol', 1, { ia: ['scan'] })], 1),
      page([doc('ia', 'scan'), doc('ia', 'b')], 2),
      page([doc('oa', 'W1'), doc('oa', 'W1')], 2),
    ]);
    expect(res.docs.map((d) => d.uid)).toEqual(['ol:1', 'ia:b', 'oa:W1']);
  });
  it('один источник — его выдача как есть', () => {
    const res = mergeRemote([page([doc('oa', 'W1')], 1)]);
    expect(res.docs.map((d) => d.uid)).toEqual(['oa:W1']);
  });
});

describe('sourcesFor', () => {
  it('Викитека — только при тексте пользователя', () => {
    expect(sourcesFor({ subject: ['economics'] })).toEqual(['ol', 'ia', 'oa']);
    expect(sourcesFor({ q: 'кодекс' })).toEqual(['ol', 'ia', 'oa', 'ws']);
    expect(sourcesFor({ author: 'Пушкин' })).toContain('ws');
  });
});

describe('searchRemote', () => {
  beforeEach(() => clearCache());
  afterEach(() => vi.unstubAllGlobals());

  const BODIES = {
    'openlibrary.org': { numFound: 1, docs: [{ key: '/works/OL1W', title: 'OL' }] },
    'archive.org': { response: { numFound: 1, docs: [{ identifier: 'ia1' }] } },
    'api.openalex.org': { meta: { count: 1 }, results: [{ id: 'https://openalex.org/W1', title: 'OA' }] },
    'ru.wikisource.org': { query: { searchinfo: { totalhits: 1 }, search: [{ pageid: 5, title: 'WS' }] } },
  };
  const hostOf = (url) => new URL(url).hostname;
  const mockFetch = (down = []) =>
    vi.fn(async (url) => {
      const host = hostOf(url);
      if (down.includes(host)) throw new TypeError('down');
      return { ok: true, status: 200, json: async () => BODIES[host] };
    });

  it('все источники с текстом: четыре запроса, по одному в каждый сервис', async () => {
    const fetchMock = mockFetch();
    vi.stubGlobal('fetch', fetchMock);
    const res = await searchRemote({ q: 'право' }, '');
    expect(fetchMock.mock.calls.map(([u]) => hostOf(u)).sort()).toEqual([
      'api.openalex.org',
      'archive.org',
      'openlibrary.org',
      'ru.wikisource.org',
    ]);
    expect(res.docs.map((d) => d.source)).toEqual(['ol', 'ia', 'oa', 'ws']);
    expect(res.numFound).toBe(4);
  });
  it('полка раздела (только тема) в Викитеку не ходит', async () => {
    const fetchMock = mockFetch();
    vi.stubGlobal('fetch', fetchMock);
    await searchRemote({ subject: ['economics'] }, '');
    expect(fetchMock.mock.calls.map(([u]) => hostOf(u))).not.toContain('ru.wikisource.org');
  });
  it('упавший источник не ломает выдачу остальных', async () => {
    vi.stubGlobal('fetch', mockFetch(['api.openalex.org', 'openlibrary.org']));
    const res = await searchRemote({ q: 'право2' }, '');
    expect(res.docs.map((d) => d.source)).toEqual(['ia', 'ws']);
  });
  it('один источник: oa и ws ходят только к себе', async () => {
    const fetchMock = mockFetch();
    vi.stubGlobal('fetch', fetchMock);
    await searchRemote({ q: 'x' }, 'oa');
    await searchRemote({ q: 'x' }, 'ws');
    expect(fetchMock.mock.calls.map(([u]) => hostOf(u))).toEqual(['api.openalex.org', 'ru.wikisource.org']);
    expect((await searchRemote({ q: 'x' }, 'constructor')).docs).toEqual([]);
  });
});
