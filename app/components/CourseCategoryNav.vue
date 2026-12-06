<template>
  <!-- Category anchors -->
  <nav
    class="sticky top-[calc(var(--course-navbar-height)+0.5rem)] z-40 w-fit lg:hidden"
    :aria-label="$t('courses.categories')"
  >
    <details
      ref="mobileCategories"
      class="group dropdown"
      @keydown.esc.stop="closeMobileCategories(true)"
    >
      <summary
        ref="mobileCategoriesTrigger"
        class="btn min-h-11 list-none gap-2 rounded-full border-base-content/10 bg-base-100 px-4 font-medium text-base-content shadow-sm [&::-webkit-details-marker]:hidden"
      >
        <MdiFormatListBulleted class="size-4" aria-hidden="true" />
        {{ $t('courses.categories') }}
        <MdiChevronDown
          class="size-4 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <ul
        class="dropdown-content menu mt-2 w-56 max-w-[calc(100vw-2rem)] rounded-2xl border border-base-content/10 bg-base-100 p-1.5 text-base-content shadow-lg"
      >
        <li v-for="group in courseGroups" :key="group.id">
          <NuxtLink
            :to="`#${group.id}`"
            class="min-h-11 gap-2.5"
            @click="closeMobileCategories(true)"
          >
            <component
              :is="group.icon"
              class="size-4 shrink-0"
              aria-hidden="true"
            />
            <span class="min-w-0 wrap-anywhere">{{
              $t(`courses.groups.${group.id}`)
            }}</span>
          </NuxtLink>
        </li>
      </ul>
    </details>
  </nav>

  <nav
    :class="
      tocShown
        ? 'lg:pointer-events-none lg:opacity-0'
        : 'lg:pointer-events-auto lg:opacity-100'
    "
    class="sticky top-(--course-navbar-height) tabs-box z-40 tabs hidden w-full overflow-x-auto bg-base-100/80 backdrop-blur transition-opacity duration-300 lg:flex"
    :aria-label="$t('courses.categories')"
  >
    <NuxtLink
      v-for="group in courseGroups"
      :key="group.id"
      :to="`#${group.id}`"
      class="tab gap-1.5 text-sm whitespace-nowrap sm:text-base"
    >
      <component :is="group.icon" class="text-base sm:text-lg" />
      {{ $t(`courses.groups.${group.id}`) }}
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
import { onClickOutside } from '@vueuse/core';
import MdiChevronDown from '~icons/mdi/chevron-down';
import MdiFormatListBulleted from '~icons/mdi/format-list-bulleted';
import { courseGroups } from '~/data/courses';

defineProps<{ tocShown: boolean }>();

const mobileCategories = ref<HTMLDetailsElement | null>(null);
const mobileCategoriesTrigger = ref<HTMLElement | null>(null);

function closeMobileCategories(restoreFocus = false) {
  if (!mobileCategories.value?.open) return;

  mobileCategories.value.open = false;
  if (restoreFocus)
    mobileCategoriesTrigger.value?.focus({ preventScroll: true });
}

onClickOutside(mobileCategories, () => closeMobileCategories());
</script>
