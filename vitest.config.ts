import { fileURLToPath } from 'node:url';
import { defineVitestProject } from '@nuxt/test-utils/config';
import { playwright } from '@vitest/browser-playwright';
import Icons from 'unplugin-icons/vite';
import { defineConfig } from 'vitest/config';

const appDir = fileURLToPath(new URL('./app', import.meta.url));

// Two projects: plain Node for pure logic and data checks, Nuxt + Chromium for
// anything that needs a real browser. Keep tests in the cheapest project.
export default defineConfig(async () => ({
  test: {
    coverage: {
      provider: 'v8',
      include: [
        'app/lib/course-sections.ts',
        'app/lib/course-meta.ts',
        'app/lib/images.ts',
        'shared/utils/rss.ts',
        'app/pages/courses/index.vue',
        'app/components/ui/flip-card/FlipCard.vue',
        'app/components/ui/apple-card/AppleBlurImage.vue',
      ],
      reporter: ['text', 'html'],
      thresholds: { lines: 90 },
    },
    projects: [
      {
        resolve: {
          alias: { '~': appDir, '@': appDir },
        },
        plugins: [Icons({ compiler: 'vue3' })],
        test: {
          name: 'node',
          environment: 'node',
          include: ['tests/node/**/*.spec.ts'],
        },
      },
      await defineVitestProject({
        test: {
          name: 'browser',
          include: ['tests/browser/**/*.spec.ts'],
          setupFiles: ['@nuxt/test-utils/browser'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
            viewport: { width: 390, height: 844 },
          },
        },
      }),
    ],
  },
}));
