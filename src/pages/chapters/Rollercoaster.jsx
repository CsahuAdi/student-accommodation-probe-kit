import ActivityShell from '../../components/ActivityShell';
import { ROLLERCOASTER_STAGES, MOOD_LEVELS } from '../../utils/constants';
import { useProbeState, useProbeActions } from '../../context/ProbeContext';
import { useChapterNav } from '../../utils/useChapterNav';
import './Rollercoaster.css';

export default function Rollercoaster() {
  const state = useProbeState();
  const { patchChapter } = useProbeActions();
  const { goBack, handleSkip, handleContinue } = useChapterNav('rollercoaster');
  const data = state.chapters.rollercoaster;
  const moods = data.moods || {};

  function setMood(stageId, value) {
    const nextMoods = { ...moods, [stageId]: value };
    patchChapter('rollercoaster', { moods: nextMoods });
  }

  // Compute SVG points for the 6 stages
  const width = 600;
  const height = 160;
  const padX = 42;
  const padY = 24;
  const stepX = (width - padX * 2) / (ROLLERCOASTER_STAGES.length - 1);

  const points = ROLLERCOASTER_STAGES.map((st, idx) => {
    const val = Number(moods[st.id] || 3);
    const x = padX + idx * stepX;
    const y = padY + ((5 - val) / 4) * (height - padY * 2);
    return { ...st, val, x, y };
  });

  const polylinePts = points.map((p) => `${p.x},${p.y}`).join(' ');
  const lowestPoint = points.reduce((min, p) => (p.val < min.val ? p : min), points[0]);
  const selectedHardest = data.hardestStage || lowestPoint.id;

  return (
    <ActivityShell
      stepKey="rollercoaster"
      chapterBadge="Chapter 6 • Expectation vs Reality"
      icon="🎢"
      title="Emotion Rollercoaster"
      instruction="Tap an emoji for how each stage felt—your mood curve updates live above. Then pick the toughest stage below and write one line on why."
      onBack={goBack}
      onSkip={handleSkip}
      onContinue={handleContinue}
    >
      <div className="card coaster-chart-card">
        <svg viewBox={`0 0 ${width} ${height}`} className="coaster-svg" aria-label="Emotion curve">
          <line x1={padX} y1={height / 2} x2={width - padX} y2={height / 2} className="coaster-midline" />
          <polyline fill="none" points={polylinePts} className="coaster-line" />
          {points.map((p) => (
            <g key={p.id}>
              <circle
                cx={p.x}
                cy={p.y}
                r={p.id === selectedHardest ? 10 : 7}
                className={`coaster-dot ${p.id === selectedHardest ? 'is-lowest' : ''}`}
              />
              <text x={p.x} y={height - 4} textAnchor="middle" className="coaster-svg-label">
                {p.val}/5
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="coaster-stages">
        {ROLLERCOASTER_STAGES.map((st, idx) => {
          const current = Number(moods[st.id] || 3);
          return (
            <div key={st.id} className="card coaster-stage-row">
              <div className="coaster-stage-title">
                <span className="coaster-stage-num">{idx + 1}</span>
                <strong>{st.label}</strong>
              </div>
              <div className="coaster-mood-btns">
                {MOOD_LEVELS.map((m) => (
                  <button
                    type="button"
                    key={m.value}
                    onClick={() => setMood(st.id, m.value)}
                    className={`coaster-mood-btn ${current === m.value ? 'is-active' : ''}`}
                    title={m.label}
                  >
                    <span>{m.emoji}</span>
                    <small>{m.label}</small>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="card coaster-hardest-card">
        <h3>💬 Hardest moment in one sentence</h3>
        <div className="coaster-hardest-pills">
          {ROLLERCOASTER_STAGES.map((st) => (
            <button
              type="button"
              key={st.id}
              onClick={() => patchChapter('rollercoaster', { hardestStage: st.id })}
              className={`coaster-stage-pill ${selectedHardest === st.id ? 'is-selected' : ''}`}
            >
              {st.label}
            </button>
          ))}
        </div>
        <input
          type="text"
          className="coaster-hardest-input"
          placeholder="What made this moment the hardest?"
          value={data.hardestNote || ''}
          onChange={(e) => patchChapter('rollercoaster', { hardestNote: e.target.value })}
        />
      </div>
    </ActivityShell>
  );
}
