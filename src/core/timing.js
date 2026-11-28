/**
 * Откладывает вызов, пока пользователь не перестанет печатать.
 * cancel() нужен для Enter: отправка формы должна отменить запоздалый запрос из debounce.
 */
export function debounce(fn, ms) {
  let timer = null;
  let lastArgs = [];
  function debounced(...args) {
    lastArgs = args;
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      fn(...lastArgs);
    }, ms);
  }
  debounced.cancel = () => {
    clearTimeout(timer);
    timer = null;
  };
  return debounced;
}
