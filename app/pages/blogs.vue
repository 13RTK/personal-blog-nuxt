<template>
  <section
    aria-labelledby="blogs-heading"
    class="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16"
  >
    <h1
      id="blogs-heading"
      class="mb-8 text-center text-4xl font-semibold tracking-tight sm:mb-10 sm:text-5xl"
    >
      {{ t('navigation.blogs') }}
    </h1>

    <UiCardSpotlight
      color="rgba(16, 185, 129, 0.18)"
      class="rounded-3xl border border-base-content/10 bg-base-100 shadow-sm dark:bg-base-200"
    >
      <article
        class="card relative lg:card-side"
        aria-labelledby="vitest-title"
      >
        <figure
          class="relative aspect-[1000/502] w-full shrink-0 overflow-hidden lg:aspect-auto lg:w-1/2"
        >
          <img
            src="/imgs/blogs/vitest-browser-mode.webp"
            width="1000"
            height="502"
            alt="Vitest 4.0"
            class="absolute inset-0 size-full object-cover"
          />
        </figure>

        <div
          class="card-body justify-center gap-4 px-5 py-6 text-base-content sm:px-8 sm:py-8"
        >
          <div
            class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-base-content/70"
          >
            <time :datetime="publishedOn">{{ publicationDate }}</time>
            <span aria-hidden="true">·</span>
            <span>{{ t('blogs.readingTime', { minutes: 5 }) }}</span>
            <span aria-hidden="true">·</span>
            <span>{{ t('blogs.english') }}</span>
          </div>

          <h2
            id="vitest-title"
            lang="en"
            class="card-title text-2xl leading-tight font-semibold tracking-tight sm:text-3xl"
          >
            Why should you use vitest browser mode right now?
          </h2>

          <p class="grow-0 text-base leading-relaxed text-base-content/75">
            {{ t('blogs.vitestBrowserModeSummary') }}
          </p>

          <div class="card-actions pt-1">
            <NuxtLink
              :to="articleUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-neutral"
            >
              {{ t('blogs.readOnMedium') }}
              <Icon
                icon="mdi:arrow-top-right"
                class="size-4"
                aria-hidden="true"
              />
            </NuxtLink>
          </div>
        </div>
      </article>
    </UiCardSpotlight>
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';

const { locale, t } = useI18n();

const articleUrl =
  'https://medium.com/@fswwdza/why-should-you-use-vitest-browser-mode-right-now-b89b96a8f954';
const publishedOn = '2025-11-11';
const publicationDate = computed(() =>
  new Intl.DateTimeFormat(locale.value, {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(new Date(publishedOn)),
);

useHead(() => ({ title: t('navigation.blogs') }));
</script>
