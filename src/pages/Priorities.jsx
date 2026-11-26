import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ActivityShell from '../components/ActivityShell';
import { useProbeState, useProbeActions } from '../context/ProbeContext';
import { PRIORITY_CARDS, PRIORITY_BUDGET, PRIORITY_COST, PRIORITY_MAX_PICKS, colorFor } from '../utils/constants';
import './Priorities.css';

const CARD_MAP = Object.fromEntries(PRIORITY_CARDS.map((c) => [c.id, c]));

export default function Priorities() {
  const navigate = useNavigate();
  const state = useProbeState();
  const { patchActivity, setPath } = useProbeActions();
  const { selected, nonNegotiable, reason } = state.activity3;
  const [shakeId, setShakeId] = useState(null);

  const remaining = PRIORITY_BUDGET - selected.length * PRIORITY_COST;
  const spentPct = ((selected.length * PRIORITY_COST) / PRIORITY_BUDGET) * 100;
  const full = selected.length >= PRIORITY_MAX_PICKS;

  function toggleCard(id) {
    const isSelected = selected.includes(id);
    if (isSelected) {
      const nextSelected = selected.filter((s) => s !== id);
      patchActivity('activity3', {
        selected: nextSelected,
        nonNegotiable: nonNegotiable === id ? null : nonNegotiable,
      });
      return;
    }
    if (full) {
      setShakeId(id);
      setTimeout(() => setShakeId(null), 420);
      return;
    }
    patchActivity('activity3', { selected: [...selected, id] });
  }

  function chooseNonNegotiable(id) {
    patchActivity('activity3', { nonNegotiable: nonNegotiable === id ? null : id });
  }

  const canContinue = selected.length === PRIORITY_MAX_PICKS && !!nonNegotiable;

  function goBack() {
    setPath('/detective');
    navigate('/detective');
  }
  function goNext() {
    setPath('/reality');
    navigate('/reality');
  }

  return (
    <ActivityShell
      stepKey="priorities"
      icon="💸"
      title="You can't have everything."
      instruction="Imagine you have ₹20,000 points to spend on what matters most in accommodation. Each priority costs ₹4,000 — choose five."
      onBack={goBack}
      onContinue={goNext}
      canContinue={canContinue}
      hint={full ? 'Now choose your one non-negotiable below.' : `Pick ${PRIORITY_MAX_PICKS - selected.length} more to continue.`}
    >
      <div className="budget-panel card">
        <div className="budget-track">
          <motion.div
            className="budget-spent"
            initial={false}
            animate={{ width: `${spentPct}%` }}
            transition={{ type: 'spring', stiffness: 140, damping: 18 }}
          />
        </div>
        <div className="budget-figures">
          <span className="budget-amount">₹{remaining.toLocaleString('en-IN')}</span>
          <span className="budget-label">remaining of ₹{PRIORITY_BUDGET.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div className="priority-grid">
        {PRIORITY_CARDS.map((card, i) => {
          const isSelected = selected.includes(card.id);
          return (
            <motion.button
              type="button"
              key={card.id}
              className={`priority-card priority-${colorFor(i)} ${isSelected ? 'is-selected' : ''} ${!isSelected && full ? 'is-disabled' : ''}`}
              onClick={() => toggleCard(card.id)}
              animate={shakeId === card.id ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="priority-icon">{card.icon}</span>
              <span className="priority-label">{card.label}</span>
              <span className="priority-cost">₹{PRIORITY_COST.toLocaleString('en-IN')}</span>
              {isSelected && <span className="priority-check">✓</span>}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {full && (
          <motion.section
            className="nonneg-section"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <h2 className="detective-heading">Now choose the ONE thing you would never compromise on.</h2>
            <div className="nonneg-row">
              {selected.map((id) => (
                <button
                  type="button"
                  key={id}
                  className={`nonneg-chip ${nonNegotiable === id ? 'is-star' : ''}`}
                  onClick={() => chooseNonNegotiable(id)}
                >
                  <span>{CARD_MAP[id].icon} {CARD_MAP[id].label}</span>
                  <span className="nonneg-star">{nonNegotiable === id ? '⭐' : '☆'}</span>
                </button>
              ))}
            </div>

            {nonNegotiable && (
              <div className="nonneg-reason">
                <label className="journey-optional-label" htmlFor="priority-reason">Why this one? <span className="optional-tag">optional</span></label>
                <textarea
                  id="priority-reason"
                  className="detective-textarea"
                  rows={2}
                  value={reason}
                  onChange={(e) => patchActivity('activity3', { reason: e.target.value })}
                />
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </ActivityShell>
  );
}
