<template>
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
                <component
                  :is="track.icon"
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
              <MdiChevronRight
                v-if="topicsOf(track.id).length > 0"
                class="text-lg text-base-content/40"
              />
              <MdiArrowRight v-else class="text-lg text-base-content/40" />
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
                <MdiChevronLeft class="text-lg" />
                {{ $t('courses.allTracks') }}
              </button>
              <span
                class="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold"
              >
                <component
                  :is="activeTrack.icon"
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
              <MdiArrowRight class="text-lg text-base-content/40" />
            </button>
          </div>
        </div>
      </AnimatedModalContent>
    </AnimatedModalBody>
  </AnimatedModal>
</template>

<script setup lang="ts">
import MdiArrowRight from '~icons/mdi/arrow-right';
import MdiChevronLeft from '~icons/mdi/chevron-left';
import MdiChevronRight from '~icons/mdi/chevron-right';
import AnimatedModal from '@/components/ui/animated-modal/AnimatedModal.vue';
import AnimatedModalBody from '@/components/ui/animated-modal/AnimatedModalBody.vue';
import AnimatedModalContent from '@/components/ui/animated-modal/AnimatedModalContent.vue';
import RainbowButton from '@/components/ui/rainbow-button/RainbowButton.vue';

const { startTracks, topicsOf } = useCourseCatalog();

const startOpen = ref(false);
// Picking a track swaps the option list for that track's topics, so the modal
// never shows two levels at once.
const selectedTrack = ref<string | null>(null);

const activeTrack = computed(
  () => startTracks.find((track) => track.id === selectedTrack.value) ?? null,
);

function startLearning(id: string) {
  startOpen.value = false;
  nextTick(() => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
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
</script>
