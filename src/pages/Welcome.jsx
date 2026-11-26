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

  function go() {
    const dest = hasProgress ? state.lastPath : '/journey';
    setPath(dest);
    navigate(dest);
  }

  return (
    <div className="welcome-page container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="welcome-hero"
      >
        <HouseIllustration size={140} />
        <h1>Home Away From Home 🏠</h1>
        <p className="welcome-subtitle">
          A tiny exploration of what it's really like finding and living in student accommodation.
        </p>
      </motion.div>

      <motion.div
        className="card welcome-note"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
      >
        <p>There are no right or wrong answers.</p>
        <p>Write, choose, drag, react, doodle — whatever feels natural.</p>
        <p>We're interested in your actual experiences, not perfect answers.</p>
        <p className="welcome-note-muted">
          Your responses will only be used for our college UX research project.
        </p>
      </motion.div>

      <motion.div
        className="welcome-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
      >
        <div className="welcome-stat">⏱ About 15–20 minutes</div>
        <div className="welcome-stat">🎯 6 mini activities</div>
        <div className="welcome-stat">🔒 Research purposes only</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
        className="welcome-cta"
      >
        <button className="btn btn-primary btn-lg" onClick={go}>
          {hasProgress ? 'Continue Exploring →' : 'Start Exploring →'}
        </button>
        {hasProgress && <p className="welcome-resume-hint">Picking up right where you left off.</p>}
      </motion.div>

      <p className="welcome-anon">
        You'll be known only as an anonymous participant ID ({state.participantId}) — no name, phone number, or address needed.
      </p>
    </div>
  );
}
