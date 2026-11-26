import { useEffect, useMemo, useState } from 'react';
import { loadAllResponses } from '../context/ProbeContext';
import { exportCSV, exportJSON } from '../utils/export';
import {
  priorityCounts,
  nonNegotiableCounts,
  missingInfoCounts,
  missingInfoCustom,
  trustPatterns,
  realityPatterns,
  negativeTagCounts,
  wandResponses,
} from '../utils/analytics';
import {
  JOURNEY_CARDS,
  PRIORITY_CARDS,
  LISTING,
  DAY_SECTIONS,
  EMOTION_OPTIONS,
  REALITY_OPTIONS,
  TRUST_OPTIONS,
  VISIT_OPTIONS,
} from '../utils/constants';
import './Researcher.css';

const CARD_LABEL = Object.fromEntries(JOURNEY_CARDS.map((c) => [c.id, `${c.icon} ${c.label}`]));
const PRIORITY_LABEL = Object.fromEntries(PRIORITY_CARDS.map((c) => [c.id, `${c.icon} ${c.label}`]));
const CLAIM_LABEL = Object.fromEntries(LISTING.claims.map((c) => [c.id, c.label]));
const EMOTION_LABEL = Object.fromEntries(EMOTION_OPTIONS.map((e) => [e.id, `${e.icon} ${e.label}`]));
const REALITY_LABEL = Object.fromEntries(REALITY_OPTIONS.map((o) => [o.id, `${o.icon} ${o.label}`]));
const TRUST_LABEL = Object.fromEntries(TRUST_OPTIONS.map((o) => [o.id, o.label]));
const VISIT_LABEL = Object.fromEntries(VISIT_OPTIONS.map((o) => [o.id, `${o.icon} ${o.label}`]));

function BarList({ entries, labelFor, emptyText = 'No data yet.' }) {
  if (entries.length === 0) return <p className="rd-empty">{emptyText}</p>;
  const max = entries[0][1];
  return (
    <div className="rd-barlist">
      {entries.map(([key, count]) => (
        <div className="rd-bar-row" key={key}>
          <span className="rd-bar-label">{labelFor(key)}</span>
          <div className="rd-bar-track">
            <div className="rd-bar-fill" style={{ width: `${(count / max) * 100}%` }} />
          </div>
          <span className="rd-bar-count">{count}</span>
        </div>
      ))}
    </div>
  );
}

function StackedBar({ segments, total }) {
  if (total === 0) return <div className="rd-stack-track rd-stack-empty" />;
  return (
    <div className="rd-stack-track">
      {segments.map((s) => (
        <div
          key={s.key}
          className={`rd-stack-seg rd-stack-${s.key}`}
          style={{ width: `${(s.value / total) * 100}%` }}
          title={`${s.label}: ${s.value}`}
        />
      ))}
    </div>
  );
}

function ParticipantDetail({ r }) {
  return (
    <div className="rd-detail">
      <div className="rd-detail-block">
        <h4>🗺️ Journey</h4>
        <p>{r.activity1.stages.length ? r.activity1.stages.map((id) => CARD_LABEL[id] || id).join(' → ') : '—'}</p>
        <p className="rd-detail-muted">
          ❤️ {CARD_LABEL[r.activity1.helpfulStageId] || '—'} · ⚠️ {CARD_LABEL[r.activity1.frustratingStageId] || '—'} · ❓ {CARD_LABEL[r.activity1.uncertainStageId] || '—'}
        </p>
        {r.activity1.comment && <p className="rd-detail-quote">"{r.activity1.comment}"</p>}
      </div>

      <div className="rd-detail-block">
        <h4>🔎 Detective</h4>
        <ul className="rd-detail-list">
          {Object.entries(r.activity2.trust || {}).map(([claim, verdict]) => (
            <li key={claim}>{CLAIM_LABEL[claim] || claim}: <strong>{TRUST_LABEL[verdict] || verdict}</strong></li>
          ))}
        </ul>
        {r.activity2.missing.length > 0 && (
          <p className="rd-detail-muted">Missing info: {r.activity2.missing.filter((m) => m !== '__other__').join(', ')}{r.activity2.missingOther ? `, ${r.activity2.missingOther}` : ''}</p>
        )}
        <p>Would visit: <strong>{VISIT_LABEL[r.activity2.visitDecision] || '—'}</strong></p>
        {r.activity2.reason && <p className="rd-detail-quote">"{r.activity2.reason}"</p>}
      </div>

      <div className="rd-detail-block">
        <h4>💸 Priorities</h4>
        <p>{r.activity3.selected.map((id) => PRIORITY_LABEL[id] || id).join(', ') || '—'}</p>
        <p>Non-negotiable: <strong>{PRIORITY_LABEL[r.activity3.nonNegotiable] || '—'}</strong></p>
        {r.activity3.reason && <p className="rd-detail-quote">"{r.activity3.reason}"</p>}
      </div>

      <div className="rd-detail-block">
        <h4>📸 Expectation vs Reality</h4>
        <ul className="rd-detail-list">
          {Object.entries(r.activity4.responses || {}).map(([cat, entry]) => (
            <li key={cat}>{cat}: <strong>{REALITY_LABEL[entry.rating] || entry.rating}</strong>{entry.comment ? ` — "${entry.comment}"` : ''}</li>
          ))}
        </ul>
        {r.activity4.pleasantSurprise && <p className="rd-detail-quote">Surprise: "{r.activity4.pleasantSurprise}"</p>}
        {r.activity4.disappointment && <p className="rd-detail-quote">Disappointment: "{r.activity4.disappointment}"</p>}
        {r.activity4.photo && <img className="rd-detail-photo" src={r.activity4.photo} alt="Participant upload" />}
      </div>

      <div className="rd-detail-block">
        <h4>🌅 24 Hours</h4>
        {DAY_SECTIONS.map((section) => {
          const items = r.activity5.moments.filter((m) => m.section === section.id);
          if (items.length === 0) return null;
          return (
            <div key={section.id} className="rd-day-block">
              <strong>{section.icon} {section.label}</strong>
              <ul className="rd-detail-list">
                {items.map((m) => (
                  <li key={m.id}>{EMOTION_LABEL[m.emotion] || m.emotion} — {m.text}{m.tags.length ? ` (${m.tags.join(', ')})` : ''}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="rd-detail-block">
        <h4>🪄 Magic Wand</h4>
        {[r.activity6.wish1, r.activity6.wish2, r.activity6.wish3].filter(Boolean).map((w, i) => (
          <p key={i} className="rd-detail-quote">"{w}"</p>
        ))}
        {r.activity6.sentence && (
          <p className="rd-detail-quote">"Finding accommodation would be easier if {r.activity6.sentence}"</p>
        )}
      </div>
    </div>
  );
}

export default function Researcher() {
  const [responses, setResponses] = useState([]);
  const [openId, setOpenId] = useState(null);
  const [showStorageNote, setShowStorageNote] = useState(false);

  function refresh() {
    setResponses(loadAllResponses());
  }

  useEffect(() => {
    refresh();
    const onStorage = (e) => {
      if (e.key === 'probe_responses_v1') refresh();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const stats = useMemo(
    () => ({
      priorities: priorityCounts(responses),
      nonNeg: nonNegotiableCounts(responses),
      missing: missingInfoCounts(responses),
      missingCustom: missingInfoCustom(responses),
      trust: trustPatterns(responses),
      reality: realityPatterns(responses),
      negTags: negativeTagCounts(responses),
      wand: wandResponses(responses),
    }),
    [responses]
  );

  return (
    <div className="researcher-page container">
      <header className="rd-header">
        <div>
          <h1>Researcher Dashboard</h1>
          <p className="rd-sub">Home Away From Home — cultural probe responses</p>
        </div>
        <button className="btn btn-ghost" onClick={refresh}>↻ Refresh</button>
      </header>

      <button className="rd-storage-toggle" onClick={() => setShowStorageNote((v) => !v)}>
        {showStorageNote ? 'Hide' : 'ℹ️ About this data'}
      </button>
      {showStorageNote && (
        <div className="card rd-storage-note">
          <p>
            This prototype stores everything in the browser's <code>localStorage</code> on this
            device — there is no server yet. Each completed probe is appended to the
            <code> probe_responses_v1</code> key.
          </p>
          <p>
            <strong>To collect from many participants remotely</strong>, swap the
            <code> commitResponse()</code>/<code>loadAllResponses()</code> functions in
            <code> src/context/ProbeContext.jsx</code> for a Supabase or Firebase call — e.g. insert
            into a <code>responses</code> table/collection keyed by participant ID, and have this
            dashboard query it instead of localStorage. The rest of the app (all six activities)
            needs no changes.
          </p>
        </div>
      )}

      <section className="card rd-total">
        <span className="rd-total-number">{responses.length}</span>
        <span className="rd-total-label">total completed probes</span>
      </section>

      {responses.length === 0 ? (
        <div className="card rd-empty-state">
          <p>No participant responses yet.</p>
          <p className="rd-detail-muted">Complete the probe yourself from the home screen to see data appear here.</p>
        </div>
      ) : (
        <>
          <div className="rd-export-row">
            <button className="btn" onClick={() => exportJSON(responses)}>⬇ Export as JSON</button>
            <button className="btn" onClick={() => exportCSV(responses)}>⬇ Export as CSV</button>
          </div>

          <div className="rd-grid">
            <section className="card rd-panel">
              <h3>Most common priorities</h3>
              <BarList entries={stats.priorities} labelFor={(k) => PRIORITY_LABEL[k] || k} />
            </section>

            <section className="card rd-panel">
              <h3>Most common non-negotiable</h3>
              <BarList entries={stats.nonNeg} labelFor={(k) => PRIORITY_LABEL[k] || k} />
            </section>

            <section className="card rd-panel">
              <h3>Most requested missing information</h3>
              <BarList entries={stats.missing} labelFor={(k) => k} />
              {stats.missingCustom.length > 0 && (
                <div className="rd-custom-list">
                  <p className="rd-detail-muted">Custom mentions:</p>
                  {stats.missingCustom.map((m, i) => (
                    <p key={i} className="rd-detail-quote">"{m.text}" — {m.participantId}</p>
                  ))}
                </div>
              )}
            </section>

            <section className="card rd-panel">
              <h3>Trust patterns (Activity 2)</h3>
              <div className="rd-stack-legend">
                <span><i className="rd-dot rd-dot-trust" /> Trust</span>
                <span><i className="rd-dot rd-dot-verify" /> Verify</span>
                <span><i className="rd-dot rd-dot-distrust" /> Distrust</span>
              </div>
              {LISTING.claims.map((claim) => {
                const t = stats.trust[claim.id];
                const total = t.trust + t.verify + t.distrust;
                return (
                  <div key={claim.id} className="rd-stack-row">
                    <span className="rd-bar-label">{claim.label}</span>
                    <StackedBar
                      total={total}
                      segments={[
                        { key: 'trust', value: t.trust, label: 'Trust' },
                        { key: 'verify', value: t.verify, label: 'Verify' },
                        { key: 'distrust', value: t.distrust, label: 'Distrust' },
                      ]}
                    />
                  </div>
                );
              })}
            </section>

            <section className="card rd-panel">
              <h3>Expectation vs reality patterns</h3>
              <div className="rd-stack-legend">
                <span><i className="rd-dot rd-dot-better" /> Better</span>
                <span><i className="rd-dot rd-dot-same" /> Same</span>
                <span><i className="rd-dot rd-dot-worse" /> Worse</span>
                <span><i className="rd-dot rd-dot-na" /> N/A</span>
              </div>
              {Object.entries(stats.reality).map(([cat, r]) => {
                const total = r.better + r.same + r.worse + r.na;
                return (
                  <div key={cat} className="rd-stack-row">
                    <span className="rd-bar-label">{cat}</span>
                    <StackedBar
                      total={total}
                      segments={[
                        { key: 'better', value: r.better, label: 'Better' },
                        { key: 'same', value: r.same, label: 'Same' },
                        { key: 'worse', value: r.worse, label: 'Worse' },
                        { key: 'na', value: r.na, label: 'N/A' },
                      ]}
                    />
                  </div>
                );
              })}
            </section>

            <section className="card rd-panel">
              <h3>Common negative daily-life tags</h3>
              <BarList entries={stats.negTags} labelFor={(k) => k} emptyText="No annoying/terrible moments tagged yet." />
            </section>

            <section className="card rd-panel rd-panel-wide">
              <h3>Magic wand responses</h3>
              {stats.wand.length === 0 ? (
                <p className="rd-empty">No data yet.</p>
              ) : (
                <div className="rd-wand-list">
                  {stats.wand.map((w) => (
                    <div key={w.participantId} className="rd-wand-item">
                      <span className="rd-wand-pid">{w.participantId}</span>
                      {[w.wish1, w.wish2, w.wish3].filter(Boolean).map((wish, i) => (
                        <p key={i} className="rd-detail-quote">✨ "{wish}"</p>
                      ))}
                      {w.sentence && <p className="rd-detail-quote">🖊 "...if {w.sentence}"</p>}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          <section className="rd-participants">
            <h2>Individual participant responses</h2>
            <div className="rd-participant-list">
              {responses.map((r) => (
                <div className="card rd-participant" key={r.participantId}>
                  <button className="rd-participant-toggle" onClick={() => setOpenId(openId === r.participantId ? null : r.participantId)}>
                    <span>{r.participantId}</span>
                    <span className="rd-detail-muted">{r.completedAt ? new Date(r.completedAt).toLocaleString() : 'in progress'}</span>
                    <span>{openId === r.participantId ? '▲' : '▼'}</span>
                  </button>
                  {openId === r.participantId && <ParticipantDetail r={r} />}
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
