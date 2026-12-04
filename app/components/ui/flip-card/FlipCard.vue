<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '@/lib/utils';

interface Props {
  rotate?: 'x' | 'y';
  class?: string;
  /** Allows a tap-friendly control to flip the card on touch screens. */
  flipped?: boolean;
}

// Adapted from Inspira UI's Flip Card: the card flips on hover, and the back
// face is rotated up front so both faces stay hidden when turned away.
const props = withDefaults(defineProps<Props>(), {
  rotate: 'y',
});

const rotationClass = {
  x: [
    'group-hover:transform-[rotateX(180deg)] group-focus-within:transform-[rotateX(180deg)]',
    'transform-[rotateX(180deg)]',
  ],
  y: [
    'group-hover:transform-[rotateY(180deg)] group-focus-within:transform-[rotateY(180deg)]',
    'transform-[rotateY(180deg)]',
  ],
};

const rotation = computed(() => rotationClass[props.rotate]);
</script>

<template>
  <div :class="cn('group perspective-[1000px]', props.class)">
    <div
      :class="
        cn(
          'relative size-full transition-all duration-500 transform-3d',
          rotation[0],
          props.flipped && rotation[1],
        )
      "
    >
      <!-- Front -->
      <div
        :class="
          cn(
            'absolute size-full overflow-hidden rounded-3xl border border-base-300 backface-hidden',
            props.flipped
              ? 'pointer-events-none'
              : 'group-focus-within:pointer-events-none group-hover:pointer-events-none',
          )
        "
      >
        <slot />
      </div>

      <!-- Back -->
      <div
        :class="
          cn(
            'absolute size-full overflow-hidden rounded-3xl border border-base-300 bg-base-100 backface-hidden',
            rotation[1],
            props.flipped
              ? ''
              : 'pointer-events-none group-focus-within:pointer-events-auto group-hover:pointer-events-auto',
          )
        "
      >
        <slot name="back" />
      </div>
    </div>
  </div>
</template>
