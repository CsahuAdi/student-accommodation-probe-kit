// Pure aggregation functions over the array of completed probe responses.
// Kept separate from the Researcher page so the dashboard component stays
// focused on rendering, and these are easy to unit test independently.

import { LISTING, REALITY_CATEGORIES, NEGATIVE_EMOTIONS } from './constants';

function countBy(items) {
  const map = {};
  items.forEach((it) => {
    map[it] = (map[it] || 0) + 1;
  });
  return map;
}

function sortedEntries(map) {
  return Object.entries(map).sort((a, b) => b[1] - a[1]);
}

export function priorityCounts(responses) {
  return sortedEntries(countBy(responses.flatMap((r) => r.activity3.selected)));
}

export function nonNegotiableCounts(responses) {
  return sortedEntries(countBy(responses.map((r) => r.activity3.nonNegotiable).filter(Boolean)));
}

export function missingInfoCounts(responses) {
  return sortedEntries(
    countBy(responses.flatMap((r) => r.activity2.missing.filter((m) => m !== '__other__')))
  );
}

export function missingInfoCustom(responses) {
  return responses
    .filter((r) => r.activity2.missing.includes('__other__') && r.activity2.missingOther?.trim())
    .map((r) => ({ participantId: r.participantId, text: r.activity2.missingOther.trim() }));
}

export function trustPatterns(responses) {
  const byClaim = {};
  LISTING.claims.forEach((c) => {
    byClaim[c.id] = { trust: 0, verify: 0, distrust: 0 };
  });
  responses.forEach((r) => {
    Object.entries(r.activity2.trust || {}).forEach(([claimId, verdict]) => {
      if (byClaim[claimId] && byClaim[claimId][verdict] !== undefined) byClaim[claimId][verdict] += 1;
    });
  });
  return byClaim;
}

export function realityPatterns(responses) {
  const byCategory = {};
  REALITY_CATEGORIES.forEach((c) => {
    byCategory[c] = { better: 0, same: 0, worse: 0, na: 0 };
  });
  responses.forEach((r) => {
    Object.entries(r.activity4.responses || {}).forEach(([cat, entry]) => {
      if (byCategory[cat] && entry?.rating && byCategory[cat][entry.rating] !== undefined) {
        byCategory[cat][entry.rating] += 1;
      }
    });
  });
  return byCategory;
}

export function negativeTagCounts(responses) {
  const tags = responses.flatMap((r) =>
    (r.activity5.moments || [])
      .filter((m) => NEGATIVE_EMOTIONS.includes(m.emotion))
      .flatMap((m) => m.tags || [])
  );
  return sortedEntries(countBy(tags));
}

export function wandResponses(responses) {
  return responses
    .map((r) => ({
      participantId: r.participantId,
      wish1: r.activity6.wish1,
      wish2: r.activity6.wish2,
      wish3: r.activity6.wish3,
      sentence: r.activity6.sentence,
    }))
    .filter((w) => w.wish1 || w.wish2 || w.wish3 || w.sentence);
}
