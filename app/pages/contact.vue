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
      <li v-for="profile in profiles" :key="profile.platform" class="min-w-0">
        <NuxtLink
          :to="profile.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${profile.platform} · ${profile.nickname}`"
          class="block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-base-content"
        >
          <UiGlareCard class="aspect-square sm:aspect-[6/5]">
            <Icon
              :icon="platformIcons[profile.icon]"
              :class="profile.color"
              class="size-12 shrink-0 sm:size-16"
              aria-hidden="true"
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
import { Icon } from '@iconify/vue';
import platformIcons from '~/assets/icons/social-platforms.json';

const { t } = useI18n();

useHead(() => ({ title: t('navigation.contact') }));

const profiles = [
  {
    platform: 'GitHub',
    icon: 'github',
    nickname: 'Uaena_Alex_John',
    url: 'https://github.com/13RTK',
    color: 'text-base-content',
  },
  {
    platform: '哔哩哔哩',
    icon: 'bilibili',
    nickname: 'HDAlex_John',
    url: 'https://space.bilibili.com/337242418',
    color: 'text-[#0086b0] dark:text-[#55cbf4]',
  },
  {
    platform: 'X',
    icon: 'x',
    nickname: 'Alex',
    url: 'https://x.com/dZ0cCwulZMLtCVT',
    color: 'text-base-content',
  },
  {
    platform: 'YouTube',
    icon: 'youtube',
    nickname: 'HDAlex_John',
    url: 'https://www.youtube.com/@johnalex8881',
    color: 'text-[#e6002d] dark:text-[#ff4966]',
  },
  {
    platform: '小红书',
    icon: 'xiaohongshu',
    nickname: '魂帝HD',
    url: 'https://www.xiaohongshu.com/user/profile/65c0e127000000000e023949',
    color: 'text-[#e50039] dark:text-[#ff537b]',
  },
  {
    platform: 'Spotify',
    icon: 'spotify',
    nickname: 'Alex',
    url: 'https://open.spotify.com/user/31ctdjwof3f5z2satwcazxlx2exm',
    color: 'text-[#087c39] dark:text-[#1ed760]',
  },
  {
    platform: '小宇宙',
    icon: 'xiaoyuzhou',
    nickname: 'HDAlex_John',
    url: 'https://www.xiaoyuzhoufm.com/podcast/68abb1781ed432ebb3d25d87',
    color: 'text-[#087c93] dark:text-[#69d6eb]',
  },
] as const;
</script>
