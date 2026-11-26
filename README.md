# Home Away From Home 🏠

A digital cultural probe (not a survey) exploring how students experience finding and living in off-campus accommodation — built for a college UI/UX research project.

## Running it

```bash
npm install
npm run dev
```

Open the printed local URL. The participant flow starts at `/`. The hidden researcher dashboard is at `/#/researcher` (not linked from the UI, by design).

`npm run build` produces a static production build in `dist/` — this can be deployed to any static host (Vercel, Netlify, GitHub Pages, etc.) since routing uses a hash router with no server requirements.

## Structure

- `src/pages/` — the eight screens: Welcome, Journey (Activity 1), Detective (2), Priorities (3), Reality (4), Day (5), Wand (6), Complete, plus Researcher.
- `src/components/` — shared UI primitives (progress bar, activity shell/footer nav, sticky notes, chips, option pickers, confetti, drag-and-drop cards).
- `src/context/ProbeContext.jsx` — the participant response state machine + localStorage persistence ("database").
- `src/utils/constants.js` — all copy/option lists for every activity, in one place.
- `src/utils/analytics.js` — aggregation functions powering the researcher dashboard.
- `src/utils/export.js` — CSV/JSON export.

## Data storage today

Everything is stored client-side in `localStorage`:

- `probe_draft_v1` — the in-progress participant's response, autosaved on every change so a refresh doesn't lose progress.
- `probe_responses_v1` — the array of completed, submitted responses (the "database" the researcher dashboard reads).
- `probe_participant_counter_v1` — a counter used to mint sequential anonymous IDs (`P001`, `P002`, ...).

No name, phone number, address, or student ID is ever collected.

## Connecting a real backend (Supabase / Firebase)

To collect responses from many participants' own devices instead of one shared browser:

1. In `src/context/ProbeContext.jsx`, replace the body of `submit()` (in `useProbeActions`) so it inserts the completed response into a Supabase table (e.g. `responses`, one row per participant, JSON columns for each activity) or a Firestore `responses` collection, keyed by `participantId`, instead of writing to `KEYS.RESPONSES` in localStorage.
2. Replace `loadAllResponses()` (used by the researcher dashboard) with a query against that table/collection.
3. Keep participant ID generation anonymous — e.g. a Postgres sequence or a Firestore counter document — so IDs stay sequential without exposing any identity.
4. Leave the draft autosave (`KEYS.DRAFT`) in localStorage as-is; it's per-device UX during the probe, not research data, so it doesn't need a server round-trip.

The rest of the app — all six activities and their validation — needs no changes; only the persistence boundary in `ProbeContext.jsx` and the researcher dashboard's data source move.
