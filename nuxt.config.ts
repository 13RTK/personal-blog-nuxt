import tailwindcss from '@tailwindcss/vite';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  modules: ['motion-v/nuxt', 'nuxt-toast'],
  app: {
    head: {
      script: [
        {
          // Applied before first paint to avoid a light/dark flash.
          innerHTML: `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;var r=document.documentElement;r.classList.toggle('dark',d);r.dataset.theme=d?'dark':'light';r.style.colorScheme=d?'dark':'light'}catch(e){}})()`,
          tagPosition: 'head',
        },
      ],
    },
  },
  nitro: {
    preset: 'cloudflare-pages',
  },
});
