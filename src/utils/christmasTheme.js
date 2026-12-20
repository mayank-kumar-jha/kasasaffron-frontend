export const CHRISTMAS_STORAGE_KEY = 'kasa_christmas_theme';
export const CHRISTMAS_EVENT = 'kasaChristmasThemeChange';

export function getStoredChristmasTheme() {
  try {
    const raw = localStorage.getItem(CHRISTMAS_STORAGE_KEY);
    if (raw === null) return true; // Default ON in production & local until admin turns it off
    return raw === 'true';
  } catch {
    return true;
  }
}

export function setStoredChristmasTheme(enabled) {
  const boolVal = Boolean(enabled);
  try {
    localStorage.setItem(CHRISTMAS_STORAGE_KEY, String(boolVal));
  } catch {
    // ignore storage errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CHRISTMAS_EVENT, { detail: boolVal }));
  }
  return boolVal;
}
