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
                <Icon
                  :icon="group.icon"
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
          <AnimatedModal v-model:open="startOpen">
            <RainbowButton
              is="button"
              type="button"
              class="h-12 px-8 text-base sm:h-14 sm:text-lg"
              @click="startOpen = true"
            >
              {{ $t('courses.howToStart') }}
            </RainbowButton>

            <AnimatedModalBody>
              <AnimatedModalContent>
                <h2 class="text-2xl font-semibold sm:text-3xl">
                  {{ $t('courses.whereToStart') }}
                </h2>

                <div class="mt-6">
                  <!-- Level 1: tracks -->
                  <div v-if="!activeTrack" class="flex flex-col gap-2">
                    <button
                      v-for="track in startTracks"
                      :key="track.id"
                      type="button"
                      class="flex w-full items-center gap-3 rounded-xl border border-base-300 bg-base-100 p-3 text-left transition hover:border-primary/40 hover:shadow-md"
                      @click="selectTrack(track.id)"
                    >
                      <span
                        class="flex size-10 shrink-0 items-center justify-center rounded-lg"
                        :class="track.accentBg"
                      >
                        <Icon
                          :icon="track.icon"
                          class="text-xl"
                          :class="track.accent"
                        />
                      </span>
                      <span class="flex-1 font-semibold">
                        {{ $t(`courses.startTracks.${track.id}`) }}
                      </span>
                      <span class="font-mono text-xs text-base-content/40">
                        {{ track.count }}
                      </span>
                      <Icon
                        :icon="
                          topicsOf(track.id).length > 0
                            ? 'mdi:chevron-right'
                            : 'mdi:arrow-right'
                        "
                        class="text-lg text-base-content/40"
                      />
                    </button>
                  </div>

                  <!-- Level 2: topics inside the picked track -->
                  <div v-else class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                      <button
                        type="button"
                        class="btn gap-1 btn-ghost px-2 btn-sm"
                        @click="selectedTrack = null"
                      >
                        <Icon icon="mdi:chevron-left" class="text-lg" />
                        {{ $t('courses.allTracks') }}
                      </button>
                      <span
                        class="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold"
                      >
                        <Icon
                          :icon="activeTrack.icon"
                          class="text-base"
                          :class="activeTrack.accent"
                        />
                        {{ $t(`courses.startTracks.${activeTrack.id}`) }}
                      </span>
                    </div>
                    <button
                      v-for="topic in topicsOf(activeTrack.id)"
                      :key="topic.id"
                      type="button"
                      class="flex items-center gap-3 rounded-xl border border-base-300 bg-base-100 p-3 text-left transition hover:border-primary/40 hover:shadow-md"
                      @click="startLearning(topic.id)"
                    >
                      <span class="flex-1 font-medium">{{ topic.label }}</span>
                      <span class="font-mono text-xs text-base-content/40">
                        {{ topic.count }}
                      </span>
                      <Icon
                        icon="mdi:arrow-right"
                        class="text-lg text-base-content/40"
                      />
                    </button>
                  </div>
                </div>
              </AnimatedModalContent>
            </AnimatedModalBody>
          </AnimatedModal>
          <NuxtLink
            to="https://space.bilibili.com/337242418"
            target="_blank"
            class="btn btn-ghost text-base text-slate-700 btn-lg sm:text-lg dark:text-slate-200"
          >
            <Icon icon="mdi:open-in-new" class="text-lg" />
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
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span
              class="absolute inset-0 flex items-center justify-center bg-slate-950/30"
            >
              <Icon icon="mdi:play" class="text-2xl text-white" />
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
          <Icon
            icon="mdi:arrow-right"
            class="mr-2 ml-auto text-lg text-base-content/40 transition group-hover:translate-x-1 group-hover:text-primary"
          />
        </NuxtLink>
      </HaloBorder>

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
            <Icon
              icon="mdi:format-list-bulleted"
              class="size-4"
              aria-hidden="true"
            />
            {{ $t('courses.categories') }}
            <Icon
              icon="mdi:chevron-down"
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
                <Icon
                  :icon="group.icon"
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
          <Icon :icon="group.icon" class="text-base sm:text-lg" />
          {{ $t(`courses.groups.${group.id}`) }}
        </NuxtLink>
      </nav>

      <!-- Course body plus the timeline table of contents on wide screens -->
      <div class="lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-10">
        <div>
          <section
            v-for="(group, groupIndex) in courseGroups"
            :id="group.id"
            :key="group.id"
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
                  <Icon :icon="group.icon" class="text-2xl" />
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
                section.frameworks.length
                  ? sectionAnchor(group, section)
                  : undefined
              "
              :key="sectionIndex"
              class="mt-8 scroll-mt-[calc(var(--course-navbar-height)+var(--course-anchor-offset))]"
            >
              <div
                v-if="section.frameworks.length"
                class="flex items-center gap-2.5"
              >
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
                    class="size-3.5 object-contain"
                    :class="
                      frameworkOf(sectionFramework(section)).invertDark &&
                      'dark:invert'
                    "
                  />
                  <Icon
                    v-else
                    icon="mdi:widgets-outline"
                    class="size-3.5"
                    :style="{
                      color: frameworkOf(sectionFramework(section)).color,
                    }"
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
                  <FlipCard
                    :flipped="flippedCards.has(course.link)"
                    class="@container aspect-video w-full"
                  >
                    <!-- Front: the cover. Clicking it still opens the course. -->
                    <div class="relative h-full w-full bg-slate-900 text-white">
                      <AppleBlurImage
                        :src="course.cover"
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
                            <span
                              class="relative inline-flex size-2 rounded-full bg-white"
                            />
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

                        <div
                          class="relative flex items-center justify-between gap-2"
                        >
                          <span
                            class="font-mono text-xs tracking-widest text-base-content/40 @sm:text-sm"
                          >
                            {{ String(index + 1).padStart(2, '0') }} /
                            {{
                              String(section.courses.length).padStart(2, '0')
                            }}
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

                        <div
                          class="relative mt-auto flex flex-wrap items-center gap-1"
                        >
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
                          <Icon icon="mdi:arrow-top-right" class="text-xs" />
                        </NuxtLink>
                      </div>
                    </template>
                  </FlipCard>

                  <!-- Touch screens cannot hover, so they get an explicit
                       flip control; desktop cards flip on hover. -->
                  <button
                    type="button"
                    class="absolute right-3 bottom-3 z-10 flex size-8 items-center justify-center rounded-full bg-slate-950/70 text-white/80 ring-1 ring-white/15 backdrop-blur transition active:scale-95 lg:hidden"
                    :aria-label="
                      flippedCards.has(course.link)
                        ? $t('courses.hideDetails', {
                            title: courseText(course, 'title'),
                          })
                        : $t('courses.showDetails', {
                            title: courseText(course, 'title'),
                          })
                    "
                    @click="toggleFlip(course.link)"
                  >
                    <Icon icon="mdi:rotate-3d-variant" class="text-base" />
                  </button>
                </Motion>
              </ul>
            </div>
          </section>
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
            to="https://space.bilibili.com/337242418"
            target="_blank"
            class="btn btn-outline btn-sm"
          >
            <Icon icon="mdi:television-classic" class="text-base" />
            HDAlex_John
          </NuxtLink>
          <NuxtLink
            to="https://github.com/13RTK"
            target="_blank"
            class="btn btn-ghost btn-sm"
          >
            <Icon icon="mdi:github" class="text-base" />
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
      <Icon icon="mdi:arrow-up" class="size-5" aria-hidden="true" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { onClickOutside, useWindowScroll } from '@vueuse/core';
import { Motion } from 'motion-v';
import AnimatedModal from '@/components/ui/animated-modal/AnimatedModal.vue';
import AnimatedModalBody from '@/components/ui/animated-modal/AnimatedModalBody.vue';
import AnimatedModalContent from '@/components/ui/animated-modal/AnimatedModalContent.vue';
import AppleBlurImage from '@/components/ui/apple-card/AppleBlurImage.vue';
import FlipCard from '@/components/ui/flip-card/FlipCard.vue';
import HaloBorder from '@/components/ui/halo-border/HaloBorder.vue';
import RainbowButton from '@/components/ui/rainbow-button/RainbowButton.vue';
import TocTimeline from '@/components/ui/timeline/TocTimeline.vue';
import { cn } from '@/lib/utils';
import {
  courseGroups,
  roadmap,
  type Course,
  type CourseGroup,
} from '~/data/courses';

const { t, te } = useI18n();
const route = useRoute();
const router = useRouter();

useHead(() => ({ title: t('navigation.courses') }));

const coursesHeading = ref<HTMLElement | null>(null);
const { y: scrollY } = useWindowScroll();
const showBackToTop = computed(() => scrollY.value > 480);

function scrollToTop() {
  coursesHeading.value?.focus({ preventScroll: true });

  if (route.hash) {
    return router.replace({ path: route.path, query: route.query, hash: '' });
  }

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}

function courseText(course: Course, field: 'title' | 'description') {
  const slug = course.cover
    .split('/')
    .pop()
    ?.replace(/\.[^.]+$/, '');
  const key = `catalog.${slug}.${field}`;
  return te(key) ? t(key) : course[field];
}

function levelLabel(level: Course['level']) {
  return t(`courses.levels.${level.toLowerCase().replace(' ', '-')}`);
}

function tagLabel(tag: string) {
  const key =
    tag === 'General'
      ? 'courses.general'
      : `courses.tags.${tag.toLowerCase().replaceAll(' ', '-')}`;
  return te(key) ? t(key) : tag;
}

// Courses published this year are highlighted in the card header.
const currentYear = new Date().getFullYear();

// The timeline rail replaces the category tabs once it is visible on desktop.
const tocShown = ref(false);

const mobileCategories = ref<HTMLDetailsElement | null>(null);
const mobileCategoriesTrigger = ref<HTMLElement | null>(null);

function closeMobileCategories(restoreFocus = false) {
  if (!mobileCategories.value?.open) return;

  mobileCategories.value.open = false;
  if (restoreFocus)
    mobileCategoriesTrigger.value?.focus({ preventScroll: true });
}

onClickOutside(mobileCategories, () => closeMobileCategories());

// Touch screens have no hover, so a small button flips the card instead.
const flippedCards = ref(new Set<string>());

function toggleFlip(link: string) {
  const next = new Set(flippedCards.value);
  if (next.has(link)) next.delete(link);
  else next.add(link);
  flippedCards.value = next;
}

// "How to start" asks for a track and jumps straight to that section.
const startOpen = ref(false);

const startTracks = [
  'frontend',
  'backend',
  'cross-platform',
  'ui-libraries',
].map((id) => {
  const group = courseGroups.find((item) => item.id === id);
  return {
    id,
    icon: group?.icon ?? 'mdi:widgets-outline',
    accent: group?.accent ?? 'text-primary',
    accentBg: group?.accentBg ?? 'bg-primary/10',
    count: group?.courses.length ?? 0,
  };
});

function startLearning(id: string) {
  startOpen.value = false;
  nextTick(() => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

// Picking a track swaps the option list for that track's topics, so the modal
// never shows two levels at once.
const selectedTrack = ref<string | null>(null);

const activeTrack = computed(
  () => startTracks.find((track) => track.id === selectedTrack.value) ?? null,
);

function topicsOf(id: string) {
  const group = courseGroups.find((item) => item.id === id);
  if (!group) return [];
  return sectionsOf(group)
    .filter((section) => section.frameworks.length > 0)
    .map((section) => ({
      id: sectionAnchor(group, section),
      label: sectionLabel(section) ?? t(`courses.groups.${group.id}`),
      count: section.courses.length,
    }));
}

// Tracks without framework sub-sections (Backend, Cross-platform) jump
// straight to their section instead of showing an empty topic list.
function selectTrack(id: string) {
  if (topicsOf(id).length > 0) selectedTrack.value = id;
  else startLearning(id);
}

watch(startOpen, (open) => {
  if (!open) selectedTrack.value = null;
});

// Tag colors are the brand colors of the technology they name, so a tag reads
// as the same visual identity as its logo. Monochrome logos (Next.js, shadcn,
// Express, Expo, SWR) fall back to a neutral grey that works in both themes.
const tagBrandColors: Record<string, string> = {
  // Frontend
  General: '#64748b',
  React: '#61dafb',
  Vue: '#42b883',
  'Vue 3': '#42b883',
  'Composition API': '#42b883',
  'Vue Router': '#42b883',
  Pinia: '#ffd859',
  Supabase: '#3ecf8e',
  'React 19': '#61dafb',
  Vite: '#646cff',
  SWR: '#71717a',
  'React Router': '#ca4245',
  zustand: '#a16207',
  'TanStack Query': '#ff4154',
  TypeScript: '#3178c6',
  Zod: '#3068c6',
  'Redux Toolkit': '#764abc',
  'Next.js': '#71717a',
  Prisma: '#0c344b',
  'Better Auth': '#f97316',
  Angular: '#dd0031',
  Signals: '#dd0031',
  Vitest: '#729b1a',
  'Testing Library': '#e33332',
  'Tailwind Elements': '#38bdf8',
  Shoelace: '#4098e1',
  daisyUI: '#ffc63a',
  StyleX: '#f43f5e',
  NutUI: '#fa2c19',
  shadcn: '#71717a',
  // Backend
  Git: '#f03c2e',
  'GitHub Actions': '#2088ff',
  'Node.js': '#5fa04e',
  Express: '#71717a',
  JWT: '#d63aff',
  Drizzle: '#c5f74f',
  NestJS: '#e0234e',
  DI: '#e0234e',
  IoC: '#e0234e',
  PostgreSQL: '#4169e1',
  SQL: '#4169e1',
  Docker: '#2496ed',
  Deployment: '#64748b',
  // Cross-platform
  'React Native': '#61dafb',
  Expo: '#71717a',
  NativeWind: '#38bdf8',
  Electron: '#47848f',
  Desktop: '#64748b',
  // SaaS / BaaS
  BaaS: '#64748b',
  PostgREST: '#3f7fbf',
};

function tagColor(tag: string) {
  return tagBrandColors[tag] ?? '#64748b';
}

function tagStyle(tag: string) {
  const color = tagColor(tag);
  return {
    backgroundColor: `color-mix(in oklab, ${color} 14%, transparent)`,
    borderColor: `color-mix(in oklab, ${color} 34%, transparent)`,
  };
}

// The level badge doubles as a topic badge, so every value gets its own hue.
const levelColors: Record<string, string> = {
  Beginner: '#10b981',
  Advanced: '#f59e0b',
  Project: '#8b5cf6',
  UI: '#fb7185',
  Database: '#0ea5e9',
  Container: '#2563eb',
  'Version Control': '#f97316',
  Runtime: '#22c55e',
  Framework: '#ef4444',
  API: '#a855f7',
  BaaS: '#14b8a6',
};

function levelColor(level: string) {
  return levelColors[level] ?? '#64748b';
}

// Frontend is one track but four ecosystems. Courses keep their learning order,
// so consecutive courses of the same framework are cut into sections instead of
// being reordered - everything else stays a single unnamed section.
interface CourseSection {
  /** Frameworks whose courses are in this section, in appearance order. */
  frameworks: string[];
  courses: Course[];
  /** Framework family used for grouping (Next.js belongs to React). */
  family?: string;
}

// Next.js is React with opinions, so both share one section.
const frameworkFamilies: Record<string, string> = {
  React: 'React',
  'Next.js': 'React',
};

function familyOf(framework?: string) {
  return framework ? (frameworkFamilies[framework] ?? framework) : undefined;
}

function sectionsOf(group: CourseGroup): CourseSection[] {
  const sections: CourseSection[] = [];

  for (const course of group.courses) {
    const family = familyOf(course.framework);
    const last = sections.at(-1);

    if (last && last.family === family) {
      last.courses.push(course);
      if (course.framework && !last.frameworks.includes(course.framework)) {
        last.frameworks.push(course.framework);
      }
    } else {
      sections.push({
        family,
        frameworks: course.framework ? [course.framework] : [],
        courses: [course],
      });
    }
  }

  return sections;
}

// A section is titled by its family, so Next.js courses still read as React.
function sectionFramework(section: CourseSection) {
  return section.family ?? section.frameworks[0];
}

function sectionLabel(section: CourseSection) {
  const framework = sectionFramework(section);
  return framework === 'General' ? t('courses.general') : framework;
}

// Anchors for the table of contents, one per framework section.
function sectionAnchor(group: CourseGroup, section: CourseSection) {
  const label = sectionFramework(section) ?? 'all';
  return `${group.id}-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

const tocGroups = computed(() =>
  courseGroups.map((group) => ({
    id: group.id,
    label: t(`courses.groups.${group.id}`),
    icon: group.icon,
    color: group.beamFrom,
    count: group.courses.length,
    sections: sectionsOf(group)
      .filter((section) => section.frameworks.length > 0)
      .map((section) => ({
        id: sectionAnchor(group, section),
        label: sectionLabel(section) ?? t(`courses.groups.${group.id}`),
        count: section.courses.length,
      })),
  })),
);

// Framework headers reuse the official logos and their brand colors.
const frameworkMeta: Record<
  string,
  { logo: string; color: string; invertDark?: boolean }
> = {
  Vue: { logo: '/imgs/vue.svg', color: '#42b883' },
  React: { logo: '/imgs/react.svg', color: '#61dafb' },
  'Next.js': { logo: '/imgs/nextjs.svg', color: '#71717a', invertDark: true },
  Angular: { logo: '/imgs/angular.svg', color: '#dd0031' },
};

const fallbackFramework = { logo: '', color: '#64748b' };

function frameworkOf(name?: string) {
  return (name && frameworkMeta[name]) || fallbackFramework;
}

// The navbar is sticky, so the category tabs have to stick right below it.
// Its height depends on the breakpoint, so it is measured instead of hardcoded.
const tabsOffset = ref(64);
let observer: ResizeObserver | undefined;

onMounted(() => {
  const navbar = document.querySelector<HTMLElement>('[data-navbar]');
  if (!navbar) return;

  const sync = () => (tabsOffset.value = navbar.offsetHeight);
  sync();

  observer = new ResizeObserver(sync);
  observer.observe(navbar);
});

onBeforeUnmount(() => observer?.disconnect());
</script>
