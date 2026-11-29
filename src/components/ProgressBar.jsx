import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CHAPTERS } from '../utils/constants';
import { useProbeState, useProbeActions } from '../context/ProbeContext';
import './ProgressBar.css';

export default function ProgressBar({ currentKey }) {
  const navigate = useNavigate();
  const state = useProbeState();
  const { setPath } = useProbeActions();

  const statusMap = state.chapterStatus || {};
  const completedCount = CHAPTERS.filter((c) => statusMap[c.key] === 'done').length;
  const pct = Math.round((completedCount / CHAPTERS.length) * 100);

  function goTo(path) {
    setPath(path);
    navigate(path);
  }

  return (
    <div className="probe-progress">
      <div className="probe-progress-top">
        <button type="button" className="probe-map-pill" onClick={() => goTo('/map')}>
          🗺️ Story Map
        </button>
        <span className="probe-progress-summary">
          {completedCount} of {CHAPTERS.length} done
        </span>
        <button type="button" className="probe-finish-pill" onClick={() => goTo('/complete')}>
          Review & Submit →
        </button>
      </div>

      <div className="probe-progress-track">
        <motion.div
          className="probe-progress-fill"
          initial={false}
          animate={{ width: `${Math.max(pct, 6)}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>

      <div className="probe-progress-steps" role="navigation" aria-label="Chapters">
        {CHAPTERS.map((c) => {
          const st = statusMap[c.key] || 'untouched';
          const isActive = c.key === currentKey;
          const badge = st === 'done' ? '✓' : st === 'skipped' ? '↷' : c.icon;
          return (
            <button
              type="button"
              key={c.key}
              onClick={() => goTo(c.path)}
              className={`probe-progress-step is-${st} ${isActive ? 'is-active' : ''}`}
              title={`${c.title} (${st})`}
              aria-current={isActive ? 'step' : undefined}
            >
              <span className="probe-progress-dot">{isActive ? c.icon : badge}</span>
              <span className="probe-progress-label">
                {c.number}. {c.shortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
