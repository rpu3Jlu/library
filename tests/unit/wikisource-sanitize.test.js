import { describe, it, expect } from 'vitest';
import { sanitizeWikiHtml, wikiLink } from '../../src/services/wikisource/sanitize.js';

/** Разбираем результат обратно, чтобы проверять структуру, а не только строку. */
const parse = (html) => {
  const box = document.createElement('div');
  box.innerHTML = html;
  return box;
};

describe('sanitizeWikiHtml: что выбрасывается', () => {
  it('script, style, iframe, img, svg и формы — вместе с содержимым', () => {
    const html = sanitizeWikiHtml(`<p>до</p><script>alert(1)</script><style>p{color:red}</style>
      <iframe src="https://evil.example"></iframe><img src=x onerror="alert(1)"><svg onload="alert(1)"><text>s</text></svg>
      <form action="https://evil.example"><input value="x"><button>Отправить</button></form><noscript>ns</noscript><p>после</p>`);
    expect(html).toBe('<p>до</p>\n      \n      <p>после</p>');
    expect(html).not.toMatch(/script|style|iframe|img|svg|form|input|button|alert/);
  });
  it('у разрешённых тегов не остаётся ни одного атрибута', () => {
    const html = sanitizeWikiHtml(
      '<p style="background:url(javascript:alert(1))" class="x" id="y" onclick="alert(1)" data-a="1">Текст</p>' +
        '<td onmouseover="alert(1)">ячейка</td>',
    );
    const root = parse(html);
    root.querySelectorAll('*').forEach((el) => expect(el.attributes.length).toBe(0));
    expect(html).not.toContain('alert');
    expect(html).not.toContain('style');
  });
  it('ссылки javascript:, data:, внешние и «//чужой.домен» становятся текстом', () => {
    const html = sanitizeWikiHtml(
      '<p><a href="javascript:alert(1)">раз</a> <a href="data:text/html,x">два</a> ' +
        '<a href="https://evil.example/wiki/x">три</a> <a href="//evil.example/wiki/x">четыре</a> ' +
        '<a href="#cite_note-1">[1]</a> <a href="/w/index.php?title=x&action=edit">пять</a> <a>шесть</a></p>',
    );
    expect(html).toBe('<p>раз два три четыре [1] пять шесть</p>');
  });
  it('навигация шаблонов, скрытые блоки и кнопки правки', () => {
    const html = sanitizeWikiHtml(`<div id="headertemplate"><table><tr><td>← Глава 8</td></tr></table></div>
      <div class="ws-noexport">служебное</div><span style="display:none">скрыто</span>
      <span class="mw-editsection">[править]</span><h2>Статья 1</h2>`);
    expect(html).toBe('<h2>Статья 1</h2>');
  });
  it('комментарии и пустые абзацы', () => {
    expect(sanitizeWikiHtml('<!-- <script>x</script> --><p> </p><p><b></b></p><p>Текст</p>')).toBe(
      '<p>Текст</p>',
    );
  });
});

describe('sanitizeWikiHtml: оглавление вики', () => {
  it('оглавление со ссылками на якоря выбрасывается', () => {
    const html = sanitizeWikiHtml(
      '<div id="toc" class="toc"><ul><li><a href="#s1"><span class="tocnumber">1</span> Статья 43</a></li></ul></div><h3>Статья 43</h3>',
    );
    expect(html).toBe('<h3>Статья 43</h3>');
  });
});

describe('sanitizeWikiHtml: что остаётся', () => {
  it('абзацы, заголовки, списки, цитаты, выделение, индексы и таблицы', () => {
    const src =
      '<h3>Глава</h3><p><b>Ж</b> <strong>С</strong> <i>К</i> <em>Э</em> x<sup>2</sup> H<sub>2</sub>O<br>строка</p>' +
      '<ul><li>один</li></ul><ol><li>два</li></ol><blockquote>цитата</blockquote>' +
      '<table><tbody><tr><th>А</th><td>Б</td></tr></tbody></table>';
    expect(sanitizeWikiHtml(src)).toBe(src);
  });
  it('лишние заголовки приводятся к разрешённым, обёртки разворачиваются', () => {
    expect(
      sanitizeWikiHtml(
        '<h1>А</h1><h5>Б</h5><div class="poem"><span lang="ru"><font>В</font></span></div><dl><dd>Г</dd></dl>',
      ),
    ).toBe('<h2>А</h2><h4>Б</h4>В<blockquote>Г</blockquote>');
  });
  it('внутренняя ссылка вики — на Викитеку, в новой вкладке и без передачи окна', () => {
    const root = parse(sanitizeWikiHtml('<p><a href="/wiki/%D0%9A" title="К" class="x">К</a></p>'));
    const a = root.querySelector('a');
    expect(a.getAttribute('href')).toBe('https://ru.wikisource.org/wiki/%D0%9A');
    expect(a.getAttribute('target')).toBe('_blank');
    expect(a.getAttribute('rel')).toBe('noopener noreferrer');
    expect(a.attributes.length).toBe(3);
  });
  it('текст экранируется: разметка из текста не оживает', () => {
    const html = sanitizeWikiHtml('<p>&lt;img src=x onerror=alert(1)&gt;</p>');
    expect(html).toBe('<p>&lt;img src=x onerror=alert(1)&gt;</p>');
    expect(parse(html).querySelector('img')).toBeNull();
  });
  it('пустой и мусорный ввод', () => {
    expect(sanitizeWikiHtml('')).toBe('');
    expect(sanitizeWikiHtml(null)).toBe('');
    expect(sanitizeWikiHtml('просто текст')).toBe('просто текст');
  });
});

describe('wikiLink', () => {
  it('пропускает только /wiki/… на ru.wikisource.org', () => {
    expect(wikiLink('/wiki/Main')).toBe('https://ru.wikisource.org/wiki/Main');
    expect(wikiLink('/wiki/../w/api.php')).toBeNull();
    expect(wikiLink('//evil.example/wiki/x')).toBeNull();
    expect(wikiLink('/wikifoo')).toBeNull();
    expect(wikiLink('javascript:alert(1)')).toBeNull();
    expect(wikiLink(null)).toBeNull();
  });
});
