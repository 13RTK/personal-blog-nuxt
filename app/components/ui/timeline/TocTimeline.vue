<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';

export interface TocSection {
  id: string;
  label: string;
  count: number;
}

export interface TocGroup {
  id: string;
  label: string;
  icon: string;
  color: string;
  count: number;
  sections: TocSection[];
}

interface Props {
  groups: TocGroup[];
  /** Height of the sticky navbar, so the rail clears it. */
  offset?: number;
}

// Adapted from Inspira UI's Timeline: the same vertical rail, nodes and
// scroll-driven fill, compressed into a table of contents.
const props = withDefaults(defineProps<Props>(), {
  offset: 64,
});

const activeId = ref('');
const progress = ref(0);
// Exposed so the page can hide its own category tabs once this rail appears.
const shown = defineModel<boolean>('shown', { default: false });
let targets: HTMLElement[] = [];

const activeGroupId = computed(
  () =>
    props.groups.find(
      (group) =>
        group.id === activeId.value ||
        group.sections.some((section) => section.id === activeId.value),
    )?.id ?? '',
);

function measure() {
  const ids = props.groups.flatMap((group) => [
    group.id,
    ...group.sections.map((section) => section.id),
  ]);
  targets = ids
    .map((id) => document.getElementById(id))
    .filter((element): element is HTMLElement => element !== null);
}

function onScroll() {
  const threshold = props.offset + 140;

  // Only show up once the first category reaches the sticky tabs.
  const first = props.groups[0]
    ? document.getElementById(props.groups[0].id)
    : null;
  shown.value = first
    ? first.getBoundingClientRect().top <= threshold
    : window.scrollY > 320;

  let current = '';
  for (const element of targets) {
    if (element.getBoundingClientRect().top <= threshold) current = element.id;
  }
  activeId.value = current;

  // Fill the rail as the reader moves through the page.
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.value = scrollable > 0 ? window.scrollY / scrollable : 0;
}

let frame = 0;
function handleScroll() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    onScroll();
  });
}

onMounted(async () => {
  await nextTick();
  measure();
  onScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', measure);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('resize', measure);
  if (frame) cancelAnimationFrame(frame);
});
</script>

<template>
  <nav
    :aria-label="$t('courses.onThisPage')"
    class="transition duration-500"
    :class="
      shown
        ? 'translate-y-0 opacity-100'
        : 'pointer-events-none translate-y-2 opacity-0'
    "
  >
    <p
      class="mb-4 text-xs font-semibold tracking-[0.18em] text-base-content/40 uppercase"
    >
      {{ $t('courses.onThisPage') }}
    </p>

    <div class="relative">
      <span class="absolute top-1 bottom-1 left-[5px] w-px bg-base-300" />
      <span
        class="absolute top-1 left-[5px] w-px bg-linear-to-b from-primary to-secondary transition-[height] duration-150"
        :style="{ height: `calc(${Math.min(progress, 1) * 100}% - 4px)` }"
      />

      <ul class="space-y-3">
        <li v-for="group in groups" :key="group.id">
          <a
            :href="`#${group.id}`"
            class="group relative flex items-center gap-2 py-1 text-base transition"
            :class="
              activeGroupId === group.id
                ? 'font-semibold text-base-content'
                : 'text-base-content/55 hover:text-base-content'
            "
          >
            <span
              class="relative z-10 flex size-[11px] shrink-0 items-center justify-center rounded-full border-2 bg-base-100 transition"
              :style="{
                borderColor:
                  activeGroupId === group.id ? group.color : undefined,
                backgroundColor:
                  activeGroupId === group.id ? group.color : undefined,
              }"
              :class="
                activeGroupId === group.id ? '' : 'border-base-content/25'
              "
            />
            <Icon
              :icon="group.icon"
              class="text-base"
              :style="{ color: group.color }"
            />
            <span class="flex-1 truncate">{{ group.label }}</span>
            <span class="font-mono text-xs text-base-content/35">
              {{ group.count }}
            </span>
          </a>

          <ul v-if="group.sections.length" class="mt-1 space-y-0.5">
            <li v-for="section in group.sections" :key="section.id">
              <a
                :href="`#${section.id}`"
                class="relative flex items-center gap-2 py-1.5 pl-6 text-sm transition"
                :class="
                  activeId === section.id
                    ? 'font-medium text-base-content'
                    : 'text-base-content/45 hover:text-base-content/80'
                "
              >
                <span
                  class="absolute left-[2px] size-[7px] rounded-full border transition"
                  :class="
                    activeId === section.id
                      ? 'border-transparent'
                      : 'border-base-content/25 bg-base-100'
                  "
                  :style="{
                    backgroundColor:
                      activeId === section.id ? group.color : undefined,
                  }"
                />
                <span class="flex-1 truncate">{{ section.label }}</span>
                <span class="font-mono text-xs text-base-content/30">
                  {{ section.count }}
                </span>
              </a>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </nav>
</template>
