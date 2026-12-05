<template>
  <div class="mx-auto w-full max-w-2xl px-4 pt-10 sm:px-6 lg:max-w-3xl lg:px-8">
    <!-- Profile -->
    <UiHomeProfile />

    <!-- Projects -->
    <section class="mt-10 sm:mt-14">
      <h2 class="mb-5 text-2xl font-medium text-gray-800 dark:text-neutral-200">
        {{ $t('home.courses') }}
      </h2>

      <!-- Courses Grid -->
      <UiHomeCourseGrid />
    </section>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n();

useHead(() => ({ title: t('site.name') }));
</script>
