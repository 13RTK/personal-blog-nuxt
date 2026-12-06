import { useWindowScroll } from '@vueuse/core';

/**
 * UI state for the course page: flip state, sticky offsets and back-to-top.
 * Catalog labels live in `useCourseCatalog`.
 */
export function useCoursePage() {
  const route = useRoute();
  const router = useRouter();

  const coursesHeading = ref<HTMLElement | null>(null);
  const { y: scrollY } = useWindowScroll();
  const showBackToTop = computed(() => scrollY.value > 480);

  function scrollToTop() {
    coursesHeading.value?.focus({ preventScroll: true });

    if (route.hash) {
      return router.replace({ path: route.path, query: route.query, hash: '' });
    }

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  // The timeline rail replaces the category tabs once it is visible on desktop.
  const tocShown = ref(false);

  // Touch screens have no hover, so a small button flips the card instead.
  const flippedCards = ref(new Set<string>());

  function toggleFlip(link: string) {
    const next = new Set(flippedCards.value);
    if (next.has(link)) next.delete(link);
    else next.add(link);
    flippedCards.value = next;
  }

  // The navbar is sticky, so the category tabs have to stick right below it.
  // Its height depends on the breakpoint, so it is measured instead of hardcoded.
  const tabsOffset = ref(64);
  let observer: ResizeObserver | undefined;

  onMounted(() => {
    const navbar = document.querySelector<HTMLElement>('[data-navbar]');
    if (!navbar) return;

    const sync = () => (tabsOffset.value = navbar.offsetHeight);
    sync();

    observer = new ResizeObserver(sync);
    observer.observe(navbar);
  });

  onBeforeUnmount(() => observer?.disconnect());

  return {
    coursesHeading,
    showBackToTop,
    scrollToTop,
    tocShown,
    flippedCards,
    toggleFlip,
    tabsOffset,
  };
}
