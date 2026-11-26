// Thin localStorage wrapper. Every call is guarded so a private-browsing
// context or a disabled storage API degrades to "no persistence" instead
// of crashing the probe.

export const KEYS = {
  DRAFT: 'probe_draft_v1',
  RESPONSES: 'probe_responses_v1',
  COUNTER: 'probe_participant_counter_v1',
};

export function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeKey(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}
