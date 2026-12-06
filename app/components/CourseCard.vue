<template>
  <FlipCard :flipped="flipped" class="@container aspect-video w-full">
    <!-- Front: the cover. Clicking it still opens the course. -->
    <div class="relative h-full w-full bg-slate-900 text-white">
      <AppleBlurImage
        :src="course.cover"
        :srcset="srcsetFor(course.cover)"
        sizes="(min-width: 768px) 50vw, 100vw"
        :alt="courseText(course, 'title')"
        class="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />

      <!-- Photo edges are darkened so the overlaid text stays legible -->
      <div
        class="pointer-events-none absolute inset-0 bg-linear-to-b from-slate-950/70 via-slate-950/20 to-slate-950/90"
      />

      <div
        class="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-1.5 p-3 @sm:gap-2 @sm:p-4"
      >
        <span
          class="rounded-full px-2 py-0.5 text-[10px] font-semibold text-white ring-1 ring-white/30 backdrop-blur-sm @sm:px-2.5 @sm:py-1 @sm:text-xs"
          :style="{
            backgroundColor: `color-mix(in oklab, ${levelColor(course.level)} 72%, transparent)`,
            boxShadow: `0 6px 18px -8px ${levelColor(course.level)}`,
            textShadow: '0 1px 2px rgb(0 0 0 / 0.25)',
          }"
        >
          {{ levelLabel(course.level) }}
        </span>
        <span
          v-if="course.year === currentYear"
          class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ring-1 ring-white/50 @sm:gap-1.5 @sm:px-3 @sm:py-1 @sm:text-xs"
          :style="{
            backgroundImage: `linear-gradient(100deg, ${group.beamFrom}, ${group.beamTo})`,
            boxShadow: `0 0 0 3px color-mix(in oklab, ${group.beamFrom} 28%, transparent), 0 10px 26px -8px ${group.beamFrom}`,
            textShadow: '0 1px 2px rgb(0 0 0 / 0.35)',
          }"
        >
          <span class="relative flex size-2">
            <span
              class="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75"
            />
            <span class="relative inline-flex size-2 rounded-full bg-white" />
          </span>
          {{ $t('courses.thisYear') }}
        </span>
        <span
          v-else
          class="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/60 backdrop-blur-sm @sm:px-2.5 @sm:py-1 @sm:text-xs"
        >
          {{ course.year }}
        </span>
      </div>

      <div
        class="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-1 p-3 pr-14 lg:pr-4 @sm:p-4"
      >
        <h3
          class="line-clamp-2 text-base leading-snug font-semibold [text-shadow:0_1px_3px_rgb(0_0_0/0.6)] @sm:text-lg @2xl:text-2xl"
        >
          {{ courseText(course, 'title') }}
        </h3>
      </div>
    </div>

    <!-- Back: the course intro, revealed by the flip -->
    <template #back>
      <div
        class="relative flex h-full flex-col gap-1.5 overflow-hidden p-3 @sm:p-4 @lg:gap-2 @lg:p-5"
      >
        <div
          class="pointer-events-none absolute inset-0"
          :style="{
            backgroundImage: `radial-gradient(120% 120% at 100% 0%, ${group.beamFrom}22, transparent 60%)`,
          }"
        />

        <div class="relative flex items-center justify-between gap-2">
          <span
            class="font-mono text-xs tracking-widest text-base-content/40 @sm:text-sm"
          >
            {{ String(index + 1).padStart(2, '0') }} /
            {{ String(total).padStart(2, '0') }}
          </span>
          <span
            class="rounded-full border px-1.5 py-0.5 text-[10px] font-medium tracking-[0.1em] uppercase @sm:text-xs"
            :style="{
              backgroundColor: `color-mix(in oklab, ${levelColor(course.level)} 12%, transparent)`,
              borderColor: `color-mix(in oklab, ${levelColor(course.level)} 34%, transparent)`,
              color: levelColor(course.level),
            }"
          >
            {{ levelLabel(course.level) }}
          </span>
        </div>

        <h3
          class="relative line-clamp-2 text-base leading-snug font-semibold @sm:text-lg @lg:text-2xl @2xl:text-[1.625rem]"
        >
          {{ courseText(course, 'title') }}
        </h3>
        <p
          class="relative line-clamp-2 text-xs leading-relaxed text-base-content/60 @sm:text-sm @lg:text-lg @2xl:text-xl"
        >
          {{ courseText(course, 'description') }}
        </p>

        <div class="relative mt-auto flex flex-wrap items-center gap-1">
          <span
            v-for="tag in course.tags"
            :key="tag"
            class="inline-flex shrink-0 items-center gap-1 rounded-full border px-1.5 py-0 text-[10px] font-medium whitespace-nowrap text-base-content/80 @sm:text-xs @lg:gap-1.5 @lg:px-2 @lg:py-0.5 @lg:text-base/5"
            :style="tagStyle(tag)"
          >
            <span
              class="size-1 rounded-full"
              :style="{ backgroundColor: tagColor(tag) }"
            />
            {{ tagLabel(tag) }}
          </span>
        </div>

        <NuxtLink
          :to="course.link"
          target="_blank"
          :class="
            cn(
              'relative mr-10 inline-flex items-center gap-1 text-xs font-medium lg:mr-0 @sm:text-sm @lg:text-lg @2xl:text-xl',
              group.accent,
            )
          "
        >
          {{ $t('courses.watchOnBilibili') }}
          <MdiArrowTopRight class="text-xs" />
        </NuxtLink>
      </div>
    </template>
  </FlipCard>

  <!-- Touch screens cannot hover, so they get an explicit flip control;
       desktop cards flip on hover. -->
  <button
    type="button"
    class="absolute right-3 bottom-3 z-10 flex size-8 items-center justify-center rounded-full bg-slate-950/70 text-white/80 ring-1 ring-white/15 backdrop-blur transition active:scale-95 lg:hidden"
    :aria-label="
      flipped
        ? $t('courses.hideDetails', { title: courseText(course, 'title') })
        : $t('courses.showDetails', { title: courseText(course, 'title') })
    "
    @click="emit('toggle', course.link)"
  >
    <MdiRotate3dVariant class="text-base" />
  </button>
</template>

<script setup lang="ts">
import MdiArrowTopRight from '~icons/mdi/arrow-top-right';
import MdiRotate3dVariant from '~icons/mdi/rotate-3d-variant';
import AppleBlurImage from '@/components/ui/apple-card/AppleBlurImage.vue';
import FlipCard from '@/components/ui/flip-card/FlipCard.vue';
import { cn } from '@/lib/utils';
import type { Course, CourseGroup } from '~/data/courses';
import { levelColor, tagColor, tagStyle } from '~/lib/course-meta';
import { srcsetFor } from '~/lib/images';

defineProps<{
  course: Course;
  group: CourseGroup;
  index: number;
  total: number;
  flipped: boolean;
}>();

const emit = defineEmits<{ toggle: [link: string] }>();

const { courseText, levelLabel, tagLabel } = useCourseCatalog();

// Courses published this year are highlighted in the card header.
const currentYear = new Date().getFullYear();
</script>
