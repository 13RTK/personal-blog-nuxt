import { THEME_STORAGE_KEY } from '#shared/constants/theme';

export default defineNuxtPlugin(() => {
  const { mode, applyMode } = useTheme();

  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  const initial = stored === 'light' || stored === 'dark' ? stored : 'system';

  // Sync state with what the inline head script already applied before paint.
  applyMode(initial, false);

  // Follow the OS only while the user has not made an explicit choice.
  window
    .matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', () => {
      if (mode.value !== 'system') return;
      applyMode('system', false);
    });
});
