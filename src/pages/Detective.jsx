import { useNavigate } from 'react-router-dom';
import ActivityShell from '../components/ActivityShell';
import StickyNote from '../components/StickyNote';
import Chip from '../components/Chip';
import OptionRow from '../components/OptionRow';
import { useProbeState, useProbeActions } from '../context/ProbeContext';
import { LISTING, TRUST_OPTIONS, MISSING_INFO_OPTIONS, VISIT_OPTIONS, colorFor } from '../utils/constants';
import './Detective.css';

function PlaceholderPhoto({ icon, color }) {
  return (
    <div className={`listing-photo listing-photo-${color}`}>
      <span>{icon}</span>
    </div>
  );
}

export default function Detective() {
  const navigate = useNavigate();
  const state = useProbeState();
  const { patchActivity, setPath } = useProbeActions();
  const { trust, missing, missingOther, visitDecision, reason } = state.activity2;

  function setTrust(claimId, value) {
    const next = { ...trust };
    if (next[claimId] === value) delete next[claimId];
    else next[claimId] = value;
    patchActivity('activity2', { trust: next });
  }

  function toggleMissing(label) {
    const has = missing.includes(label);
    patchActivity('activity2', { missing: has ? missing.filter((m) => m !== label) : [...missing, label] });
  }

  const canContinue = LISTING.claims.every((c) => trust[c.id]) && !!visitDecision;

  function goBack() {
    setPath('/journey');
    navigate('/journey');
  }
  function goNext() {
    setPath('/priorities');
    navigate('/priorities');
  }

  return (
    <ActivityShell
      stepKey="detective"
      icon="🔎"
      title="Would you trust this listing?"
      instruction="Imagine you found this while searching. Before visiting, inspect the listing."
      onBack={goBack}
      onContinue={goNext}
      canContinue={canContinue}
      hint="Mark every claim as trust / verify / distrust, then say whether you'd visit."
    >
      <StickyNote color="blue" rotateIndex={1} tape className="listing-note">
        <h3 className="listing-title">{LISTING.title}</h3>
        <div className="listing-photos">
          <PlaceholderPhoto icon="🛏️" color="pink" />
          <PlaceholderPhoto icon="🪟" color="green" />
          <PlaceholderPhoto icon="🚿" color="yellow" />
        </div>
        <ul className="listing-claims">
          {LISTING.claims.map((claim) => (
            <li key={claim.id} className="listing-claim">
              <div className="listing-claim-text">
                <span>{claim.icon}</span>
                <span>{claim.label}</span>
              </div>
              <OptionRow
                options={TRUST_OPTIONS}
                value={trust[claim.id]}
                onChange={(v) => setTrust(claim.id, v)}
                size="sm"
              />
            </li>
          ))}
        </ul>
        <div className="listing-contact pill" style={{ background: 'var(--yellow)' }}>📞 Contact owner</div>
      </StickyNote>

      <section className="detective-section">
        <h2 className="detective-heading">What information is missing?</h2>
        <div className="detective-chips">
          {MISSING_INFO_OPTIONS.map((label, i) => (
            <Chip key={label} label={label} selected={missing.includes(label)} onClick={() => toggleMissing(label)} color={colorFor(i)} />
          ))}
          <Chip
            label="Something else…"
            selected={missing.includes('__other__')}
            onClick={() => {
              const has = missing.includes('__other__');
              patchActivity('activity2', {
                missing: has ? missing.filter((m) => m !== '__other__') : [...missing, '__other__'],
                missingOther: has ? '' : missingOther,
              });
            }}
            color="orange"
          />
        </div>
        {missing.includes('__other__') && (
          <input
            className="detective-input"
            placeholder="What else would you want to know?"
            value={missingOther}
            onChange={(e) => patchActivity('activity2', { missingOther: e.target.value })}
          />
        )}
      </section>

      <section className="detective-section">
        <h2 className="detective-heading">Would you visit this place?</h2>
        <OptionRow options={VISIT_OPTIONS} value={visitDecision} onChange={(v) => patchActivity('activity2', { visitDecision: v })} />
        <label className="journey-optional-label" style={{ marginTop: 10, display: 'block' }}>
          What made you decide? <span className="optional-tag">optional</span>
        </label>
        <textarea
          className="detective-textarea"
          rows={2}
          placeholder="..."
          value={reason}
          onChange={(e) => patchActivity('activity2', { reason: e.target.value })}
        />
      </section>
    </ActivityShell>
  );
}
