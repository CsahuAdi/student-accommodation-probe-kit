import { motion } from 'framer-motion';
import ProgressBar from './ProgressBar';
import './ActivityShell.css';

export default function ActivityShell({
  stepKey,
  icon,
  title,
  instruction,
  children,
  onBack,
  onContinue,
  canContinue = true,
  continueLabel = 'Continue',
  hint,
}) {
  return (
    <div className="activity-shell">
      <ProgressBar currentKey={stepKey} />

      <motion.main
        className="activity-content container"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <header className="activity-header">
          <span className="activity-icon" aria-hidden="true">{icon}</span>
          <h1>{title}</h1>
          {instruction && <p className="activity-instruction">{instruction}</p>}
        </header>

        <div className="activity-body">{children}</div>
      </motion.main>

      <footer className="activity-footer">
        <div className="activity-footer-inner container">
          {onBack ? (
            <button className="btn btn-ghost" onClick={onBack}>
              ← Back
            </button>
          ) : <span />}
          <div className="activity-footer-right">
            {hint && !canContinue && <span className="activity-hint">{hint}</span>}
            <button className="btn btn-primary" onClick={onContinue} disabled={!canContinue}>
              {continueLabel} →
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
