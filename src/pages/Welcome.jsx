import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProbeState, useProbeActions } from '../context/ProbeContext';
import HouseIllustration from '../components/HouseIllustration';
import './Welcome.css';

export default function Welcome() {
  const navigate = useNavigate();
  const state = useProbeState();
  const { setPath } = useProbeActions();

  const hasProgress = state.lastPath && state.lastPath !== '/' && !state.completedAt;

  function go(dest) {
    setPath(dest);
    navigate(dest);
  }

  return (
    <div className="welcome-page container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="welcome-hero"
      >
        <HouseIllustration size={130} />
        <h1>The Room Hunt: Your Story 🏠</h1>
        <p className="welcome-subtitle">
          A 9-chapter interactive story of how you found, verified, and chose your student accommodation.
        </p>
      </motion.div>

      <motion.div
        className="card welcome-note"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
      >
        <p>There are no right or wrong answers—mostly quick taps, coins, and sliders.</p>
        <p><strong>Fill in any order</strong> you like, and <strong>skip any chapter</strong> that doesn’t fit.</p>
        <p className="welcome-note-muted">
          Your progress auto-saves on this device so you can go at your own pace.
        </p>
      </motion.div>

      <motion.div
        className="welcome-stats"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.16, ease: 'easeOut' }}
      >
        <div className="welcome-stat">⏱ ~7–10 minutes</div>
        <div className="welcome-stat">📖 9 mini chapters</div>
        <div className="welcome-stat">↷ Skip anything</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.24, ease: 'easeOut' }}
        className="welcome-cta"
      >
        <button
          className="btn btn-primary btn-lg"
          onClick={() => go(hasProgress ? state.lastPath : '/chapter/0')}
        >
          {hasProgress ? 'Continue Your Story →' : 'Start Chapter 0 →'}
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => go('/map')}
        >
          🗺️ Pick from Story Map
        </button>
        {hasProgress && <p className="welcome-resume-hint">Picking up right where you left off.</p>}
      </motion.div>

      <p className="welcome-anon">
        Anonymous Participant ID: <strong>{state.participantId}</strong> • Used only for our college UX research.
      </p>
    </div>
  );
}
