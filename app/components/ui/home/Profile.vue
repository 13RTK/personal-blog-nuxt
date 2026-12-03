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
        Full Stack Developer, Content Creator
      </p>
    </section>
  </header>
  <!-- End Profile -->

  <!-- About -->
  <article class="mt-8">
    <UiHomeParagraph>
      I'm a remote full-stack developer and a content creator. currently, I work
      as a team leader of frontend-dev team.
    </UiHomeParagraph>
    <UiHomeParagraph class="mt-3">
      My expertise spans frontend development, backend development, SaaS
      integration and Cloud-Platform host.
    </UiHomeParagraph>
    <UiHomeParagraph class="mt-3">
      I help transform ideas into polished products by balancing rapid
      prototyping with clean, maintainable code—optimizing both velocity and
      quality.
    </UiHomeParagraph>
    <UiHomeParagraph class="mt-3">
      I'm keep making several free courses for beginners:
      <UiLinkPreview
        url="https://www.bilibili.com/video/BV1NNrvYQERH/"
        linkClass="hover:text-green-800 text-green-400"
        :width="400"
        :height="200"
        >Vue Concise
      </UiLinkPreview>
      and
      <UiLinkPreview
        linkClass="hover:text-green-800 text-green-400"
        url="https://www.bilibili.com/video/BV1XS411c73U"
        :width="400"
        :height="200"
      >
        Vue Advanced </UiLinkPreview
      >,
      <UiLinkPreview
        url="https://www.bilibili.com/video/BV1qK421x79b/"
        linkClass="hover:text-blue-800 text-blue-400"
        :width="400"
        :height="200"
      >
        React Concise
      </UiLinkPreview>
      and
      <UiLinkPreview
        linkClass="hover:text-blue-800 text-blue-400"
        url="https://www.bilibili.com/video/BV1ow4m1r7fK"
        :width="400"
        :height="200"
      >
        React Advanced </UiLinkPreview
      >,
      <UiLinkPreview
        url="https://www.bilibili.com/video/BV1GCoBY7ES3"
        linkClass="hover:text-green-800 text-[#589042]"
        :width="400"
        :height="200"
      >
        NodeJS Concise
      </UiLinkPreview>
      etc.
    </UiHomeParagraph>

    <UiHomeSocialLinks />
  </article>
</template>
