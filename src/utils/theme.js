const STORAGE_KEY = 'darkMode';

export function getSystemPrefersDark() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/** Read saved theme; null = use system preference */
export function getStoredThemePreference() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return null;
    return JSON.parse(saved);
  } catch {
    return null;
  }
}

export function getInitialDarkMode() {
  const stored = getStoredThemePreference();
  if (stored !== null) return Boolean(stored);
  return getSystemPrefersDark();
}

export function applyTheme(isDark) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', isDark);
  root.style.colorScheme = isDark ? 'dark' : 'light';
}

export function persistTheme(isDark) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(isDark));
  } catch {
    /* ignore quota / private mode */
  }
}

export function getIsDarkMode() {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

export function subscribeToTheme(onStoreChange) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => observer.disconnect();
}
