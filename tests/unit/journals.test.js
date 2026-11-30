import { describe, it, expect } from 'vitest';
import { journalKey, oneIssuePerJournal } from '../../src/core/journals.js';

const issue = (id) => ({ id, type: 'journal' });
const book = (id) => ({ id, type: 'textbook' });

describe('journalKey', () => {
  it('отрезает номер тома и выпуска', () => {
    expect(journalKey(issue('pravovedenie-67-4'))).toBe('pravovedenie');
    expect(journalKey(issue('morskoe-pravo-2022-4'))).toBe('morskoe-pravo');
  });
});

describe('oneIssuePerJournal', () => {
  it('оставляет первый выпуск каждого журнала и не трогает книги', () => {
    const list = [
      issue('pravovedenie-67-4'),
      book('eco-basics-2'),
      issue('pravovedenie-67-1'),
      issue('morskoe-pravo-2022-4'),
      book('eco-basics-3'),
    ];
    expect(oneIssuePerJournal(list).map((b) => b.id)).toEqual([
      'pravovedenie-67-4',
      'eco-basics-2',
      'morskoe-pravo-2022-4',
      'eco-basics-3',
    ]);
  });

  it('берёт самый свежий номер, даже если в данных он стоит не первым', () => {
    const list = [
      issue('pravovedenie-67-1'),
      book('a'),
      issue('pravovedenie-67-4'),
      issue('pravovedenie-66-3'),
    ];
    expect(oneIssuePerJournal(list).map((b) => b.id)).toEqual(['pravovedenie-67-4', 'a']);
  });

  it('не группирует книги с годом в конце id', () => {
    const list = [book('uzbekistan-laws-1992'), book('uzbekistan-laws-1993')];
    expect(oneIssuePerJournal(list)).toEqual(list);
  });
});
