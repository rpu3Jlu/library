/**
 * Сборка сайта: src/ → assets/.
 *
 * Бандл лежит в репозитории, а не собирается при деплое. Так index.html работает двойным кликом
 * (ES-модули с диска браузер не грузит) и на GitHub Pages без отдельного шага сборки.
 * CI пересобирает бандл и падает, если он разошёлся с исходниками (npm run check:bundle).
 *
 *   node tools/build.mjs           собрать один раз
 *   node tools/build.mjs --watch   пересобирать при изменениях
 */
import * as esbuild from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const watch = process.argv.includes('--watch');

/**
 * Ссылки на бандл в index.html получают ?v=<хэш содержимого>. Без этого кэш (браузера или Cloudflare)
 * отдаёт старый app.css к новому index.html: свежая разметка со старыми стилями разваливается.
 */
function stampAssets() {
  const html = readFileSync('index.html', 'utf8');
  const stamped = html.replace(
    /(assets\/(?:app\.css|app\.js|theme-init\.js))(\?v=[0-9a-f]+)?/g,
    (_, file) => {
      const hash = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 10);
      return `${file}?v=${hash}`;
    },
  );
  if (stamped !== html) writeFileSync('index.html', stamped);
}

const stampPlugin = {
  name: 'stamp-assets',
  setup(build) {
    build.onEnd((result) => {
      if (!result.errors.length) stampAssets();
    });
  },
};

const shared = {
  bundle: true,
  minify: true,
  legalComments: 'none',
  charset: 'utf8', // кириллица как есть, без экранирования \uXXXX: бандл в разы меньше
  logLevel: 'info',
  target: ['es2020'], // браузеры последних ~4 лет: optional chaining и ?? без полифилов
  plugins: [stampPlugin],
};

const builds = [
  // IIFE, а не ESM: обычный <script> работает и по file://, и на любом хостинге.
  { ...shared, entryPoints: ['src/main.js'], outfile: 'assets/app.js', format: 'iife' },
  // Тема ставится до отрисовки, поэтому этот файл крошечный и подключается синхронно в <head>.
  { ...shared, entryPoints: ['src/theme-init.js'], outfile: 'assets/theme-init.js', format: 'iife' },
  // Шрифты копируются в assets/fonts/ под своими именами: так их можно указать в <link rel=preload>.
  {
    ...shared,
    entryPoints: ['src/styles/index.css'],
    outfile: 'assets/app.css',
    loader: { '.woff2': 'file' },
    assetNames: 'fonts/[name]',
  },
];

if (watch) {
  const contexts = await Promise.all(builds.map((options) => esbuild.context(options)));
  await Promise.all(contexts.map((ctx) => ctx.watch()));
  console.log('Слежу за изменениями в src/…');
} else {
  await Promise.all(builds.map((options) => esbuild.build(options)));
}
