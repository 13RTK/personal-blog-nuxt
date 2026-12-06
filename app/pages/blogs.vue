<template>
  <section
    aria-labelledby="blogs-heading"
    class="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16"
  >
    <div
      class="mb-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:mb-10"
    >
      <h1
        id="blogs-heading"
        class="text-center text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        {{ t('navigation.blogs') }}
      </h1>
      <a
        :href="blogFeed.path"
        :type="blogFeed.type"
        class="btn rounded-full btn-outline text-amber-800 btn-sm dark:text-amber-300"
      >
        <MdiRss class="size-4" aria-hidden="true" />
        {{ t('blogs.rssSubscribe') }}
      </a>
    </div>

    <UiCardSpotlight
      v-for="post in blogPosts"
      :key="post.id"
      color="rgba(16, 185, 129, 0.18)"
      class="mb-6 rounded-3xl border border-base-content/10 bg-base-100 shadow-sm last:mb-0 dark:bg-base-200"
    >
      <article
        class="card relative lg:card-side"
        :aria-labelledby="`${post.id}-title`"
      >
        <figure
          class="relative aspect-[1000/502] w-full shrink-0 overflow-hidden lg:aspect-auto lg:w-1/2"
        >
          <img
            :src="post.cover.src"
            :srcset="srcsetFor(post.cover.src)"
            sizes="(min-width: 1024px) 50vw, 100vw"
            :width="post.cover.width"
            :height="post.cover.height"
            :alt="post.cover.alt"
            loading="lazy"
            decoding="async"
            class="absolute inset-0 size-full object-cover"
          />
        </figure>

        <div
          class="card-body justify-center gap-4 px-5 py-6 text-base-content sm:px-8 sm:py-8"
        >
          <div
            class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-base-content/70"
          >
            <time :datetime="post.publishedAt">
              {{ dateFormatter.format(new Date(post.publishedAt)) }}
            </time>
            <span aria-hidden="true">·</span>
            <span>{{
              t('blogs.readingTime', { minutes: post.readingMinutes })
            }}</span>
            <span aria-hidden="true">·</span>
            <span>{{ t('blogs.english') }}</span>
          </div>

          <h2
            :id="`${post.id}-title`"
            :lang="blogFeed.language"
            class="card-title text-2xl leading-tight font-semibold tracking-tight sm:text-3xl"
          >
            {{ post.title }}
          </h2>

          <p class="grow-0 text-base leading-relaxed text-base-content/75">
            {{
              te(`blogs.summaries.${post.id}`)
                ? t(`blogs.summaries.${post.id}`)
                : post.summary
            }}
          </p>

          <div class="card-actions pt-1">
            <NuxtLink
              :to="post.url"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-neutral"
            >
              {{ t('blogs.readOnMedium') }}
              <MdiArrowTopRight class="size-4" aria-hidden="true" />
            </NuxtLink>
          </div>
        </div>
      </article>
    </UiCardSpotlight>
  </section>
</template>

<script setup lang="ts">
import MdiArrowTopRight from '~icons/mdi/arrow-top-right';
import MdiRss from '~icons/mdi/rss';
import { srcsetFor } from '~/lib/images';
import { blogFeed, blogPosts } from '#shared/data/blog';

const { locale, t, te } = useI18n();

const dateFormatter = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, {
      dateStyle: 'medium',
      timeZone: 'UTC',
    }),
);

useHead(() => ({ title: t('navigation.blogs') }));
</script>
