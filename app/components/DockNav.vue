<template>
  <UiDock class="mb-6">
    <!-- Home -->
    <UiDockIcon class="flex flex-row items-center">
      <div class="tooltip tooltip-bottom">
        <div class="tooltip-content dark:bg-white">
          <div
            class="-rotate-10 animate-bounce text-2xl font-black text-blue-600 dark:text-orange-400"
          >
            {{ $t('navigation.backHome') }}
          </div>
        </div>
        <NuxtLinkLocale
          to="/"
          :aria-label="$t('navigation.home')"
          class="inline-flex cursor-pointer"
        >
          <IcBaselineHome
            class="text-4xl text-blue-500 opacity-70 transition-colors hover:text-orange-500 dark:text-blue-200 dark:hover:text-orange-400"
          />
        </NuxtLinkLocale>
      </div>
    </UiDockIcon>
    <UiDockSeparator />
    <!-- Blogs -->
    <UiDockIcon class="flex flex-row items-center">
      <div class="tooltip tooltip-bottom">
        <div class="tooltip-content dark:bg-white">
          <div
            class="-rotate-10 animate-bounce text-2xl font-black text-blue-600 dark:text-orange-400"
          >
            {{ $t('navigation.blogs') }}
          </div>
        </div>
        <NuxtLinkLocale
          to="/blogs"
          :aria-label="$t('navigation.blogs')"
          class="inline-flex cursor-pointer"
        >
          <IcBaselineEditNote
            class="text-4xl text-blue-500 opacity-70 transition-colors hover:text-orange-500 dark:text-blue-200 dark:hover:text-orange-400"
          />
        </NuxtLinkLocale>
      </div>
    </UiDockIcon>
    <UiDockSeparator />
    <!-- Courses -->
    <UiDockIcon class="flex flex-row items-center">
      <div class="tooltip tooltip-bottom">
        <div class="tooltip-content dark:bg-white">
          <div
            class="-rotate-10 animate-bounce text-2xl font-black text-blue-600 dark:text-orange-400"
          >
            {{ $t('navigation.courses') }}
          </div>
        </div>
        <NuxtLinkLocale
          to="/courses"
          :aria-label="$t('navigation.courses')"
          class="inline-flex cursor-pointer"
        >
          <MaterialSymbolsBook2
            class="text-4xl text-blue-500 opacity-70 transition-colors hover:text-orange-500 dark:text-blue-200 dark:hover:text-orange-400"
          />
        </NuxtLinkLocale>
      </div>
    </UiDockIcon>
    <UiDockSeparator />
    <!-- Contact -->
    <UiDockIcon class="flex flex-row items-center">
      <div class="tooltip tooltip-bottom">
        <div class="tooltip-content dark:bg-white">
          <div
            class="-rotate-10 animate-bounce text-2xl font-black text-green-600 dark:text-orange-400"
          >
            {{ $t('navigation.contact') }}
          </div>
        </div>
        <NuxtLinkLocale
          to="/contact"
          :aria-label="$t('navigation.contact')"
          class="inline-flex cursor-pointer"
        >
          <MdiEmail
            class="text-4xl text-green-500 opacity-70 transition-colors hover:text-orange-500 dark:text-green-200 dark:hover:text-orange-400"
          />
        </NuxtLinkLocale>
      </div>
    </UiDockIcon>
  </UiDock>
</template>

<script setup lang="ts">
import IcBaselineEditNote from '~icons/ic/baseline-edit-note';
import IcBaselineHome from '~icons/ic/baseline-home';
import MaterialSymbolsBook2 from '~icons/material-symbols/book-2';
import MdiEmail from '~icons/mdi/email';
</script>
