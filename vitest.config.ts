import { defineVitestConfig } from '@nuxt/test-utils/config';
import { playwright } from '@vitest/browser-playwright';

export default defineVitestConfig({
  test: {
    include: ['tests/browser/**/*.spec.ts'],
    environment: 'nuxt',
    setupFiles: ['@nuxt/test-utils/browser'],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
      viewport: { width: 390, height: 844 },
    },
    coverage: {
      provider: 'v8',
      include: [
        'app/pages/courses/index.vue',
        'app/components/ui/flip-card/FlipCard.vue',
        'app/components/ui/apple-card/AppleBlurImage.vue',
      ],
      reporter: ['text', 'html'],
      thresholds: { lines: 90 },
    },
  },
});
