import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ActivityShell from '../components/ActivityShell';
import HouseIllustration from '../components/HouseIllustration';
import ConfettiBurst from '../components/ConfettiBurst';
import { CHAPTERS } from '../utils/constants';
import { useProbeState, useProbeActions } from '../context/ProbeContext';
import './Complete.css';

export default function Complete() {
  const navigate = useNavigate();
  const state = useProbeState();
  const { submit, restart, setPath } = useProbeActions();
  const [submitting, setSubmitting] = useState(false);

  const statusMap = state.chapterStatus || {};
  const doneCount = CHAPTERS.filter((c) => statusMap[c.key] === 'done').length;
  const skippedCount = CHAPTERS.filter((c) => statusMap[c.key] === 'skipped').length;
  const submitted = Boolean(state.completedAt);

  function goTo(path) {
    setPath(path);
    navigate(path);
  }

  async function handleSubmit() {
    if (submitting || submitted) return;
    setSubmitting(true);
    try {
      await submit(state);
    } finally {
      setSubmitting(false);
    }
  }

  function handleRestart() {
    restart();
    navigate('/');
  }

  return (
    <ActivityShell
      stepKey="complete"
      icon={submitted ? '✓' : '🎉'}
      title={submitted ? 'Story submitted ✓' : 'Ready to wrap up?'}
      onBack={submitted ? null : () => goTo('/map')}
      onContinue={submitted ? null : handleSubmit}
      continueLabel={submitting ? 'Saving...' : 'Submit My Story'}
    >
      <div className="complete-stage">
        {submitted && <ConfettiBurst />}
        <motion.div
          className="complete-house"
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 120, damping: 12 }}
        >
          <HouseIllustration size={140} />
        </motion.div>

        {!submitted ? (
          <>
            <div className="complete-text">
              <p>
                You completed <strong>{doneCount}</strong> of {CHAPTERS.length} chapters
                {skippedCount > 0 ? ` (${skippedCount} skipped)` : ''}.
              </p>
              <p>Tap any chapter below if you want to revisit it, or submit right now.</p>
              <p className="complete-id">
                Participant ID: <strong>{state.participantId}</strong>
              </p>
            </div>

            <div className="complete-checklist">
              {CHAPTERS.map((ch) => {
                const st = statusMap[ch.key] || 'untouched';
                return (
                  <button
                    type="button"
                    key={ch.key}
                    className={`complete-ch-pill is-${st}`}
                    onClick={() => goTo(ch.path)}
                  >
                    <span>{ch.icon}</span>
                    <span>
                      Ch {ch.number}: {ch.shortLabel}
                    </span>
                    <small>{st === 'done' ? '✓' : st === 'skipped' ? '↷' : '•'}</small>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="complete-text">
            <p className="complete-thanks">🎉 Your story has been recorded. Thank you!</p>
            <p className="complete-id">
              Participant ID <strong>{state.participantId}</strong> •{' '}
              {state.storageResult?.storedIn === 'mongodb'
                ? 'Synced to MongoDB ✓'
                : 'Saved on this device ✓'}
            </p>
            <button type="button" className="btn btn-ghost complete-restart" onClick={handleRestart}>
              Handing this to someone else? Start a new probe →
            </button>
          </div>
        )}
      </div>
    </ActivityShell>
  );
}
