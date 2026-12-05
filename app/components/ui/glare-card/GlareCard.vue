<script setup lang="ts">
// Adapted from Inspira UI's Glare Card for flexible card sizes and both themes.
function handlePointerMove(event: PointerEvent) {
  if (event.pointerType === 'touch') return;

  const card = event.currentTarget as HTMLElement;
  const rect = card.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;

  card.style.setProperty('--glare-x', `${x}%`);
  card.style.setProperty('--glare-y', `${y}%`);
  card.style.setProperty('--foil-x', `${50 + (x - 50) / 4}%`);
  card.style.setProperty('--foil-y', `${50 + (y - 50) / 3}%`);
  card.style.setProperty('--tilt-x', `${(y - 50) / 5}deg`);
  card.style.setProperty('--tilt-y', `${(50 - x) / 8}deg`);
}

function handlePointerLeave(event: PointerEvent) {
  const card = event.currentTarget as HTMLElement;
  card.style.removeProperty('--tilt-x');
  card.style.removeProperty('--tilt-y');
}
</script>

<template>
  <div
    class="glare-card relative isolate w-full perspective-[600px]"
    @pointermove="handlePointerMove"
    @pointerleave="handlePointerLeave"
  >
    <div
      class="glare-surface relative size-full overflow-hidden rounded-3xl border border-base-content/10 bg-linear-to-b from-base-100 to-base-200/75 shadow-sm dark:from-base-200 dark:to-base-300/80"
    >
      <div class="glare-light glare-overlay" aria-hidden="true" />
      <div class="glare-foil glare-overlay" aria-hidden="true" />
      <div
        class="relative flex size-full min-w-0 flex-col items-center justify-center gap-3 p-3 text-base-content sm:gap-4 sm:p-5"
      >
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.glare-overlay {
  display: none;
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .glare-surface {
    transform: rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
    transition: transform 280ms ease-out;
  }

  .glare-overlay {
    position: absolute;
    inset: 0;
    display: block;
    pointer-events: none;
    opacity: 0;
    transition: opacity 240ms ease-out;
  }

  .glare-light {
    background: radial-gradient(
      farthest-corner circle at var(--glare-x, 50%) var(--glare-y, 50%),
      rgb(255 255 255 / 80%),
      transparent 80%
    );
    mix-blend-mode: soft-light;
  }

  .glare-foil {
    background:
      repeating-linear-gradient(
          0deg,
          #ff7773 5%,
          #ffed5f 10%,
          #a8ff5f 15%,
          #83fff7 20%,
          #7894ff 25%,
          #d875ff 30%,
          #ff7773 35%
        )
        0% var(--foil-y, 50%) / 200% 700%,
      repeating-linear-gradient(
          128deg,
          #0e152e 0% 3%,
          #90b1b1 4% 5%,
          #0e152e 10% 12%
        )
        var(--foil-x, 50%) var(--foil-y, 50%) / 300%;
    background-blend-mode: hue;
    mix-blend-mode: soft-light;
  }

  .glare-card:hover .glare-surface {
    transition-duration: 100ms;
  }

  .glare-card:hover .glare-light {
    opacity: 0.8;
  }

  .glare-card:hover .glare-foil {
    opacity: 0.6;
  }
}
</style>
