<template>
  <div class="flex min-h-dvh w-full flex-col bg-white dark:bg-gray-800">
    <NuxtPwaManifest />
    <!-- TODO: Refactor Navbar -->
    <nav
      data-navbar
      class="navbar sticky top-0 z-50 w-full bg-white/30 text-black shadow-sm backdrop-blur-lg backdrop-filter dark:bg-black/30 dark:text-white"
    >
      <Navbar />
    </nav>

    <main class="mt-1 grow text-black dark:bg-gray-800 dark:text-white">
      <NuxtPage />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
const localeHead = useLocaleHead({ seo: false });

useHead(() => ({ htmlAttrs: { lang: localeHead.value.htmlAttrs?.lang } }));
</script>
