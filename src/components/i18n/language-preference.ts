/** Remembers which language the visitor picked. Storage can be blocked, so every access is guarded. */
export const LANGUAGE_KEY = "toolaura:language";

export function readPreference(key: string) { try { return window.localStorage.getItem(key); } catch { return null; } }
export function savePreference(key: string, value: string) { try { window.localStorage.setItem(key, value); } catch { /* private mode or blocked storage */ } }
