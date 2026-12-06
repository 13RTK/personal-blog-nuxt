<template>
  <div class="pb-16">
    <UiAuroraBackground
      class="h-[56vh] min-h-[420px] items-center justify-center px-4 text-center"
    >
      <Motion
        as="div"
        :initial="{ opacity: 0, y: 24, filter: 'blur(8px)' }"
        :animate="{ opacity: 1, y: 0, filter: 'blur(0px)' }"
        :transition="{ duration: 0.7, ease: 'easeOut' }"
        class="relative flex max-w-4xl flex-col items-center gap-5"
      >
        <span
          class="badge badge-outline text-sm badge-lg tracking-[0.25em] text-slate-700 uppercase sm:text-base dark:text-slate-200"
        >
          {{ $t('courses.learningPath') }}
        </span>
        <h1
          ref="coursesHeading"
          tabindex="-1"
          class="text-6xl font-bold text-slate-950 sm:text-8xl lg:text-9xl dark:text-white"
        >
          {{ $t('navigation.courses') }}
        </h1>

        <!-- The tracks are independent entry points, so they are not chained -->
        <div
          class="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
        >
          <template v-for="(group, index) in courseGroups" :key="group.id">
            <Motion
              as="div"
              :initial="{ opacity: 0, y: 10 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ delay: 0.25 + index * 0.1, duration: 0.45 }"
            >
              <NuxtLink
                :to="`#${group.id}`"
                class="group flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/50 px-4 py-2.5 text-base text-slate-700 backdrop-blur transition hover:-translate-y-0.5 hover:border-slate-900/25 hover:bg-white/80 sm:text-lg dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-white/35 dark:hover:bg-white/10"
              >
                <component
                  :is="group.icon"
                  :class="
                    cn(
                      'text-lg transition group-hover:scale-110 sm:text-xl',
                      group.accent,
                    )
                  "
                />
                {{ $t(`courses.groups.${group.id}`) }}
                <span class="font-mono text-sm opacity-40">
                  {{ group.courses.length }}
                </span>
              </NuxtLink>
            </Motion>
          </template>
        </div>

        <div class="flex flex-wrap justify-center gap-2 pt-2">
          <StartLearningModal />
          <NuxtLink
            :to="bilibiliProfile.url"
            target="_blank"
            class="btn btn-ghost text-base text-slate-700 btn-lg sm:text-lg dark:text-slate-200"
          >
            <MdiOpenInNew class="text-lg" />
            {{ $t('courses.bilibiliChannel') }}
          </NuxtLink>
        </div>
      </Motion>
    </UiAuroraBackground>

    <div
      :style="{ '--course-navbar-height': `${tabsOffset}px` }"
      class="mx-auto w-full max-w-7xl px-4 [--course-anchor-offset:4rem] sm:px-6 lg:px-8 lg:[--course-anchor-offset:6rem]"
    >
      <!-- Roadmap -->
      <HaloBorder class="mt-8 mb-6">
        <NuxtLink
          :to="roadmap.link"
          target="_blank"
          class="group flex items-center gap-4 rounded-2xl border border-base-300 bg-base-100 p-3 transition hover:shadow-lg"
        >
          <div class="relative h-16 w-28 shrink-0 overflow-hidden rounded-xl">
            <img
              :src="roadmap.cover"
              alt=""
              width="112"
              height="64"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span
              class="absolute inset-0 flex items-center justify-center bg-slate-950/30"
            >
              <MdiPlay class="text-2xl text-white" />
            </span>
          </div>
          <div class="min-w-0">
            <h2 class="truncate text-lg font-semibold sm:text-xl">
              {{ $t('courses.roadmap') }}
            </h2>
            <span class="font-mono text-sm text-base-content/40">
              {{ roadmap.year }}
            </span>
          </div>
          <MdiArrowRight
            class="mr-2 ml-auto text-lg text-base-content/40 transition group-hover:translate-x-1 group-hover:text-primary"
          />
        </NuxtLink>
      </HaloBorder>

      <CourseCategoryNav :toc-shown="tocShown" />

      <!-- Course body plus the timeline table of contents on wide screens -->
      <div class="lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-10">
        <div>
          <CourseGroupSection
            v-for="(group, groupIndex) in courseGroups"
            :key="group.id"
            :group="group"
            :group-index="groupIndex"
            :flipped-cards="flippedCards"
            @toggle="toggleFlip"
          />
        </div>

        <aside class="hidden lg:block">
          <div class="sticky" :style="{ top: `${tabsOffset + 88}px` }">
            <TocTimeline
              v-model:shown="tocShown"
              :groups="tocGroups"
              :offset="tabsOffset"
            />
          </div>
        </aside>
      </div>

      <!-- Outro -->
      <div class="mt-16 flex flex-col items-center gap-3 text-center">
        <p class="text-sm text-base-content/60 sm:text-base">
          {{ $t('courses.outro') }}
        </p>
        <div class="flex flex-wrap justify-center gap-2">
          <NuxtLink
            :to="bilibiliProfile.url"
            target="_blank"
            class="btn btn-outline btn-sm"
          >
            <MdiTelevisionClassic class="text-base" />
            HDAlex_John
          </NuxtLink>
          <NuxtLink
            :to="githubProfile.url"
            target="_blank"
            class="btn btn-ghost btn-sm"
          >
            <MdiGithub class="text-base" />
            GitHub
          </NuxtLink>
        </div>
      </div>
    </div>

    <button
      v-if="showBackToTop"
      type="button"
      class="btn fixed right-[calc(env(safe-area-inset-right,0px)+1rem)] bottom-[calc(env(safe-area-inset-bottom,0px)+1rem)] z-30 btn-circle size-12 border-sky-800 bg-sky-700 text-white shadow-lg ring-2 ring-white hover:bg-sky-800 focus-visible:outline-offset-4 focus-visible:outline-sky-700 lg:hidden dark:border-sky-200 dark:bg-sky-300 dark:text-slate-950 dark:ring-slate-950 dark:hover:bg-sky-200 dark:focus-visible:outline-sky-300"
      :aria-label="$t('courses.backToTop')"
      @click="scrollToTop"
    >
      <MdiArrowUp class="size-5" aria-hidden="true" />
    </button>
  </div>
</template>

<script setup lang="ts">
import MdiArrowRight from '~icons/mdi/arrow-right';
import MdiArrowUp from '~icons/mdi/arrow-up';
import MdiGithub from '~icons/mdi/github';
import MdiOpenInNew from '~icons/mdi/open-in-new';
import MdiPlay from '~icons/mdi/play';
import MdiTelevisionClassic from '~icons/mdi/television-classic';
import { Motion } from 'motion-v';
import HaloBorder from '@/components/ui/halo-border/HaloBorder.vue';
import TocTimeline from '@/components/ui/timeline/TocTimeline.vue';
import { cn } from '@/lib/utils';
import { courseGroups, roadmap } from '~/data/courses';
import { bilibiliProfile, githubProfile } from '~/data/social';

const { t } = useI18n();

useHead(() => ({ title: t('navigation.courses') }));

const { tocGroups } = useCourseCatalog();
const {
  coursesHeading,
  showBackToTop,
  scrollToTop,
  tocShown,
  flippedCards,
  toggleFlip,
  tabsOffset,
} = useCoursePage();
</script>
