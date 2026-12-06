<template>
  <section
    aria-labelledby="contact-heading"
    class="mx-auto w-full max-w-5xl px-3 py-12 sm:px-6 sm:py-16"
  >
    <h1
      id="contact-heading"
      class="mb-8 text-center text-4xl font-semibold tracking-tight sm:mb-10 sm:text-5xl"
    >
      {{ t('navigation.contactMe') }}
    </h1>

    <ul role="list" class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
      <li v-for="profile in socialProfiles" :key="profile.id" class="min-w-0">
        <NuxtLink
          :to="profile.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${profile.platform} · ${profile.nickname}`"
          class="block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-base-content"
        >
          <UiGlareCard class="aspect-square sm:aspect-[6/5]">
            <UiSocialIcon
              :icon="platformIcons[profile.id]"
              :class="profile.color"
              class="size-12 shrink-0 sm:size-16"
            />
            <span
              class="max-w-full text-center text-base font-semibold wrap-anywhere sm:text-lg"
            >
              {{ profile.nickname }}
            </span>
          </UiGlareCard>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import platformIcons from '~/assets/icons/social-platforms.json';
import { socialProfiles } from '~/data/social';

const { t } = useI18n();

useHead(() => ({ title: t('navigation.contact') }));
</script>
