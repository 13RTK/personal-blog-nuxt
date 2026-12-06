<template>
  <div class="my-2 flex w-full items-center justify-center">
    <UiAnimateGrid :cards>
      <template #logo="{ logo }">
        <img
          class="logo h-10 w-10 object-contain"
          :class="darkLogos.has(logo) && 'dark:invert'"
          :src="logo"
          alt=""
          width="40"
          height="40"
          loading="lazy"
          decoding="async"
        />
      </template>
    </UiAnimateGrid>
  </div>
</template>

<script lang="ts" setup>
import vue from '/imgs/vue.svg';
import react from '/imgs/react.svg';
import expo from '/imgs/expo.svg';
import nextjs from '/imgs/nextjs.svg';
import angular from '/imgs/angular.svg';
import nodejs from '/imgs/nodejs.svg';
import nestjs from '/imgs/nestjs.svg';
import electron from '/imgs/electron.svg';
import vitest from '/imgs/vitest.svg';
import postgresql from '/imgs/postgresql.svg';
import git from '/imgs/git.svg';
import gitee from '/imgs/gitee.svg';
import supabase from '/imgs/supabase.svg';
import shadcn from '/imgs/shadcn.svg';
import materialui from '/imgs/materialui.svg';
import daisyui from '/imgs/daisyui.svg';
import shoelace from '/imgs/shoelace.svg';
import docker from '/imgs/docker-mark.svg';
import more from '/imgs/more.svg';

// Logos drawn in black (or `currentColor`, which resolves to black inside an
// <img>) disappear on the dark background, so they are inverted in dark mode.
const darkLogos = new Set([nextjs, shadcn, expo]);
const { t } = useI18n();
const localePath = useLocalePath();

const courses = [
  {
    logo: vue,
    link: 'https://www.bilibili.com/video/BV1NNrvYQERH/',
    desc: 'Vue',
  },
  {
    logo: react,
    link: 'https://www.bilibili.com/video/BV1jPvDBxE1C/',
    desc: 'React',
  },
  {
    logo: expo,
    link: 'https://www.bilibili.com/video/BV1Y38w6BEGY/',
    desc: 'React Native',
  },
  {
    logo: nextjs,
    link: 'https://www.bilibili.com/video/BV1d77C6hEdy/',
    desc: 'Next.js',
  },
  {
    logo: angular,
    link: 'https://www.bilibili.com/video/BV1ZDpJzbELS/',
    desc: 'Angular',
  },
  {
    logo: nodejs,
    link: 'https://www.bilibili.com/video/BV1GCoBY7ES3',
    desc: 'NodeJS',
  },
  {
    logo: nestjs,
    link: 'https://www.bilibili.com/video/BV1DbcMzbEkw/',
    desc: 'NestJS',
  },
  {
    logo: electron,
    link: 'https://www.bilibili.com/video/BV1gMpE6FEG7/',
    desc: 'Electron',
  },
  {
    logo: vitest,
    link: 'https://www.bilibili.com/video/BV1DoCiBwEit/',
    desc: 'Vitest',
  },
  {
    logo: postgresql,
    link: 'https://www.bilibili.com/video/BV1MrKpzLE2t/',
    desc: 'PostgreSQL',
  },
  {
    logo: git,
    link: 'https://www.bilibili.com/video/BV1Hkr7YYEh8/',
    desc: 'Git',
  },
  {
    logo: gitee,
    link: 'https://www.bilibili.com/video/BV1bRN2enEtV/',
    desc: 'Gitee',
  },
  {
    logo: supabase,
    link: 'https://www.bilibili.com/video/BV1LJ4m1K7SX/',
    desc: 'Supabase',
  },
  {
    logo: shadcn,
    link: 'https://www.bilibili.com/video/BV1ye411v7Q2/',
    desc: 'Shadcn',
  },
  {
    logo: materialui,
    link: 'https://www.bilibili.com/video/BV1Ci421Q72o/',
    desc: 'Material UI',
  },
  {
    logo: daisyui,
    link: 'https://www.bilibili.com/video/BV1fY9JY8E5x/',
    desc: 'daisyUI',
  },
  {
    logo: shoelace,
    link: 'https://www.bilibili.com/video/BV1xw411N7hM/',
    desc: 'Shoelace',
  },
  {
    logo: docker,
    link: 'https://www.bilibili.com/video/BV1vxcweoEJS/',
    desc: 'Docker',
  },
].map((course) => ({ ...course, target: '_blank' }));

const cards = computed(() => [
  ...courses,
  {
    logo: more,
    link: localePath('/courses'),
    desc: t('home.moreCourses'),
  },
]);
</script>
