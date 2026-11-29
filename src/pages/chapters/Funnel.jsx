import ActivityShell from '../../components/ActivityShell';
import { FUNNEL_STAGES, DROPOFF_REASONS, colorFor } from '../../utils/constants';
import { useProbeState, useProbeActions } from '../../context/ProbeContext';
import { useChapterNav } from '../../utils/useChapterNav';
import './Funnel.css';

export default function Funnel() {
  const state = useProbeState();
  const { patchChapter } = useProbeActions();
  const { goBack, handleSkip, handleContinue } = useChapterNav('funnel');
  const data = state.chapters.funnel;
  const counts = data.counts || {};
  const dropReasons = data.dropReasons || {};

  function setCount(id, val) {
    const clean = val === '' ? '' : Math.max(0, Math.min(999, Number(val) || 0));
    patchChapter('funnel', { counts: { ...counts, [id]: clean } });
  }

  function stepCount(id, delta, fallback) {
    const current = counts[id] === '' || counts[id] === undefined ? fallback : Number(counts[id]);
    setCount(id, Math.max(0, current + delta));
  }

  function setReason(key, reason) {
    patchChapter('funnel', {
      dropReasons: { ...dropReasons, [key]: dropReasons[key] === reason ? '' : reason },
    });
  }

  const maxVal = Math.max(
    1,
    ...FUNNEL_STAGES.map((s) => Number(counts[s.id] || s.defaultCount))
  );

  return (
    <ActivityShell
      stepKey="funnel"
      chapterBadge="Chapter 3 • The Funnel"
      icon="⏳"
      title="Your Shrinking Funnel"
      instruction="Use − and + to enter roughly how many places reached each stage. Between levels, tap a reason chip to show why places dropped off."
      onBack={goBack}
      onSkip={handleSkip}
      onContinue={handleContinue}
    >
      <div className="funnel-stack">
        {FUNNEL_STAGES.map((stage, idx) => {
          const val = counts[stage.id] === undefined ? '' : counts[stage.id];
          const numeric = val === '' ? stage.defaultCount : Number(val);
          const widthPct = Math.max(46, Math.min(100, Math.round((numeric / maxVal) * 100)));
          const nextStage = FUNNEL_STAGES[idx + 1];
          const pairKey = nextStage ? `${stage.id}->${nextStage.id}` : null;

          return (
            <div key={stage.id} className="funnel-block">
              <div
                className={`card funnel-bar is-${colorFor(idx)}`}
                style={{ width: `${widthPct}%` }}
              >
                <div className="funnel-bar-left">
                  <span className="funnel-icon">{stage.icon}</span>
                  <span className="funnel-label">{stage.label}</span>
                </div>
                <div className="funnel-stepper">
                  <button
                    type="button"
                    aria-label={`Decrease ${stage.label}`}
                    onClick={() => stepCount(stage.id, -1, stage.defaultCount)}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min="0"
                    max="999"
                    placeholder={String(stage.defaultCount)}
                    value={val}
                    onChange={(e) => setCount(stage.id, e.target.value)}
                  />
                  <button
                    type="button"
                    aria-label={`Increase ${stage.label}`}
                    onClick={() => stepCount(stage.id, 1, stage.defaultCount)}
                  >
                    +
                  </button>
                </div>
              </div>

              {pairKey && (
                <div className="funnel-dropoff">
                  <span className="funnel-dropoff-title">Why did places drop off here?</span>
                  <div className="funnel-reasons">
                    {DROPOFF_REASONS.map((r) => (
                      <button
                        type="button"
                        key={r}
                        onClick={() => setReason(pairKey, r)}
                        className={`funnel-reason-chip ${dropReasons[pairKey] === r ? 'is-selected' : ''}`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </ActivityShell>
  );
}
