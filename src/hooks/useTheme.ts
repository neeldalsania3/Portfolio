import { useSyncExternalStore } from 'react';

type Theme = 'dark' | 'light';
const preference = 'portfolio:theme';

export function applyInitialTheme() {
  let dark = false;
  try {
    dark = localStorage.getItem(preference) === 'dark';
  } catch { /* Storage can be disabled in private browsing. */ }
  document.documentElement.classList.toggle('dark', dark);
}

function subscribe(update: () => void) {
  window.addEventListener('portfolio-theme', update);
  return () => window.removeEventListener('portfolio-theme', update);
}

export function useTheme() {
  const theme: Theme = useSyncExternalStore(subscribe,
    () => document.documentElement.classList.contains('dark') ? 'dark' : 'light',
    () => 'light');

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', next === 'dark');
    window.dispatchEvent(new Event('portfolio-theme'));
    try {
      localStorage.setItem(preference, next);
    } catch { /* The current page still switches themes. */ }
  }
  return { theme, toggleTheme };
}
