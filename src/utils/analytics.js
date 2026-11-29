// Aggregation helpers over completed 9-chapter probe responses.
import {
  WISHLIST_FACTORS,
  FUNNEL_STAGES,
  RECEIPT_EXTRAS,
  ROLLERCOASTER_STAGES,
  SCALE_FACTORS,
} from './constants';

function countBy(items) {
  const map = {};
  items.forEach((it) => {
    if (it) map[it] = (map[it] || 0) + 1;
  });
  return map;
}

function sortedEntries(map) {
  return Object.entries(map).sort((a, b) => b[1] - a[1]);
}

export function passportBreakdown(responses) {
  const types = countBy(responses.map((r) => r.chapters?.passport?.type).filter(Boolean));
  const stickers = countBy(responses.flatMap((r) => r.chapters?.passport?.stickers || []));
  return { types: sortedEntries(types), stickers: sortedEntries(stickers) };
}

export function sparkSourcesBreakdown(responses) {
  const firstTouch = countBy(
    responses.map((r) => r.chapters?.spark?.timeline?.[0]?.label).filter(Boolean)
  );
  const finalHelper = countBy(
    responses
      .map((r) => {
        const uid = r.chapters?.spark?.finalHelperUid;
        if (!uid) return null;
        return (r.chapters?.spark?.timeline || []).find((t) => t.uid === uid)?.label || null;
      })
      .filter(Boolean)
  );
  const allTouch = countBy(
    responses.flatMap((r) => (r.chapters?.spark?.timeline || []).map((t) => t.label))
  );
  return {
    firstTouch: sortedEntries(firstTouch),
    finalHelper: sortedEntries(finalHelper),
    allTouch: sortedEntries(allTouch),
  };
}

export function wishlistAverages(responses) {
  const totals = {};
  let participants = 0;
  responses.forEach((r) => {
    const coins = r.chapters?.wishlist?.coins;
    if (!coins) return;
    const sum = Object.values(coins).reduce((s, v) => s + Number(v || 0), 0);
    if (sum > 0) {
      participants += 1;
      WISHLIST_FACTORS.forEach((f) => {
        totals[f.id] = (totals[f.id] || 0) + Number(coins[f.id] || 0);
      });
    }
  });
  const avg = WISHLIST_FACTORS.map((f) => ({
    id: f.id,
    label: f.label,
    icon: f.icon,
    avg: participants ? Math.round((totals[f.id] || 0) / participants) : 0,
  })).sort((a, b) => b.avg - a.avg);

  const realisedAfter = sortedEntries(
    countBy(responses.flatMap((r) => r.chapters?.wishlist?.realisedAfter || []))
  );
  return { avg, realisedAfter, participants };
}

export function funnelAverages(responses) {
  const sums = {};
  const counts = {};
  responses.forEach((r) => {
    const c = r.chapters?.funnel?.counts;
    if (!c) return;
    FUNNEL_STAGES.forEach((s) => {
      if (c[s.id] !== '' && c[s.id] !== undefined) {
        sums[s.id] = (sums[s.id] || 0) + Number(c[s.id]);
        counts[s.id] = (counts[s.id] || 0) + 1;
      }
    });
  });

  const stages = FUNNEL_STAGES.map((s) => ({
    id: s.id,
    label: s.label,
    avg: counts[s.id] ? +(sums[s.id] / counts[s.id]).toFixed(1) : 0,
  }));

  const reasons = sortedEntries(
    countBy(responses.flatMap((r) => Object.values(r.chapters?.funnel?.dropReasons || {})))
  );

  return { stages, reasons };
}

export function trustAggregates(responses) {
  return {
    greenFlags: sortedEntries(countBy(responses.flatMap((r) => r.chapters?.trust?.greenFlags || []))),
    redFlags: sortedEntries(countBy(responses.flatMap((r) => r.chapters?.trust?.redFlags || []))),
    verifiedBy: sortedEntries(countBy(responses.flatMap((r) => r.chapters?.trust?.verifiedBy || []))),
  };
}

export function moneyAggregates(responses) {
  let count = 0;
  let advSum = 0;
  let actualSum = 0;
  let skippedBrokers = 0;

  responses.forEach((r) => {
    const m = r.chapters?.money;
    if (!m) return;
    const adv = Number(m.advertisedRent || 0);
    const actualRent = Number(m.actualRent || adv);
    const extras = RECEIPT_EXTRAS.reduce((s, ex) => {
      if (ex.id === 'brokerage' && m.skippedBrokers) return s;
      return s + Number(m.extras?.[ex.id] || 0);
    }, 0);
    const total = actualRent + extras;
    if (adv > 0 || total > 0) {
      count += 1;
      advSum += adv;
      actualSum += total;
      if (m.skippedBrokers) skippedBrokers += 1;
    }
  });

  const avgAdvertised = count ? Math.round(advSum / count) : 0;
  const avgActual = count ? Math.round(actualSum / count) : 0;
  return {
    count,
    avgAdvertised,
    avgActual,
    avgGap: avgActual - avgAdvertised,
    skippedBrokers,
  };
}

export function rollercoasterAverages(responses) {
  const stageAvg = ROLLERCOASTER_STAGES.map((st) => {
    const vals = responses
      .map((r) => Number(r.chapters?.rollercoaster?.moods?.[st.id] || 0))
      .filter((v) => v > 0);
    const avg = vals.length ? +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : 0;
    return { id: st.id, label: st.label, avg };
  });

  const hardestNotes = responses
    .filter((r) => r.chapters?.rollercoaster?.hardestNote?.trim())
    .map((r) => ({
      participantId: r.participantId,
      stage: r.chapters.rollercoaster.hardestStage || 'unspecified',
      note: r.chapters.rollercoaster.hardestNote.trim(),
    }));

  return { stageAvg, hardestNotes };
}

export function scalesCounts(responses) {
  const chosen = sortedEntries(
    countBy(responses.flatMap((r) => r.chapters?.scales?.chosenFactors || []))
  );
  const rejected = sortedEntries(
    countBy(responses.flatMap((r) => r.chapters?.scales?.rejectedFactors || []))
  );
  const labelMap = Object.fromEntries(SCALE_FACTORS.map((f) => [f.id, f.label]));
  return {
    chosen: chosen.map(([id, n]) => [labelMap[id] || id, n]),
    rejected: rejected.map(([id, n]) => [labelMap[id] || id, n]),
  };
}

export function wandResponses(responses) {
  return responses
    .map((r) => ({
      participantId: r.participantId,
      wish1: r.chapters?.wand?.wish1 || '',
      wish2: r.chapters?.wand?.wish2 || '',
      wish3: r.chapters?.wand?.wish3 || '',
      changeOneThing: r.chapters?.wand?.changeOneThing || '',
    }))
    .filter((w) => w.wish1 || w.wish2 || w.wish3 || w.changeOneThing);
}
