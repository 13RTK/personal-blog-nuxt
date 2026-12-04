<template>
  <div
    :class="cn('group/spotlight relative overflow-hidden', props.class)"
    @mousemove="handleMouseMove"
    @mouseenter="isVisible = true"
    @mouseleave="isVisible = false"
  >
    <div
      :class="
        cn(
          'pointer-events-none absolute -inset-px z-0 transition-opacity duration-300',
          isVisible ? 'opacity-100' : 'opacity-0',
        )
      "
      :style="spotlightStyle"
    />
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { cn } from '@/lib/utils';

interface CardSpotlightProps {
  color?: string;
  radius?: number;
  class?: string;
}

const props = withDefaults(defineProps<CardSpotlightProps>(), {
  color: 'rgba(56, 189, 248, 0.16)',
  radius: 320,
});

const x = ref(0);
const y = ref(0);
const isVisible = ref(false);

function handleMouseMove(event: MouseEvent) {
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
  x.value = event.clientX - rect.left;
  y.value = event.clientY - rect.top;
}

const spotlightStyle = computed(() => ({
  background: `radial-gradient(${props.radius}px circle at ${x.value}px ${y.value}px, ${props.color}, transparent 72%)`,
}));
</script>
