import { KEYS, readJSON, writeJSON } from './storage';

// Generates anonymous, sequential participant IDs (P001, P002, ...).
// The counter persists in localStorage so IDs stay unique across sessions
// on this device. No name, email, or device fingerprint is ever collected.
export function nextParticipantId() {
  const current = readJSON(KEYS.COUNTER, 0);
  const next = current + 1;
  writeJSON(KEYS.COUNTER, next);
  return `P${String(next).padStart(3, '0')}`;
}
