import { motion } from 'framer-motion';
import './ProgressBar.css';

const ACTIVITIES = [
  { key: 'journey', label: 'Journey', icon: '🗺️' },
  { key: 'detective', label: 'Detective', icon: '🔎' },
  { key: 'priorities', label: 'Priorities', icon: '💸' },
  { key: 'reality', label: 'Reality', icon: '📸' },
  { key: 'day', label: '24 Hours', icon: '🌅' },
  { key: 'wand', label: 'Magic Wand', icon: '🪄' },
];

export default function ProgressBar({ currentKey }) {
  const currentIndex = ACTIVITIES.findIndex((a) => a.key === currentKey);
  const pct = currentIndex < 0 ? 0 : ((currentIndex + 1) / ACTIVITIES.length) * 100;

  return (
    <div className="probe-progress">
      <div className="probe-progress-track">
        <motion.div
          className="probe-progress-fill"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>
      <div className="probe-progress-steps">
        {ACTIVITIES.map((a, i) => {
          const state = i < currentIndex ? 'done' : i === currentIndex ? 'active' : 'upcoming';
          return (
            <div className={`probe-progress-step is-${state}`} key={a.key} title={a.label}>
              <span className="probe-progress-dot">{state === 'done' ? '✓' : a.icon}</span>
              <span className="probe-progress-label">{a.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
