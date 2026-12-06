<template>
  <ul class="mt-5 flex flex-col gap-y-3 text-lg sm:text-xl">
    <li class="flex items-center gap-x-2.5">
      <MdiEmail class="size-7 shrink-0 text-gray-800 dark:text-neutral-200" />
      <a
        class="text-gray-500 underline hover:text-gray-800 hover:decoration-2 focus:decoration-2 focus:outline-hidden dark:text-neutral-500 dark:hover:text-neutral-400"
        :href="`mailto:${contactEmail}`"
      >
        {{ contactEmail }}
      </a>
    </li>

    <li
      v-for="profile in featuredSocialProfiles"
      :key="profile.id"
      class="flex items-center gap-x-2.5"
    >
      <UiSocialIcon
        :icon="platformIcons[profile.id]"
        class="size-7 shrink-0 text-gray-800 dark:text-neutral-200"
      />
      <UiLinkPreview :url="profile.url" :width="200" :height="100">
        {{ profile.nickname }}
      </UiLinkPreview>
    </li>
  </ul>
</template>

<script setup lang="ts">
import MdiEmail from '~icons/mdi/email';
import platformIcons from '~/assets/icons/social-platforms.json';
import { contactEmail, featuredSocialProfiles } from '~/data/social';
</script>
