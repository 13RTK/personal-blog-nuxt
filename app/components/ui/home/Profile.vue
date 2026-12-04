<template>
  <header class="flex items-center gap-x-3">
    <!-- Avatar -->
    <section class="avatar-online avatar avatar-placeholder">
      <div class="w-32 rounded-full bg-neutral text-neutral-content">
        <span class="text-4xl">AJ</span>
      </div>
    </section>

    <section class="grow">
      <h1
        class="text-4xl font-medium text-gray-800 sm:text-7xl dark:text-neutral-200"
      >
        Alex John
      </h1>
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
    <UiHomeParagraph class="mt-3">
      <i18n-t keypath="home.courseIntro" scope="global">
        <template #vueIntro>
          <UiLinkPreview
            url="https://www.bilibili.com/video/BV1NNrvYQERH/"
            linkClass="hover:text-green-800 text-green-400"
            :width="400"
            :height="200"
          >
            {{ $t('home.courseLinks.vueIntro') }}
          </UiLinkPreview>
        </template>
        <template #vueAdvanced>
          <UiLinkPreview
            linkClass="hover:text-green-800 text-green-400"
            url="https://www.bilibili.com/video/BV1XS411c73U"
            :width="400"
            :height="200"
          >
            {{ $t('home.courseLinks.vueAdvanced') }}
          </UiLinkPreview>
        </template>
        <template #reactIntro>
          <UiLinkPreview
            url="https://www.bilibili.com/video/BV1jPvDBxE1C/"
            linkClass="hover:text-blue-800 text-blue-400"
            :width="400"
            :height="200"
          >
            {{ $t('home.courseLinks.reactIntro') }}
          </UiLinkPreview>
        </template>
        <template #reactAdvanced>
          <UiLinkPreview
            linkClass="hover:text-blue-800 text-blue-400"
            url="https://www.bilibili.com/video/BV1fS9KBDEoL"
            :width="400"
            :height="200"
          >
            {{ $t('home.courseLinks.reactAdvanced') }}
          </UiLinkPreview>
        </template>
        <template #reactNative>
          <UiLinkPreview
            url="https://www.bilibili.com/video/BV1Y38w6BEGY/"
            linkClass="hover:text-blue-800 text-blue-400"
            :width="400"
            :height="200"
          >
            React Native
          </UiLinkPreview>
        </template>
        <template #next>
          <UiLinkPreview
            url="https://www.bilibili.com/video/BV1d77C6hEdy/"
            linkClass="hover:text-neutral-800 text-neutral-400"
            :width="400"
            :height="200"
          >
            Next.js
          </UiLinkPreview>
        </template>
        <template #angular>
          <UiLinkPreview
            url="https://www.bilibili.com/video/BV1ZDpJzbELS/"
            linkClass="hover:text-red-800 text-red-400"
            :width="400"
            :height="200"
          >
            Angular
          </UiLinkPreview>
        </template>
        <template #node>
          <UiLinkPreview
            url="https://www.bilibili.com/video/BV1GCoBY7ES3"
            linkClass="hover:text-green-800 text-[#589042]"
            :width="400"
            :height="200"
          >
            {{ $t('home.courseLinks.node') }}
          </UiLinkPreview>
        </template>
        <template #nest>
          <UiLinkPreview
            url="https://www.bilibili.com/video/BV1DbcMzbEkw/"
            linkClass="hover:text-red-800 text-red-400"
            :width="400"
            :height="200"
          >
            NestJS
          </UiLinkPreview>
        </template>
        <template #electron>
          <UiLinkPreview
            url="https://www.bilibili.com/video/BV1gMpE6FEG7/"
            linkClass="hover:text-blue-800 text-blue-400"
            :width="400"
            :height="200"
          >
            Electron
          </UiLinkPreview>
        </template>
        <template #vitest>
          <UiLinkPreview
            url="https://www.bilibili.com/video/BV1DoCiBwEit/"
            linkClass="hover:text-green-800 text-green-400"
            :width="400"
            :height="200"
          >
            Vitest
          </UiLinkPreview>
        </template>
        <template #postgres>
          <UiLinkPreview
            url="https://www.bilibili.com/video/BV1MrKpzLE2t/"
            linkClass="hover:text-blue-800 text-blue-400"
            :width="400"
            :height="200"
          >
            PostgreSQL
          </UiLinkPreview>
        </template>
      </i18n-t>
    </UiHomeParagraph>

    <UiHomeSocialLinks />
  </article>
</template>
