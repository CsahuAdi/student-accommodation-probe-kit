import ActivityShell from '../../components/ActivityShell';
import { SCALE_FACTORS } from '../../utils/constants';
import { useProbeState, useProbeActions } from '../../context/ProbeContext';
import { useChapterNav } from '../../utils/useChapterNav';
import './Scales.css';

export default function Scales() {
  const state = useProbeState();
  const { patchChapter } = useProbeActions();
  const { goBack, handleSkip, handleContinue } = useChapterNav('scales');
  const data = state.chapters.scales;
  const chosen = data.chosenFactors || [];
  const rejected = data.rejectedFactors || [];

  function cycleFactor(id) {
    if (chosen.includes(id)) {
      patchChapter('scales', {
        chosenFactors: chosen.filter((x) => x !== id),
        rejectedFactors: [...rejected, id],
      });
    } else if (rejected.includes(id)) {
      patchChapter('scales', {
        rejectedFactors: rejected.filter((x) => x !== id),
      });
    } else {
      patchChapter('scales', {
        chosenFactors: [...chosen, id],
      });
    }
  }

  const diff = chosen.length - rejected.length;
  const tiltDeg = Math.max(-10, Math.min(10, -diff * 2.5));

  return (
    <ActivityShell
      stepKey="scales"
      chapterBadge="Chapter 7 • The Decision"
      icon="⚖️"
      title="The Trade-off Scales"
      instruction="Compare your chosen place with your best rejected option. Tap each factor below to place it on the Chosen side, the Rejected side, or clear it."
      onBack={goBack}
      onSkip={handleSkip}
      onContinue={handleContinue}
    >
      <div className="card scales-names">
        <input
          type="text"
          placeholder="Chosen place (optional, e.g. Current PG)"
          value={data.chosenLabel || ''}
          onChange={(e) => patchChapter('scales', { chosenLabel: e.target.value })}
        />
        <input
          type="text"
          placeholder="Best rejected place (optional, e.g. Lane 2 Flat)"
          value={data.rejectedLabel || ''}
          onChange={(e) => patchChapter('scales', { rejectedLabel: e.target.value })}
        />
      </div>

      <div className="card scales-visual">
        <div className="scales-beam" style={{ transform: `rotate(${tiltDeg}deg)` }}>
          <div className="scales-pan is-chosen">
            <span className="pan-title">✅ {data.chosenLabel || 'Chosen Place'}</span>
            <span className="pan-count">{chosen.length} factors</span>
          </div>
          <div className="scales-pan is-rejected">
            <span className="pan-title">❌ {data.rejectedLabel || 'Best Rejected'}</span>
            <span className="pan-count">{rejected.length} factors</span>
          </div>
        </div>
        <div className="scales-fulcrum">▲</div>
      </div>

      <div className="card scales-factors-card">
        <p className="scales-hint">Tap once → Chosen Place • Tap twice → Rejected Place • Tap again → Clear</p>
        <div className="scales-factors">
          {SCALE_FACTORS.map((f) => {
            const side = chosen.includes(f.id)
              ? 'chosen'
              : rejected.includes(f.id)
                ? 'rejected'
                : 'none';
            return (
              <button
                type="button"
                key={f.id}
                onClick={() => cycleFactor(f.id)}
                className={`scales-factor-chip is-${side}`}
              >
                <span>{f.icon}</span>
                <span>{f.label}</span>
                {side === 'chosen' && <small>✓ Chosen</small>}
                {side === 'rejected' && <small>✕ Rejected</small>}
              </button>
            );
          })}
        </div>

        <input
          type="text"
          className="scales-gut-input"
          placeholder="What finally tipped the balance for you? (optional)"
          value={data.gutNote || ''}
          onChange={(e) => patchChapter('scales', { gutNote: e.target.value })}
        />
      </div>
    </ActivityShell>
  );
}
