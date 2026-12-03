<template>
  <div class="my-2 flex w-full items-center justify-center">
    <UiAnimateGrid :cards>
      <template #logo="{ logo }">
        <img class="logo mx-auto h-10 w-auto" :src="logo" />
      </template>
    </UiAnimateGrid>
  </div>
</template>

<script lang="ts" setup>
import vue from '/imgs/vue.svg';
import react from '/imgs/react.svg';
import nodejs from '/imgs/nodejs.svg';
import git from '/imgs/git.svg';
import gitee from '/imgs/gitee.svg';
import supabase from '/imgs/supabase.svg';
import shadcn from '/imgs/shadcn.svg';
import materialui from '/imgs/materialui.svg';
import daisyui from '/imgs/daisyui.svg';
import shoelace from '/imgs/shoelace.svg';
import docker from '/imgs/docker.svg';
import more from '/imgs/more.svg';

const cards = [
  {
    logo: vue,
    link: 'https://www.bilibili.com/video/BV1NNrvYQERH/',
    desc: 'Vue',
  },
  {
    logo: react,
    link: 'https://www.bilibili.com/video/BV1qK421x79b/',
    desc: 'React',
  },
  {
    logo: nodejs,
    link: 'https://www.bilibili.com/video/BV1GCoBY7ES3',
    desc: 'NodeJS',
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
  {
    logo: more,
    link: '/courses',
    desc: 'Explore more courses',
  },
];
</script>
