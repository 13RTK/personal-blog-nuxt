<template>
  <UiDock class="mb-6">
    <!-- Home -->
    <UiDockIcon class="flex flex-row items-center">
      <div class="tooltip tooltip-bottom">
        <div class="tooltip-content dark:bg-white">
          <div
            class="-rotate-10 animate-bounce text-2xl font-black text-blue-600 dark:text-orange-400"
          >
            Back Home
          </div>
        </div>
        <Icon
          icon="ic:baseline-home"
          class="text-4xl text-blue-500 opacity-70 transition-colors hover:text-orange-500 dark:text-blue-200 dark:hover:text-orange-400"
          @click="() => $router.push('/')"
        />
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
            Blogs
          </div>
        </div>
        <!-- TODO: Add link to blogs -->
        <Icon
          icon="ic:baseline-edit-note"
          class="text-4xl text-blue-500 opacity-70 transition-colors hover:text-orange-500 dark:text-blue-200 dark:hover:text-orange-400"
          @click="() => toast.info({ title: 'Coming soon' })"
        />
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
            Courses
          </div>
        </div>
        <Icon
          icon="material-symbols:book-2"
          class="text-4xl text-blue-500 opacity-70 transition-colors hover:text-orange-500 dark:text-blue-200 dark:hover:text-orange-400"
          @click="() => $router.push('/courses')"
        />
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
            Contact
          </div>
        </div>
        <Icon
          icon="mdi:email"
          class="text-4xl text-green-500 opacity-70 transition-colors hover:text-orange-500 dark:text-green-200 dark:hover:text-orange-400"
          @click="() => toast.info({ title: 'Coming soon' })"
        />
      </div>
    </UiDockIcon>
  </UiDock>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';

const toast = useToast();
</script>
