/**
 * Движение интерфейса. Анимация объясняет переход («откуда пришло, что изменилось»), а не украшает,
 * поэтому всё сосредоточено здесь: одна проверка prefers-reduced-motion и один способ сменить экран.
 */
const reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

export const prefersReducedMotion = () => Boolean(reduceQuery && reduceQuery.matches);

/**
 * Смена состояния страницы через View Transitions API: браузер снимает «до», применяет изменение
 * и плавно переводит в «после». Без поддержки API или при reduced-motion — мгновенная смена.
 * @param {() => (void|Promise<void>)} update меняет DOM
 */
export function withViewTransition(update) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    update();
    return;
  }
  document.startViewTransition(update);
}

const COVER_NAME = 'book-cover';
let named = null;

/**
 * Помечает обложку, которая должна «перелететь» на следующий экран (карточка → страница книги).
 * Имя перехода уникально на странице, поэтому с прошлой обложки оно снимается.
 */
export function nameCover(node) {
  if (named && named !== node) named.style.viewTransitionName = '';
  named = node || null;
  if (named) named.style.viewTransitionName = COVER_NAME;
}

/** Клик по карточке: её обложка станет обложкой на странице книги. */
export function watchCardCovers() {
  document.addEventListener(
    'click',
    (e) => {
      const link = e.target.closest('.bcard-title a');
      if (link) nameCover(link.closest('.bcard').querySelector('.volume-box'));
    },
    true,
  );
}
