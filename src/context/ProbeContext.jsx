import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { KEYS, readJSON, writeJSON, removeKey } from '../utils/storage';
import { nextParticipantId } from '../utils/id';

// ---------------------------------------------------------------------------
// This is the local-storage "database" for the probe. It is intentionally
// framed as a small persistence boundary (loadDraft / saveDraft / commitResponse)
// so swapping it for a real backend later is a matter of replacing the bodies
// of those three functions.
//
// TO CONNECT SUPABASE / FIREBASE FOR MULTI-PARTICIPANT REMOTE COLLECTION:
//   1. Replace `commitResponse()` below with an insert into a `responses`
//      table (Supabase) or a `responses` collection (Firestore), keyed by
//      participantId.
//   2. Replace `loadAllResponses()` in researcher data hooks with a fetch
//      query against that table/collection instead of KEYS.RESPONSES.
//   3. Keep the draft autosave (KEYS.DRAFT) in localStorage regardless —
//      it's per-device UX, not research data, so it doesn't need a server.
//   4. Participant IDs can be generated the same way (sequential counter
//      stored server-side, e.g. a Postgres sequence) to keep them anonymous.
// ---------------------------------------------------------------------------

function emptyResponse() {
  return {
    participantId: nextParticipantId(),
    startedAt: new Date().toISOString(),
    completedAt: null,
    lastPath: '/',
    activity1: {
      stages: [],
      helpfulStageId: null,
      frustratingStageId: null,
      uncertainStageId: null,
      comment: '',
    },
    activity2: {
      trust: {},
      missing: [],
      missingOther: '',
      visitDecision: null,
      reason: '',
    },
    activity3: {
      selected: [],
      nonNegotiable: null,
      reason: '',
    },
    activity4: {
      responses: {},
      pleasantSurprise: '',
      disappointment: '',
      photo: null,
    },
    activity5: {
      moments: [],
    },
    activity6: {
      wish1: '',
      wish2: '',
      wish3: '',
      sentence: '',
    },
  };
}

function loadDraft() {
  const saved = readJSON(KEYS.DRAFT, null);
  if (saved) return saved;
  const fresh = emptyResponse();
  writeJSON(KEYS.DRAFT, fresh);
  return fresh;
}

const ProbeStateContext = createContext(null);
const ProbeDispatchContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'PATCH_ACTIVITY':
      return { ...state, [action.activity]: { ...state[action.activity], ...action.patch } };
    case 'SET_PATH':
      return { ...state, lastPath: action.path };
    case 'SUBMIT':
      return { ...state, completedAt: action.completedAt };
    case 'RESTART':
      return action.fresh;
    default:
      return state;
  }
}

export function ProbeProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadDraft);

  useEffect(() => {
    if (!state.completedAt) writeJSON(KEYS.DRAFT, state);
  }, [state]);

  return (
    <ProbeStateContext.Provider value={state}>
      <ProbeDispatchContext.Provider value={dispatch}>{children}</ProbeDispatchContext.Provider>
    </ProbeStateContext.Provider>
  );
}

export function useProbeState() {
  const ctx = useContext(ProbeStateContext);
  if (!ctx) throw new Error('useProbeState must be used within ProbeProvider');
  return ctx;
}

export function useProbeActions() {
  const dispatch = useContext(ProbeDispatchContext);
  if (!dispatch) throw new Error('useProbeActions must be used within ProbeProvider');
  return useMemo(
    () => ({
      patchActivity(activity, patch) {
        dispatch({ type: 'PATCH_ACTIVITY', activity, patch });
      },
      setPath(path) {
        dispatch({ type: 'SET_PATH', path });
      },
      submit(finalState) {
        const completedAt = new Date().toISOString();
        const completed = { ...finalState, completedAt };
        const all = readJSON(KEYS.RESPONSES, []);
        all.push(completed);
        writeJSON(KEYS.RESPONSES, all);
        removeKey(KEYS.DRAFT);
        dispatch({ type: 'SUBMIT', completedAt });
        return completed;
      },
      restart() {
        const fresh = emptyResponse();
        writeJSON(KEYS.DRAFT, fresh);
        dispatch({ type: 'RESTART', fresh });
      },
    }),
    [dispatch]
  );
}

export function loadAllResponses() {
  return readJSON(KEYS.RESPONSES, []);
}
