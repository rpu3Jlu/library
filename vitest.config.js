import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.js'],
    environment: 'jsdom',
    passWithNoTests: true,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.js'],
      // Порог по логике (сервисы и ядро); вью проверяются e2e-тестами.
      thresholds: { 'src/core/**': { lines: 80 }, 'src/services/**': { lines: 80 } },
    },
  },
});
