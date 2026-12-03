export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

/**
 * Shared light/dark theme state.
 *
 * - Default follows the OS preference (no stored choice).
 * - Once the user toggles, the choice is persisted in localStorage.
 * - The `.dark` class drives Tailwind's `dark:` variant, `data-theme` drives daisyUI,
 *   and `color-scheme` keeps native widgets (scrollbars, form controls) in sync.
 */
export function useTheme() {
  const theme = useState<Theme>('theme', () => 'light');

  const isDark = computed(() => theme.value === 'dark');

  function applyTheme(next: Theme, persist = true) {
    theme.value = next;

    if (!import.meta.client) return;

    const root = document.documentElement;
    root.classList.toggle('dark', next === 'dark');
    root.dataset.theme = next;
    root.style.colorScheme = next;

    if (persist) localStorage.setItem(STORAGE_KEY, next);
  }

  function toggleTheme() {
    applyTheme(isDark.value ? 'light' : 'dark');
  }

  function resetToSystem() {
    if (!import.meta.client) return;
    localStorage.removeItem(STORAGE_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light', false);
  }

  return { theme, isDark, applyTheme, toggleTheme, resetToSystem };
}
