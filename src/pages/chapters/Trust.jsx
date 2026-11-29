import ActivityShell from '../../components/ActivityShell';
import { GREEN_FLAGS, RED_FLAGS, VERIFY_ACTIONS } from '../../utils/constants';
import { useProbeState, useProbeActions } from '../../context/ProbeContext';
import { useChapterNav } from '../../utils/useChapterNav';
import './Trust.css';

export default function Trust() {
  const state = useProbeState();
  const { patchChapter } = useProbeActions();
  const { goBack, handleSkip, handleContinue } = useChapterNav('trust');
  const data = state.chapters.trust;

  function toggle(field, value) {
    const list = data[field] || [];
    const next = list.includes(value) ? list.filter((x) => x !== value) : [...list, value];
    patchChapter('trust', { [field]: next });
  }

  return (
    <ActivityShell
      stepKey="trust"
      chapterBadge="Chapter 4 • Trust Check"
      icon="🔎"
      title="Detective Board"
      instruction="Pick one real place you seriously considered. Tap the green flags that made you trust it, the red flags that made you doubt it, and what you did to verify it."
      onBack={goBack}
      onSkip={handleSkip}
      onContinue={handleContinue}
    >
      <div className="card trust-place-card">
        <label className="trust-label" htmlFor="trust-place">
          Place name or nickname (optional)
        </label>
        <input
          id="trust-place"
          type="text"
          className="trust-input"
          placeholder="e.g. Sunrise PG, Lane 4 flat..."
          value={data.placeName || ''}
          onChange={(e) => patchChapter('trust', { placeName: e.target.value })}
        />
      </div>

      <div className="trust-columns">
        <div className="card trust-board is-green">
          <h3>🟢 Green Flags (made me trust it)</h3>
          <div className="trust-chips">
            {GREEN_FLAGS.map((flag) => (
              <button
                type="button"
                key={flag}
                onClick={() => toggle('greenFlags', flag)}
                className={`trust-chip ${(data.greenFlags || []).includes(flag) ? 'is-green-active' : ''}`}
              >
                {flag}
              </button>
            ))}
          </div>
        </div>

        <div className="card trust-board is-red">
          <h3>🚩 Red Flags (made me doubt it)</h3>
          <div className="trust-chips">
            {RED_FLAGS.map((flag) => (
              <button
                type="button"
                key={flag}
                onClick={() => toggle('redFlags', flag)}
                className={`trust-chip ${(data.redFlags || []).includes(flag) ? 'is-red-active' : ''}`}
              >
                {flag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card trust-shelf">
        <h3>🕵️ What I did to verify</h3>
        <div className="trust-chips">
          {VERIFY_ACTIONS.map((act) => (
            <button
              type="button"
              key={act}
              onClick={() => toggle('verifiedBy', act)}
              className={`trust-chip ${(data.verifiedBy || []).includes(act) ? 'is-verify-active' : ''}`}
            >
              {act}
            </button>
          ))}
        </div>
        <input
          type="text"
          className="trust-input trust-note-input"
          placeholder="Anything else you noticed or checked? (optional)"
          value={data.customNote || ''}
          onChange={(e) => patchChapter('trust', { customNote: e.target.value })}
        />
      </div>
    </ActivityShell>
  );
}
