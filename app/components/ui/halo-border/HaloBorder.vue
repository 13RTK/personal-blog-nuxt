<script setup lang="ts">
import { cn } from '@/lib/utils';

interface Props {
  class?: string;
}

// Adapted from Inspira UI's Halo Search: the border is a stack of clipped
// conic gradients that only fade in on hover / focus.
const props = defineProps<Props>();
</script>

<template>
  <div :class="cn('halo-border relative', props.class)">
    <span class="halo-layer halo-aurora" aria-hidden="true" />
    <span class="halo-layer halo-ring" aria-hidden="true" />
    <span class="halo-layer halo-ring" aria-hidden="true" />
    <span class="halo-layer halo-core" aria-hidden="true" />

    <div class="relative z-10">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.halo-border {
  isolation: isolate;
}

.halo-layer {
  position: absolute;
  overflow: hidden;
  pointer-events: none;
  border-radius: 1.25rem;
  opacity: 0;
  transition: opacity 400ms ease;
}

.halo-border:hover .halo-layer,
.halo-border:focus-within .halo-layer {
  opacity: 1;
}

.halo-layer::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: max(220%, 1200px);
  height: max(220%, 1200px);
  transform: translate(-50%, -50%) rotate(70deg);
  transition: transform 2s ease;
}

.halo-aurora {
  inset: -12px;
  filter: blur(16px);
}

.halo-border:hover .halo-aurora,
.halo-border:focus-within .halo-aurora {
  opacity: 0.32;
}

.halo-aurora::before {
  width: max(300%, 1600px);
  height: max(300%, 1600px);
  transform: translate(-50%, -50%) rotate(60deg);
  background-image: conic-gradient(
    transparent,
    #6d28d9 5%,
    transparent 38%,
    transparent 50%,
    #db2777 60%,
    transparent 87%
  );
}

.halo-border:hover .halo-aurora::before {
  transform: translate(-50%, -50%) rotate(-120deg);
}

.halo-ring {
  inset: -4px;
  filter: blur(2px);
}

.halo-ring::before {
  transform: translate(-50%, -50%) rotate(82deg);
  background-image: conic-gradient(
    transparent,
    #4f46e5,
    transparent 10%,
    transparent 50%,
    #db2777,
    transparent 60%
  );
}

.halo-border:hover .halo-ring::before {
  transform: translate(-50%, -50%) rotate(-98deg);
}

.halo-core {
  inset: -2px;
  filter: blur(0.5px);
}

.halo-core::before {
  transform: translate(-50%, -50%) rotate(70deg);
  background-image: conic-gradient(
    transparent,
    #4338ca 5%,
    transparent 14%,
    transparent 50%,
    #be185d 60%,
    transparent 64%
  );
}

.halo-border:hover .halo-core::before {
  transform: translate(-50%, -50%) rotate(-110deg);
}

@media (prefers-reduced-motion: reduce) {
  .halo-layer,
  .halo-layer::before {
    transition: none;
  }
}
</style>
