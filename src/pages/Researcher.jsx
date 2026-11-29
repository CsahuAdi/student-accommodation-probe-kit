import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllResponses, deleteResponseById } from '../utils/api';
import { exportJSON, exportCSV } from '../utils/export';
import {
  passportBreakdown,
  sparkSourcesBreakdown,
  wishlistAverages,
  funnelAverages,
  trustAggregates,
  moneyAggregates,
  rollercoasterAverages,
  scalesCounts,
  wandResponses,
} from '../utils/analytics';
import './Researcher.css';

function BarList({ items, suffix = '' }) {
  if (!items.length) return <p className="res-empty">No data yet.</p>;
  const max = Math.max(1, ...items.map(([, v]) => v));
  return (
    <div className="res-bars">
      {items.map(([label, val]) => (
        <div key={label} className="res-bar-row">
          <div className="res-bar-head">
            <span>{label}</span>
            <strong>{val}{suffix}</strong>
          </div>
          <div className="res-bar-track">
            <div className="res-bar-fill" style={{ width: `${Math.round((val / max) * 100)}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Researcher() {
  const [responses, setResponses] = useState([]);
  const [source, setSource] = useState('loading');
  const [tab, setTab] = useState('overview');

  async function refresh() {
    setSource('loading');
    const res = await fetchAllResponses();
    // Only show v2 (or any) responses cleanly
    setResponses(res.responses || []);
    setSource(res.source);
  }

  useEffect(() => {
    let active = true;
    fetchAllResponses().then((res) => {
      if (!active) return;
      setResponses(res.responses || []);
      setSource(res.source);
    });
    return () => {
      active = false;
    };
  }, []);

  async function handleDelete(id) {
    await deleteResponseById(id);
    refresh();
  }

  const v2 = responses.filter((r) => r.chapters);
  const passport = passportBreakdown(v2);
  const spark = sparkSourcesBreakdown(v2);
  const wishlist = wishlistAverages(v2);
  const funnel = funnelAverages(v2);
  const trust = trustAggregates(v2);
  const money = moneyAggregates(v2);
  const coaster = rollercoasterAverages(v2);
  const scales = scalesCounts(v2);
  const wands = wandResponses(v2);

  return (
    <div className="res-page container">
      <header className="res-header">
        <div>
          <Link to="/" className="res-back-link">← Back to Probe</Link>
          <h1>Researcher Analytics</h1>
          <span className={`res-source-pill is-${source}`}>
            {source === 'mongodb'
              ? '🟢 MongoDB Connected'
              : source === 'loading'
                ? '⏳ Loading...'
                : '🟡 Local Browser Cache (set MONGODB_URI for remote DB)'}
          </span>
        </div>

        <div className="res-actions">
          <button type="button" className="btn" onClick={refresh}>↻ Refresh</button>
          <button type="button" className="btn" onClick={() => exportCSV(responses)} disabled={!responses.length}>
            ⬇ CSV
          </button>
          <button type="button" className="btn btn-primary" onClick={() => exportJSON(responses)} disabled={!responses.length}>
            ⬇ JSON
          </button>
        </div>
      </header>

      <div className="res-kpis">
        <div className="card res-kpi">
          <span>Total Responses</span>
          <strong>{v2.length}</strong>
        </div>
        <div className="card res-kpi">
          <span>Avg Advertised Rent</span>
          <strong>₹{money.avgAdvertised.toLocaleString('en-IN')}</strong>
        </div>
        <div className="card res-kpi">
          <span>Avg Month-1 Actual</span>
          <strong>₹{money.avgActual.toLocaleString('en-IN')}</strong>
        </div>
        <div className="card res-kpi is-highlight">
          <span>Avg Hidden Cost Gap</span>
          <strong>+₹{money.avgGap.toLocaleString('en-IN')}</strong>
        </div>
      </div>

      <div className="res-tabs">
        <button type="button" className={tab === 'overview' ? 'is-active' : ''} onClick={() => setTab('overview')}>
          📊 Chapter Insights
        </button>
        <button type="button" className={tab === 'quotes' ? 'is-active' : ''} onClick={() => setTab('quotes')}>
          💬 Wishes & Quotes
        </button>
        <button type="button" className={tab === 'participants' ? 'is-active' : ''} onClick={() => setTab('participants')}>
          👥 Participants ({v2.length})
        </button>
      </div>

      {tab === 'overview' && (
        <div className="res-grid">
          <section className="card res-card">
            <h2>Ch 0: Stay Types</h2>
            <BarList items={passport.types} />
            <h3>Top Room Stickers</h3>
            <BarList items={passport.stickers} />
          </section>

          <section className="card res-card">
            <h2>Ch 1: Discovery & Final Helper</h2>
            <h3>First Discovery Channel</h3>
            <BarList items={spark.firstTouch} />
            <h3>⭐ What Helped Finally</h3>
            <BarList items={spark.finalHelper} />
            <h3>All Touchpoints Used</h3>
            <BarList items={spark.allTouch} />
          </section>

          <section className="card res-card">
            <h2>Ch 2: Avg Coin Allocation (out of 100)</h2>
            <BarList items={wishlist.avg.map((x) => [`${x.icon} ${x.label}`, x.avg])} suffix=" 🪙" />
            <h3>Realised Only After Move-in</h3>
            <BarList items={wishlist.realisedAfter} />
          </section>

          <section className="card res-card">
            <h2>Ch 3: Avg Shrinking Funnel</h2>
            <BarList items={funnel.stages.map((s) => [s.label, s.avg])} />
            <h3>Top Drop-off Reasons</h3>
            <BarList items={funnel.reasons} />
          </section>

          <section className="card res-card">
            <h2>Ch 4: Trust Check</h2>
            <h3>Green Flags</h3>
            <BarList items={trust.greenFlags} />
            <h3>Red Flags</h3>
            <BarList items={trust.redFlags} />
            <h3>Verification Actions</h3>
            <BarList items={trust.verifiedBy} />
          </section>

          <section className="card res-card">
            <h2>Ch 6 & 7: Mood Curve & Scales</h2>
            <h3>Avg Mood per Stage (1–5)</h3>
            <BarList items={coaster.stageAvg.map((s) => [s.label, s.avg])} suffix="/5" />
            <h3>Chosen Place Tipping Factors</h3>
            <BarList items={scales.chosen} />
          </section>
        </div>
      )}

      {tab === 'quotes' && (
        <div className="res-quotes-list">
          {coaster.hardestNotes.length > 0 && (
            <section className="card res-card">
              <h2>Ch 6: Hardest Moments</h2>
              {coaster.hardestNotes.map((h) => (
                <div key={h.participantId} className="res-quote">
                  <strong>{h.participantId} ({h.stage}):</strong> “{h.note}”
                </div>
              ))}
            </section>
          )}

          <section className="card res-card">
            <h2>Ch 8: Magic Wand & "Change One Thing"</h2>
            {wands.length === 0 ? (
              <p className="res-empty">No wishes submitted yet.</p>
            ) : (
              wands.map((w) => (
                <div key={w.participantId} className="res-quote">
                  <strong>{w.participantId}</strong>
                  {w.changeOneThing && <p className="res-one-thing">🌟 Change one thing: “{w.changeOneThing}”</p>}
                  <ul>
                    {[w.wish1, w.wish2, w.wish3].filter(Boolean).map((wish, i) => (
                      <li key={i}>✨ {wish}</li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </section>
        </div>
      )}

      {tab === 'participants' && (
        <div className="res-participants">
          {v2.length === 0 ? (
            <div className="card res-card">No participant responses recorded yet.</div>
          ) : (
            v2.map((r) => (
              <div key={r.participantId} className="card res-participant-row">
                <div>
                  <strong>{r.participantId}</strong>
                  <p className="res-part-meta">
                    {r.chapters?.passport?.type || '—'} • {r.chapters?.passport?.area || 'Area n/a'} •{' '}
                    {r.completedAt ? new Date(r.completedAt).toLocaleString() : 'Draft'}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => handleDelete(r.participantId)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
