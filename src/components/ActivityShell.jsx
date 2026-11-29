import { useState } from 'react';
import { motion } from 'framer-motion';
import { CHAPTERS } from '../utils/constants';
import ProgressBar from './ProgressBar';
import './ActivityShell.css';

export default function ActivityShell({
  stepKey,
  chapterBadge,
  icon,
  title,
  instruction,
  children,
  onBack,
  onSkip,
  onContinue,
  continueLabel = 'Save & Next',
  hideProgress = false,
}) {
  const chapter = CHAPTERS.find((c) => c.key === stepKey);
  const tutorial = chapter?.tutorial || null;
  const [showTutorial, setShowTutorial] = useState(true);

  return (
    <div className="activity-shell">
      {!hideProgress && <ProgressBar currentKey={stepKey} />}

      <motion.main
        className="activity-content container"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      >
        <header className="activity-header">
          {chapterBadge && <span className="activity-chapter-badge">{chapterBadge}</span>}
          <span className="activity-icon" aria-hidden="true">{icon}</span>
          <h1>{title}</h1>
          {instruction && <p className="activity-instruction">{instruction}</p>}
          {tutorial && !showTutorial && (
            <button
              type="button"
              className="tutorial-reopen-btn"
              onClick={() => setShowTutorial(true)}
            >
              ? Show quick tutorial
            </button>
          )}
        </header>

        {tutorial && showTutorial && (
          <div className="card tutorial-box">
            <div className="tutorial-box-head">
              <strong>💡 Quick Tutorial</strong>
              <button
                type="button"
                className="tutorial-close-btn"
                onClick={() => setShowTutorial(false)}
              >
                Got it ✓
              </button>
            </div>
            <ol className="tutorial-steps">
              {tutorial.steps.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ol>
            {tutorial.example && <p className="tutorial-example">{tutorial.example}</p>}
          </div>
        )}

        <div className="activity-body">{children}</div>
      </motion.main>

      <footer className="activity-footer">
        <div className="activity-footer-inner container">
          {onBack ? (
            <button type="button" className="btn btn-ghost activity-back-btn" onClick={onBack}>
              ← Back
            </button>
          ) : (
            <span />
          )}

          <div className="activity-footer-actions">
            {onSkip && (
              <button type="button" className="btn btn-skip" onClick={onSkip}>
                Skip for now ↷
              </button>
            )}
            {onContinue && (
              <button type="button" className="btn btn-primary" onClick={onContinue}>
                {continueLabel} →
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
