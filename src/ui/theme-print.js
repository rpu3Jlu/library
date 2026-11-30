/**
 * Смена темы «печатью строк»: новая тема пропечатывается строка за строкой сверху вниз, каждая строка
 * бежит слева направо, как лист из печатной машинки. Обычное затухание здесь не годится: при смене
 * темы меняется каждый пиксель, и полупрозрачная середина перехода выглядит грязной.
 */
import { prefersReducedMotion } from './motion.js';

const LINE_HEIGHT = 34;
const STEPS = 46;
const DURATION = 1300;
// Доля всей анимации, за которую стартуют все строки: каждая следующая начинает чуть позже предыдущей.
const STAGGER = 0.6;
const LINE_TIME = 1 - STAGGER;

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Кадры clip-path для нового снимка: по прямоугольнику на строку. У всех кадров одинаковое число вершин —
 * только так браузер плавно интерполирует polygon() между ними.
 * @returns {{clipPath: string}[]}
 */
export function printFrames(width, height, lineHeight = LINE_HEIGHT, steps = STEPS) {
  const lines = Math.ceil(height / lineHeight);
  const frames = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const points = [];
    for (let r = 0; r < lines; r++) {
      const local = Math.min(1, Math.max(0, (t - (r / lines) * STAGGER) / LINE_TIME));
      const w = (easeInOut(local) * (width + 2)).toFixed(1);
      // +1 px снизу: соседние строки перекрываются и между ними не мерцает волосяная щель.
      const top = r * lineHeight;
      const bottom = (r + 1) * lineHeight + 1;
      points.push(`0px ${top}px`, `${w}px ${top}px`, `${w}px ${bottom}px`, `0px ${bottom}px`);
    }
    frames.push({ clipPath: `polygon(${points.join(',')})` });
  }
  return frames;
}

/**
 * На время перехода шапка, вкладки и обложка теряют свои имена перехода (класс theme-reveal),
 * иначе они не пропечатались бы вместе со страницей, а сменились отдельно.
 * @param {() => void} update меняет тему
 */
export function printTheme(update) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    update();
    return;
  }
  const root = document.documentElement;
  root.classList.add('theme-reveal');
  const transition = document.startViewTransition(update);
  let anim = null;
  transition.ready
    .then(() => {
      // fill: forwards держит последний кадр до конца перехода — без мигания исходным состоянием.
      anim = root.animate(printFrames(innerWidth, innerHeight), {
        duration: DURATION,
        easing: 'linear',
        fill: 'forwards',
        pseudoElement: '::view-transition-new(root)',
      });
    })
    .catch(() => {});
  transition.finished.finally(() => {
    // Анимация висит на корне документа: не снятая, она применилась бы к следующему переходу.
    if (anim) anim.cancel();
    root.classList.remove('theme-reveal');
  });
}
