import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ActivityShell from '../components/ActivityShell';
import { useProbeState, useProbeActions } from '../context/ProbeContext';
import { REALITY_CATEGORIES, REALITY_OPTIONS } from '../utils/constants';
import './Reality.css';

function CategoryRow({ category, entry, onRate, onComment }) {
  const [expanded, setExpanded] = useState(Boolean(entry?.comment));

  return (
    <div className="reality-row">
      <div className="reality-row-top">
        <span className="reality-category">{category}</span>
        <button type="button" className="reality-note-toggle" onClick={() => setExpanded((v) => !v)}>
          {expanded ? 'hide note' : '+ add note'}
        </button>
      </div>
      <div className="reality-axis">
        <span className="reality-axis-label">✨ Expected</span>
        <div className="reality-axis-options">
          {REALITY_OPTIONS.map((opt) => (
            <button
              type="button"
              key={opt.id}
              className={`reality-dot reality-dot-${opt.color} ${entry?.rating === opt.id ? 'is-selected' : ''}`}
              onClick={() => onRate(category, opt.id)}
              title={opt.label}
            >
              {opt.icon}
            </button>
          ))}
        </div>
        <span className="reality-axis-label">👀 Reality</span>
      </div>
      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <input
              className="detective-input"
              placeholder={`A quick note about ${category.toLowerCase()}...`}
              value={entry?.comment || ''}
              onChange={(e) => onComment(category, e.target.value)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Reality() {
  const navigate = useNavigate();
  const state = useProbeState();
  const { patchActivity, setPath } = useProbeActions();
  const { responses, pleasantSurprise, disappointment, photo } = state.activity4;
  const fileRef = useRef(null);

  function rate(category, rating) {
    patchActivity('activity4', { responses: { ...responses, [category]: { ...responses[category], rating } } });
  }
  function comment(category, text) {
    patchActivity('activity4', { responses: { ...responses, [category]: { ...responses[category], comment: text } } });
  }

  const [photoError, setPhotoError] = useState('');

  function handlePhoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setPhotoError('That photo is a bit large for local storage — please pick one under 3MB.');
      return;
    }
    setPhotoError('');
    const reader = new FileReader();
    reader.onload = () => patchActivity('activity4', { photo: reader.result });
    reader.readAsDataURL(file);
  }

  const canContinue = REALITY_CATEGORIES.every((c) => responses[c]?.rating);

  function goBack() {
    setPath('/priorities');
    navigate('/priorities');
  }
  function goNext() {
    setPath('/day');
    navigate('/day');
  }

  return (
    <ActivityShell
      stepKey="reality"
      icon="📸"
      title="Expectation vs Reality"
      instruction="Accommodation listings tell one story. Living there sometimes tells another. For each category, where did reality land?"
      onBack={goBack}
      onContinue={goNext}
      canContinue={canContinue}
      hint="Rate all 10 categories to continue."
    >
      <div className="card reality-panel">
        {REALITY_CATEGORIES.map((category) => (
          <CategoryRow
            key={category}
            category={category}
            entry={responses[category]}
            onRate={rate}
            onComment={comment}
          />
        ))}
      </div>

      <section className="detective-section">
        <label className="journey-optional-label" htmlFor="surprise">Biggest pleasant surprise?</label>
        <textarea
          id="surprise"
          className="detective-textarea"
          rows={2}
          value={pleasantSurprise}
          onChange={(e) => patchActivity('activity4', { pleasantSurprise: e.target.value })}
        />
      </section>

      <section className="detective-section">
        <label className="journey-optional-label" htmlFor="disappointment">Biggest disappointment?</label>
        <textarea
          id="disappointment"
          className="detective-textarea"
          rows={2}
          value={disappointment}
          onChange={(e) => patchActivity('activity4', { disappointment: e.target.value })}
        />
      </section>

      <section className="detective-section">
        <h2 className="detective-heading">A photo that represents your experience <span className="optional-tag">optional</span></h2>
        <p className="reality-photo-disclaimer">
          Please don't upload photos containing people or private information without permission.
        </p>
        {photo ? (
          <div className="reality-photo-preview">
            <img src={photo} alt="Uploaded by participant" />
            <button type="button" className="btn btn-ghost" onClick={() => patchActivity('activity4', { photo: null })}>
              Remove photo
            </button>
          </div>
        ) : (
          <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
            📷 Upload a photo
          </button>
        )}
        {photoError && <p className="reality-photo-error">{photoError}</p>}
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={handlePhoto} />
      </section>
    </ActivityShell>
  );
}
