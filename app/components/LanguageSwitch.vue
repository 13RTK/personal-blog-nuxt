<template>
  <a
    :href="switchLocalePath(targetLocale) || undefined"
    :aria-label="$t('navigation.switchLanguage')"
    :title="$t('navigation.switchLanguage')"
    class="inline-flex shrink-0 rounded-full p-1 transition-colors hover:bg-black/5 sm:p-1.5 dark:hover:bg-white/10"
    @click="onSwitch"
  >
    <span
      class="relative block h-7 w-7 overflow-hidden text-sm font-semibold sm:h-10 sm:w-10 sm:text-base"
    >
      <!-- Current label: slides out upwards, then lands with the bounce. -->
      <span
        :lang="labelLang(targetLocale)"
        class="lang-label flex h-full items-center justify-center"
        :class="{
          'lang-label-out': switching,
          'lang-label-bounce': landing,
          'lang-no-transition': noTransition,
        }"
      >
        {{ label(targetLocale) }}
      </span>
      <!-- Next label: waits below and slides in while the locale changes. -->
      <span
        :lang="labelLang(locale)"
        aria-hidden="true"
        class="lang-label flex h-full items-center justify-center"
        :class="[
          switching ? 'lang-label-in' : 'lang-label-below',
          { 'lang-no-transition': noTransition },
        ]"
      >
        {{ label(locale) }}
      </span>
    </span>
  </a>
</template>

<script setup lang="ts">
const { locale } = useI18n();
const switchLocalePath = useSwitchLocalePath();
// Resolve the router during setup: navigateTo()/useRouter() cannot be called
// from the setTimeout callback below (no active component instance there).
const router = useRouter();

const targetLocale = computed(() => (locale.value === 'en' ? 'zh' : 'en'));
const switching = ref(false);
const landing = ref(false);
// While true, label transforms change without animating (used for the reset).
const noTransition = ref(false);
let switchTimer: number | undefined;
let landingTimer: number | undefined;

// The locale has flipped: the label that just slid in now sits in the center.
// Reset the slot without a transition first, otherwise it slides back down,
// then replay the landing bounce on the new centered label.
watch(locale, () => {
  if (!switching.value) return;

  noTransition.value = true;
  switching.value = false;

  nextTick(() => {
    // Commit the transition-less reset before re-enabling transitions.
    void document.documentElement.offsetHeight;
    noTransition.value = false;
    landing.value = true;
    landingTimer = window.setTimeout(() => {
      landing.value = false;
    }, 400);
  });
});

onBeforeUnmount(() => {
  window.clearTimeout(switchTimer);
  window.clearTimeout(landingTimer);
});

function label(code: string) {
  return code === 'zh' ? '中文' : 'EN';
}

function labelLang(code: string) {
  return code === 'zh' ? 'zh-CN' : 'en';
}

function onSwitch(event: MouseEvent) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  if (switching.value || landing.value) return;

  switching.value = true;
  const path = switchLocalePath(targetLocale.value);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  switchTimer = window.setTimeout(
    () => {
      if (path) router.push(path);
      else switching.value = false;
    },
    reduced ? 0 : 340,
  );
}
</script>

<style scoped>
/* Same slide + landing bounce as the theme toggle icons. */
.lang-label {
  position: absolute;
  inset: 0;
  transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
}

.lang-label-below {
  transform: translateY(100%);
}

.lang-label-out {
  transform: translateY(-100%);
}

.lang-label-in {
  transform: translateY(0);
}

.lang-label-bounce {
  animation: icon-land 380ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Must win over .lang-label's transition. */
.lang-no-transition {
  transition: none;
}

@media (prefers-reduced-motion: reduce) {
  .lang-label {
    transition: none;
  }

  .lang-label-bounce {
    animation: none;
  }
}
</style>
