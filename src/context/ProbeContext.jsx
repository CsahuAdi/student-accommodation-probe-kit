import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { KEYS, readJSON, writeJSON, removeKey } from '../utils/storage';
import { nextParticipantId } from '../utils/id';
import { CHAPTERS } from '../utils/constants';
import { submitResponseToBackend } from '../utils/api';

function initialChapterStatus() {
  return Object.fromEntries(CHAPTERS.map((c) => [c.key, 'untouched']));
}

function emptyResponse() {
  return {
    version: 2,
    participantId: nextParticipantId(),
    startedAt: new Date().toISOString(),
    completedAt: null,
    lastPath: '/',
    chapterStatus: initialChapterStatus(),
    chapters: {
      passport: {
        type: null,
        area: '',
        duration: '',
        stickers: [],
      },
      spark: {
        timeline: [], // [{ uid, id, label, icon, note }]
        finalHelperUid: null,
      },
      wishlist: {
        coins: {}, // { [factorId]: number }
        customLabel: '',
        customCoins: 0,
        realisedAfter: [], // factorIds realised only after moving in
      },
      funnel: {
        counts: { heard: '', shortlisted: '', called: '', visited: '', chosen: '' },
        dropReasons: {}, // { 'heard->shortlisted': string, ... }
      },
      trust: {
        placeName: '',
        greenFlags: [],
        redFlags: [],
        verifiedBy: [],
        customNote: '',
      },
      money: {
        advertisedRent: '',
        actualRent: '',
        skippedBrokers: false,
        extras: {
          deposit: '',
          brokerage: '',
          electricity: '',
          food: '',
          maintenance: '',
          laundry: '',
        },
      },
      rollercoaster: {
        moods: { need: 3, discover: 3, visit: 3, verify: 3, decide: 3, movein: 4 },
        hardestStage: null,
        hardestNote: '',
      },
      scales: {
        chosenLabel: '',
        rejectedLabel: '',
        chosenFactors: [],
        rejectedFactors: [],
        gutNote: '',
      },
      wand: {
        wish1: '',
        wish2: '',
        wish3: '',
        changeOneThing: '',
      },
    },
  };
}

function loadDraft() {
  const saved = readJSON(KEYS.DRAFT, null);
  if (saved && saved.version === 2 && saved.chapters) return saved;
  const fresh = emptyResponse();
  writeJSON(KEYS.DRAFT, fresh);
  return fresh;
}

const ProbeStateContext = createContext(null);
const ProbeDispatchContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'PATCH_CHAPTER': {
      const prevStatus = state.chapterStatus?.[action.chapter] || 'untouched';
      const nextStatus = prevStatus === 'untouched' ? 'in_progress' : prevStatus;
      return {
        ...state,
        chapterStatus: { ...state.chapterStatus, [action.chapter]: nextStatus },
        chapters: {
          ...state.chapters,
          [action.chapter]: {
            ...state.chapters[action.chapter],
            ...action.patch,
          },
        },
      };
    }
    case 'SET_CHAPTER_STATUS':
      return {
        ...state,
        chapterStatus: { ...state.chapterStatus, [action.chapter]: action.status },
      };
    case 'SET_PATH':
      return { ...state, lastPath: action.path };
    case 'SUBMIT':
      return { ...state, completedAt: action.completedAt, storageResult: action.storageResult };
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
      patchChapter(chapter, patch) {
        dispatch({ type: 'PATCH_CHAPTER', chapter, patch });
      },
      setChapterStatus(chapter, status) {
        dispatch({ type: 'SET_CHAPTER_STATUS', chapter, status });
      },
      setPath(path) {
        dispatch({ type: 'SET_PATH', path });
      },
      async submit(finalState) {
        const completedAt = new Date().toISOString();
        const completed = { ...finalState, completedAt };
        const storageResult = await submitResponseToBackend(completed);
        removeKey(KEYS.DRAFT);
        dispatch({ type: 'SUBMIT', completedAt, storageResult });
        return { completed, storageResult };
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
