<template>
  <div
    :class="
      cn(
        'border-beam pointer-events-none absolute inset-0 rounded-[inherit]',
        props.class,
      )
    "
    :style="{
      '--size': `${size}px`,
      '--duration': `${duration}s`,
      '--delay': `${delay}s`,
      '--color-from': colorFrom,
      '--color-to': colorTo,
    }"
  >
    <div class="border-beam__beam" />
  </div>
</template>

<script setup lang="ts">
import { cn } from '@/lib/utils';

interface BorderBeamProps {
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  class?: string;
}

const props = withDefaults(defineProps<BorderBeamProps>(), {
  size: 180,
  duration: 8,
  delay: 0,
  colorFrom: '#38bdf8',
  colorTo: '#a78bfa',
});
</script>

<style scoped>
/*
 * The beam is a single bright segment travelling along the border box, masked
 * so only the 1px border ring is painted. `offset-path` needs a plain CSS
 * declaration (`rect()` with a CSS variable does not survive Tailwind's
 * arbitrary-value parser), hence the scoped styles instead of utility classes.
 */
.border-beam {
  border: 1px solid transparent;
  mask-clip: padding-box, border-box;
  mask-composite: intersect;
  mask-image:
    linear-gradient(transparent, transparent), linear-gradient(#000, #000);
}

.border-beam__beam {
  position: absolute;
  width: var(--size);
  aspect-ratio: 1;
  background: linear-gradient(
    to left,
    var(--color-from),
    var(--color-to),
    transparent
  );
  offset-path: rect(0 auto auto 0 round var(--size));
  animation: border-beam var(--duration) linear infinite;
  animation-delay: var(--delay);
  filter: drop-shadow(0 0 5px var(--color-from));
}

@keyframes border-beam {
  to {
    offset-distance: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .border-beam__beam {
    animation: none;
  }
}
</style>
