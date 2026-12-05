<script setup lang="ts">
import { Motion } from 'motion-v';

// Adapted from Inspira UI's Box Reveal with a server-rendered text slot.
withDefaults(defineProps<{ color?: string; duration?: number }>(), {
  color: '#5046e6',
  duration: 0.5,
});
</script>

<template>
  <div class="relative w-fit max-w-full overflow-hidden">
    <slot />
    <ClientOnly>
      <Motion
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 motion-reduce:hidden"
        :style="{ backgroundColor: color }"
        :initial="{ x: '0%' }"
        :animate="{ x: '101%' }"
        :transition="{ duration, ease: 'easeInOut' }"
      />
    </ClientOnly>
  </div>
</template>
