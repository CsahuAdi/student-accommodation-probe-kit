import { KEYS, readJSON, writeJSON } from './storage';

/**
 * Submit a completed probe response to MongoDB via /api/responses.
 * Always keeps a local copy in localStorage as an offline/fallback cache.
 */
export async function submitResponseToBackend(completed) {
  const localAll = readJSON(KEYS.RESPONSES, []);
  const deduped = localAll.filter((r) => r.participantId !== completed.participantId);
  deduped.unshift(completed);
  writeJSON(KEYS.RESPONSES, deduped);

  try {
    const res = await fetch('/api/responses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(completed),
    });
    if (!res.ok) {
      return { storedIn: 'local', warning: `Server returned ${res.status}` };
    }
    return { storedIn: 'mongodb' };
  } catch {
    return { storedIn: 'local', warning: 'Backend unreachable; saved locally.' };
  }
}

/**
 * Fetch all probe responses from MongoDB, merging or falling back to localStorage.
 */
export async function fetchAllResponses() {
  const localAll = readJSON(KEYS.RESPONSES, []);
  try {
    const res = await fetch('/api/responses');
    if (!res.ok) {
      return { responses: localAll, source: 'local' };
    }
    const data = await res.json();
    const remote = Array.isArray(data.responses) ? data.responses : [];
    // Merge any unsynced local-only entries so nothing is hidden
    const remoteIds = new Set(remote.map((r) => r.participantId));
    const merged = [...remote, ...localAll.filter((r) => !remoteIds.has(r.participantId))];
    return { responses: merged, source: 'mongodb' };
  } catch {
    return { responses: localAll, source: 'local' };
  }
}

export async function deleteResponseById(participantId) {
  const localAll = readJSON(KEYS.RESPONSES, []);
  writeJSON(
    KEYS.RESPONSES,
    localAll.filter((r) => r.participantId !== participantId)
  );
  try {
    await fetch(`/api/responses/${encodeURIComponent(participantId)}`, { method: 'DELETE' });
  } catch {
    // ignore if offline
  }
}
