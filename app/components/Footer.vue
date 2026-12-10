<template>
  <footer
    class="mt-4 footer w-full items-center p-4 text-gray-800 sm:footer-horizontal dark:text-neutral-200"
  >
    <!-- Copyright -->
    <aside class="grid-flow-col items-center">
      <p>{{ $t('site.copyright', { year: new Date().getFullYear() }) }}</p>
    </aside>
    <nav class="grid-flow-col gap-2 md:place-self-center md:justify-self-end">
      <a
        :href="blogFeed.path"
        :type="blogFeed.type"
        :aria-label="$t('blogs.rssSubscribe')"
        :title="$t('blogs.rssSubscribe')"
        class="btn btn-circle btn-ghost text-inherit btn-sm"
      >
        <MdiRss class="size-8 shrink-0" aria-hidden="true" />
      </a>
      <NuxtLink
        v-for="profile in footerProfiles"
        :key="profile.id"
        class="btn btn-circle btn-ghost text-inherit btn-sm"
        target="_blank"
        :aria-label="profile.platform"
        :to="profile.url"
      >
        <UiSocialIcon
          :icon="platformIcons[profile.id]"
          class="size-6 shrink-0"
        />
      </NuxtLink>
    </nav>
  </footer>
</template>

<script setup lang="ts">
import MdiRss from '~icons/mdi/rss';
import { blogFeed } from '#shared/data/blog';
import platformIcons from '~/assets/icons/social-platforms.json';
import { socialProfiles } from '~/data/social';

const footerProfiles = socialProfiles.filter(
  ({ id }) => id === 'github' || id === 'x',
);
</script>
