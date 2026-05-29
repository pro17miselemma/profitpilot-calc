/**
 * Safely load JSON from localStorage; falls back and clears corrupt entries.
 */
export function loadStoredJson(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    if (saved == null) return fallback;
    const parsed = JSON.parse(saved);
    return parsed ?? fallback;
  } catch {
    try {
      localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
    return fallback;
  }
}

export function loadStoredString(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

export function loadStoredBoolean(key, fallback) {
  const saved = loadStoredString(key, null);
  if (saved === null) return fallback;
  try {
    return JSON.parse(saved);
  } catch {
    return fallback;
  }
}
