import { THEME_STORAGE_KEY } from '#shared/constants/theme';

export type ThemeMode = 'light' | 'dark' | 'system';

const MODES: ThemeMode[] = ['system', 'light', 'dark'];

/**
 * Shared light/dark theme state with three modes.
 *
 * - `system` (default): follows the OS preference, nothing stored.
 * - `light` / `dark`: explicit user choice, persisted in localStorage.
 *
 * DOM signals kept in sync:
 * - `.dark` on <html>  → Tailwind's `dark:` variant
 * - `data-theme`       → daisyUI theme
 * - `data-theme-mode`  → which icon the toggle shows
 * - `color-scheme`     → native widgets (scrollbars, form controls)
 */
export function useTheme() {
  const mode = useState<ThemeMode>('theme-mode', () => 'system');
  const systemDark = useState<boolean>('theme-system-dark', () => false);

  const isDark = computed(() =>
    mode.value === 'system' ? systemDark.value : mode.value === 'dark',
  );

  function applyMode(next: ThemeMode, persist = true) {
    mode.value = next;

    if (!import.meta.client) return;

    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)',
    ).matches;
    systemDark.value = prefersDark;
    const dark = next === 'system' ? prefersDark : next === 'dark';

    const root = document.documentElement;
    root.classList.toggle('dark', dark);
    root.dataset.theme = dark ? 'dark' : 'light';
    root.dataset.themeMode = next;
    root.style.colorScheme = dark ? 'dark' : 'light';

    if (!persist) return;

    if (next === 'system') localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, next);
  }

  /** system → light → dark → system */
  function nextMode(): ThemeMode {
    return MODES[(MODES.indexOf(mode.value) + 1) % MODES.length]!;
  }

  function cycleMode() {
    applyMode(nextMode());
  }

  /** Swaps only the toggle icon (data-theme-mode), leaving colors untouched. */
  function previewMode(next: ThemeMode) {
    mode.value = next;
    if (import.meta.client) document.documentElement.dataset.themeMode = next;
  }

  return { mode, isDark, applyMode, cycleMode, nextMode, previewMode };
}
