<template>
  <button
    type="button"
    class="rounded-full p-1 transition-colors hover:bg-black/5 sm:p-1.5 dark:hover:bg-white/10"
    :aria-label="$t('navigation.toggleTheme')"
    :title="$t('navigation.toggleTheme')"
    @click="onToggle"
  >
    <span class="relative block h-7 w-7 overflow-hidden sm:h-10 sm:w-10">
      <!-- system: shown in follow-system mode -->
      <svg
        class="theme-icon theme-icon-system h-7 w-7 sm:h-10 sm:w-10"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <line x1="8" x2="16" y1="21" y2="21" />
        <line x1="12" x2="12" y1="17" y2="21" />
      </svg>

      <!-- sun: shown in light mode -->
      <svg
        class="theme-icon theme-icon-light h-7 w-7 fill-current sm:h-10 sm:w-10"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <path
          d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z"
        />
      </svg>

      <!-- moon: shown in dark mode -->
      <svg
        class="theme-icon theme-icon-dark h-7 w-7 fill-current sm:h-10 sm:w-10"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <path
          d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z"
        />
      </svg>
    </span>
  </button>
</template>

<script setup lang="ts">
const { nextMode, previewMode, applyMode } = useTheme();

/** Time for the icon slide to land before the color reveal starts. */
const ICON_DELAY = 340;
let running = false;

function onToggle(event: MouseEvent) {
  if (running) return;

  const next = nextMode();

  // 1. Icon first (slides out the old one, bounces the new one in).
  previewMode(next);

  const root = document.documentElement;
  const commit = () => applyMode(next);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startViewTransition = (
    document as Document & {
      startViewTransition?: (callback: () => void) => {
        finished: Promise<void>;
      };
    }
  ).startViewTransition;

  if (reduced || typeof startViewTransition !== 'function') {
    window.setTimeout(commit, reduced ? 0 : ICON_DELAY);
    return;
  }

  // 2. Reveal the new theme from the toggle button.
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  root.style.setProperty('--theme-reveal-x', `${x}px`);
  root.style.setProperty('--theme-reveal-y', `${y}px`);
  root.style.setProperty('--theme-reveal-r', `${radius}px`);

  running = true;
  window.setTimeout(() => {
    const transition = startViewTransition.call(document, commit);
    transition.finished.finally(() => {
      running = false;
    });
  }, ICON_DELAY);
}
</script>
