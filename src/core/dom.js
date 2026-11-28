/** Короткие обёртки над querySelector: без них разметка в модулях тонет в document.querySelector. */
export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
