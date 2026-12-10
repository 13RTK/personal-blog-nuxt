import tailwindcss from '@tailwindcss/vite';
import Icons from 'unplugin-icons/vite';
import { blogFeed } from './shared/data/blog';
import { THEME_STORAGE_KEY } from './shared/constants/theme';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
      // Icons are imported explicitly (`~icons/mdi/home`) so only the used ones
      // are bundled. Collections come from @iconify-json/*, never the network.
      Icons({ compiler: 'vue3' }),
      {
        // Nuxt 4.7 still sets the deprecated `css.devSourcemap` Vite option, which
        // Vite 8 warns about twice per build. Drop it before the config is resolved.
        // Remove once Nuxt stops setting it.
        name: 'strip-deprecated-css-dev-sourcemap',
        config(config) {
          if (config.css) {
            delete config.css.devSourcemap;
          }
        },
      },
    ],
  },
  modules: ['motion-v/nuxt', 'nuxt-toast', '@nuxtjs/i18n', '@vite-pwa/nuxt'],
  pwa: {
    registerType: 'autoUpdate',
    // Include the site's Cloudflare clearance cookie in the manifest request.
    useCredentials: true,
    manifest: {
      name: "Alex John'Blog",
      short_name: 'Alex Blog',
      description:
        'Full Stack Developer, Content Creator - blog and free courses.',
      lang: 'en',
      display: 'standalone',
      start_url: '/',
      theme_color: '#ffffff',
      background_color: '#ffffff',
      icons: [
        { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
        {
          src: '/pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: '/maskable-icon-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        },
      ],
    },
    generateSW: {
      cleanupOutdatedCaches: true,
      globPatterns: [
        '**/*.{js,css,html}',
        'offline.htm',
        'pwa-*.png',
        'maskable-icon-512x512.png',
      ],
      // Nuxt appends **/_payload.json to globPatterns, but this SSR site has no
      // prerendered payloads, so the pattern matches nothing. Warn instead of
      // failing the build.
      globStrict: false,
      // SSR pages are not precachable; cache them at runtime instead.
      navigateFallback: null,
      runtimeCaching: [
        {
          urlPattern: ({ request }) => request.mode === 'navigate',
          handler: 'NetworkFirst',
          options: {
            cacheName: 'pages',
            networkTimeoutSeconds: 3,
            expiration: { maxEntries: 50, maxAgeSeconds: 7 * 24 * 60 * 60 },
            precacheFallback: { fallbackURL: '/offline.htm' },
          },
        },
        {
          urlPattern: ({ request }) => request.destination === 'image',
          handler: 'CacheFirst',
          options: {
            cacheName: 'images',
            expiration: { maxEntries: 100, maxAgeSeconds: 30 * 24 * 60 * 60 },
          },
        },
      ],
    },
    devOptions: { enabled: false },
  },
  i18n: {
    // Keep existing English URLs and serve Chinese pages under /zh.
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en', file: 'en.json' },
      { code: 'zh', language: 'zh-CN', file: 'zh.json' },
    ],
  },
  routeRules: {
    [blogFeed.path]: {
      prerender: true,
      headers: { 'Content-Type': `${blogFeed.type}; charset=utf-8` },
    },
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      link: [
        {
          rel: 'alternate',
          type: blogFeed.type,
          title: blogFeed.title,
          href: blogFeed.path,
        },
        {
          rel: 'icon',
          type: 'image/png',
          href: '/favicon.png',
          sizes: '64x64',
        },
        {
          rel: 'icon',
          type: 'image/x-icon',
          href: '/favicon.ico',
          sizes: 'any',
        },
        {
          rel: 'apple-touch-icon',
          href: '/apple-touch-icon.png',
          sizes: '180x180',
        },
      ],
      script: [
        {
          // Applied before first paint to avoid a light/dark flash.
          innerHTML: `(function(){try{var s=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});var m=(s==='light'||s==='dark')?s:'system';var d=m==='system'?window.matchMedia('(prefers-color-scheme: dark)').matches:m==='dark';var r=document.documentElement;r.classList.toggle('dark',d);r.dataset.theme=d?'dark':'light';r.dataset.themeMode=m;r.style.colorScheme=d?'dark':'light'}catch(e){}})()`,
          tagPosition: 'head',
        },
      ],
    },
  },
  nitro: {
    preset: 'cloudflare-pages',
  },
});
