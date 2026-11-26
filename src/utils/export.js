// Client-side export helpers for the researcher dashboard.
// Everything runs in-browser against the localStorage "database" —
// see src/context/ProbeContext.jsx for where a real backend would slot in.

import { JOURNEY_CARDS } from './constants';

const CARD_LABEL = Object.fromEntries(JOURNEY_CARDS.map((c) => [c.id, c.label]));

function escapeCSVCell(value) {
  if (value == null) return '';
  const str = typeof value === 'string' ? value : JSON.stringify(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

const CSV_COLUMNS = [
  ['participantId', (r) => r.participantId],
  ['startedAt', (r) => r.startedAt],
  ['completedAt', (r) => r.completedAt],
  ['journey_stages', (r) => r.activity1.stages.map((id) => CARD_LABEL[id] || id).join(' -> ')],
  ['journey_helpful', (r) => stageLabel(r.activity1.helpfulStageId)],
  ['journey_frustrating', (r) => stageLabel(r.activity1.frustratingStageId)],
  ['journey_uncertain', (r) => stageLabel(r.activity1.uncertainStageId)],
  ['journey_comment', (r) => r.activity1.comment],
  ['detective_trust', (r) => r.activity2.trust],
  ['detective_missing_info', (r) => r.activity2.missing],
  ['detective_missing_other', (r) => r.activity2.missingOther],
  ['detective_visit_decision', (r) => r.activity2.visitDecision],
  ['detective_reason', (r) => r.activity2.reason],
  ['priorities_selected', (r) => r.activity3.selected],
  ['priorities_non_negotiable', (r) => r.activity3.nonNegotiable],
  ['priorities_reason', (r) => r.activity3.reason],
  ['reality_responses', (r) => r.activity4.responses],
  ['reality_pleasant_surprise', (r) => r.activity4.pleasantSurprise],
  ['reality_disappointment', (r) => r.activity4.disappointment],
  ['reality_photo_attached', (r) => (r.activity4.photo ? 'yes' : 'no')],
  ['day_moments', (r) => r.activity5.moments],
  ['wand_wish1', (r) => r.activity6.wish1],
  ['wand_wish2', (r) => r.activity6.wish2],
  ['wand_wish3', (r) => r.activity6.wish3],
  ['wand_sentence', (r) => r.activity6.sentence],
];

function stageLabel(cardId) {
  if (!cardId) return '';
  return CARD_LABEL[cardId] || cardId;
}

export function responsesToCSV(responses) {
  const header = CSV_COLUMNS.map(([name]) => name).join(',');
  const rows = responses.map((r) =>
    CSV_COLUMNS.map(([, getter]) => escapeCSVCell(getter(r))).join(',')
  );
  return [header, ...rows].join('\n');
}

export function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportJSON(responses) {
  downloadFile(
    `home-away-from-home_responses_${Date.now()}.json`,
    JSON.stringify(responses, null, 2),
    'application/json'
  );
}

export function exportCSV(responses) {
  downloadFile(
    `home-away-from-home_responses_${Date.now()}.csv`,
    responsesToCSV(responses),
    'text/csv'
  );
}
