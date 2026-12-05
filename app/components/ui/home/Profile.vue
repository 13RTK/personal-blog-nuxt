<template>
  <header class="flex items-center gap-x-3">
    <!-- Avatar -->
    <section class="avatar-online avatar avatar-placeholder">
      <div class="w-24 rounded-full bg-neutral text-neutral-content sm:w-32">
        <span class="text-4xl">AJ</span>
      </div>
    </section>

    <section class="min-w-0 grow">
      <UiBoxReveal color="var(--color-sky-400, #38bdf8)">
        <h1
          class="text-4xl font-medium text-gray-800 sm:text-7xl dark:text-neutral-200"
        >
          Alex John
        </h1>
      </UiBoxReveal>
      <p class="text-2xl text-gray-600 sm:text-4xl dark:text-neutral-400">
        {{ $t('home.role') }}
      </p>
    </section>
  </header>
  <!-- End Profile -->

  <!-- About -->
  <article class="mt-8">
    <UiHomeParagraph>
      {{ $t('home.intro') }}
    </UiHomeParagraph>
    <UiHomeParagraph class="mt-3">
      {{ $t('home.expertise') }}
    </UiHomeParagraph>
    <UiHomeParagraph class="mt-3">
      {{ $t('home.approach') }}
    </UiHomeParagraph>
  </article>
</template>
