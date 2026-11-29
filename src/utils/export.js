// Client-side export helpers for the 9-chapter probe responses.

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
  ['chapterStatus', (r) => r.chapterStatus],
  ['ch0_type', (r) => r.chapters?.passport?.type],
  ['ch0_area', (r) => r.chapters?.passport?.area],
  ['ch0_duration', (r) => r.chapters?.passport?.duration],
  ['ch0_stickers', (r) => r.chapters?.passport?.stickers],
  ['ch1_spark_timeline', (r) => r.chapters?.spark?.timeline],
  [
    'ch1_spark_final_helper',
    (r) => {
      const uid = r.chapters?.spark?.finalHelperUid;
      if (!uid) return '';
      return (r.chapters?.spark?.timeline || []).find((t) => t.uid === uid)?.label || '';
    },
  ],
  ['ch2_wishlist_coins', (r) => r.chapters?.wishlist?.coins],
  ['ch2_realised_after', (r) => r.chapters?.wishlist?.realisedAfter],
  ['ch3_funnel_counts', (r) => r.chapters?.funnel?.counts],
  ['ch3_funnel_drop_reasons', (r) => r.chapters?.funnel?.dropReasons],
  ['ch4_trust_place', (r) => r.chapters?.trust?.placeName],
  ['ch4_green_flags', (r) => r.chapters?.trust?.greenFlags],
  ['ch4_red_flags', (r) => r.chapters?.trust?.redFlags],
  ['ch4_verified_by', (r) => r.chapters?.trust?.verifiedBy],
  ['ch5_advertised_rent', (r) => r.chapters?.money?.advertisedRent],
  ['ch5_actual_rent', (r) => r.chapters?.money?.actualRent],
  ['ch5_skipped_brokers', (r) => r.chapters?.money?.skippedBrokers],
  ['ch5_extras', (r) => r.chapters?.money?.extras],
  ['ch6_rollercoaster_moods', (r) => r.chapters?.rollercoaster?.moods],
  ['ch6_hardest_stage', (r) => r.chapters?.rollercoaster?.hardestStage],
  ['ch6_hardest_note', (r) => r.chapters?.rollercoaster?.hardestNote],
  ['ch7_scales_chosen', (r) => r.chapters?.scales?.chosenFactors],
  ['ch7_scales_rejected', (r) => r.chapters?.scales?.rejectedFactors],
  ['ch7_scales_gut_note', (r) => r.chapters?.scales?.gutNote],
  ['ch8_wish1', (r) => r.chapters?.wand?.wish1],
  ['ch8_wish2', (r) => r.chapters?.wand?.wish2],
  ['ch8_wish3', (r) => r.chapters?.wand?.wish3],
  ['ch8_change_one_thing', (r) => r.chapters?.wand?.changeOneThing],
];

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
    `room-hunt-probe_responses_${Date.now()}.json`,
    JSON.stringify(responses, null, 2),
    'application/json'
  );
}

export function exportCSV(responses) {
  downloadFile(
    `room-hunt-probe_responses_${Date.now()}.csv`,
    responsesToCSV(responses),
    'text/csv'
  );
}
