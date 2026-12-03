export default defineNuxtPlugin(() => {
  const { applyTheme } = useTheme();

  const stored = localStorage.getItem('theme');
  const media = window.matchMedia('(prefers-color-scheme: dark)');

  // Sync state with what the inline head script already applied before paint.
  if (stored === 'light' || stored === 'dark') {
    applyTheme(stored, false);
  } else {
    applyTheme(media.matches ? 'dark' : 'light', false);
  }

  // Follow the OS only while the user has not made an explicit choice.
  media.addEventListener('change', (event) => {
    if (localStorage.getItem('theme')) return;
    applyTheme(event.matches ? 'dark' : 'light', false);
  });
});
