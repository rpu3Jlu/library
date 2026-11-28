/*
 * Тема применяется до отрисовки страницы: иначе при тёмной теме на долю секунды мелькает светлый фон.
 * Поэтому это отдельный крошечный скрипт, который подключается синхронно в <head>.
 */
let theme = null;
try {
  theme = JSON.parse(localStorage.getItem('eb-theme'));
} catch {
  /* хранилище недоступно — берём тему системы */
}
if (theme !== 'light' && theme !== 'dark') {
  theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
document.documentElement.setAttribute('data-theme', theme);
