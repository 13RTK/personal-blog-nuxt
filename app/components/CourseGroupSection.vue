<template>
  <section
    :id="group.id"
    class="scroll-mt-[calc(var(--course-navbar-height)+var(--course-anchor-offset))] pt-14"
  >
    <header
      class="flex flex-wrap items-center justify-between gap-4 border-b border-base-300 pb-4"
    >
      <div class="flex items-start gap-3">
        <span
          :class="
            cn(
              'flex size-11 shrink-0 items-center justify-center rounded-xl',
              group.accentBg,
              group.accent,
            )
          "
        >
          <component :is="group.icon" class="text-2xl" />
        </span>
        <div>
          <h2
            class="flex flex-wrap items-baseline gap-2 text-2xl font-semibold sm:text-3xl lg:text-4xl"
          >
            <span class="font-mono text-base text-base-content/40">
              0{{ groupIndex + 1 }}
            </span>
            {{ $t(`courses.groups.${group.id}`) }}
          </h2>
        </div>
      </div>
      <span
        class="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-base-300 bg-base-200/50 px-3 py-1 text-xs font-medium text-base-content/60 sm:text-sm"
      >
        <span class="font-mono text-base-content/80">
          {{ group.courses.length }}
        </span>
        {{ $t('courses.courseUnit', group.courses.length) }}
      </span>
    </header>

    <!-- Course grid: at most two cards per row. Each card flips on hover so
     the intro lives on the back instead of stretching the card. -->
    <div
      v-for="(section, sectionIndex) in sectionsOf(group)"
      :id="
        section.frameworks.length ? sectionAnchor(group, section) : undefined
      "
      :key="sectionIndex"
      class="mt-8 scroll-mt-[calc(var(--course-navbar-height)+var(--course-anchor-offset))]"
    >
      <div v-if="section.frameworks.length" class="flex items-center gap-2.5">
        <span
          class="flex size-6 items-center justify-center rounded-md"
          :style="{
            backgroundColor: `color-mix(in oklab, ${frameworkOf(sectionFramework(section)).color} 16%, transparent)`,
          }"
        >
          <img
            v-if="frameworkOf(sectionFramework(section)).logo"
            :src="frameworkOf(sectionFramework(section)).logo"
            :alt="sectionFramework(section)"
            width="14"
            height="14"
            loading="lazy"
            decoding="async"
            class="size-3.5 object-contain"
            :class="
              frameworkOf(sectionFramework(section)).invertDark && 'dark:invert'
            "
          />
          <MdiWidgetsOutline
            v-else
            class="size-3.5"
            :style="{ color: frameworkOf(sectionFramework(section)).color }"
          />
        </span>
        <span class="text-sm font-semibold tracking-wide sm:text-base">
          {{ sectionLabel(section) }}
        </span>
        <span class="font-mono text-xs text-base-content/40">
          {{ String(section.courses.length).padStart(2, '0') }}
        </span>
        <span class="h-px flex-1 bg-base-300" />
      </div>

      <ul class="mt-4 grid gap-6 md:grid-cols-2">
        <Motion
          v-for="(course, index) in section.courses"
          :key="course.link"
          as="li"
          :initial="{ opacity: 0, y: 24 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, amount: 0.2 }"
          :transition="{ duration: 0.5, ease: 'easeOut' }"
          class="relative isolate"
        >
          <CourseCard
            :course="course"
            :group="group"
            :index="index"
            :total="section.courses.length"
            :flipped="flippedCards.has(course.link)"
            @toggle="emit('toggle', $event)"
          />
        </Motion>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Motion } from 'motion-v';
import MdiWidgetsOutline from '~icons/mdi/widgets-outline';
import { cn } from '@/lib/utils';
import type { CourseGroup } from '~/data/courses';
import { frameworkOf } from '~/lib/course-meta';
import {
  sectionAnchor,
  sectionFramework,
  sectionsOf,
} from '~/lib/course-sections';

defineProps<{
  group: CourseGroup;
  groupIndex: number;
  flippedCards: Set<string>;
}>();

const emit = defineEmits<{ toggle: [link: string] }>();

const { sectionLabel } = useCourseCatalog();
</script>
