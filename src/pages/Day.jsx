import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { nanoid } from 'nanoid';
import { motion, AnimatePresence } from 'framer-motion';
import ActivityShell from '../components/ActivityShell';
import Chip from '../components/Chip';
import OptionRow from '../components/OptionRow';
import { useProbeState, useProbeActions } from '../context/ProbeContext';
import { DAY_SECTIONS, EMOTION_OPTIONS, DAY_TAGS } from '../utils/constants';
import './Day.css';

const EMOTION_MAP = Object.fromEntries(EMOTION_OPTIONS.map((e) => [e.id, e]));

function Composer({ onAdd, onCancel }) {
  const [text, setText] = useState('');
  const [emotion, setEmotion] = useState(null);
  const [tags, setTags] = useState([]);

  function toggleTag(tag) {
    setTags((t) => (t.includes(tag) ? t.filter((x) => x !== tag) : [...t, tag]));
  }

  const canAdd = text.trim().length > 0 && emotion;

  return (
    <motion.div
      className="day-composer"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
    >
      <input
        autoFocus
        className="detective-input"
        placeholder="What happened?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <OptionRow options={EMOTION_OPTIONS} value={emotion} onChange={setEmotion} size="sm" />
      <div className="day-tag-row">
        {DAY_TAGS.map((tag) => (
          <Chip key={tag} label={tag} selected={tags.includes(tag)} onClick={() => toggleTag(tag)} color="blue" />
        ))}
      </div>
      <div className="day-composer-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
        <button
          type="button"
          className="btn btn-primary"
          disabled={!canAdd}
          onClick={() => onAdd({ text: text.trim(), emotion, tags })}
        >
          Add moment
        </button>
      </div>
    </motion.div>
  );
}

function MomentCard({ moment, onDelete }) {
  const emo = EMOTION_MAP[moment.emotion];
  return (
    <motion.div
      className="moment-card"
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
    >
      <button type="button" className="moment-delete" onClick={() => onDelete(moment.id)} aria-label="Delete moment">×</button>
      <span className="moment-emoji">{emo?.icon}</span>
      <p className="moment-text">{moment.text}</p>
      {moment.tags.length > 0 && (
        <div className="moment-tags">
          {moment.tags.map((t) => (
            <span key={t} className="moment-tag">{t}</span>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function Day() {
  const navigate = useNavigate();
  const state = useProbeState();
  const { patchActivity, setPath } = useProbeActions();
  const { moments } = state.activity5;
  const [openSection, setOpenSection] = useState(null);

  function addMoment(section, data) {
    patchActivity('activity5', { moments: [...moments, { id: nanoid(8), section, ...data }] });
    setOpenSection(null);
  }
  function deleteMoment(id) {
    patchActivity('activity5', { moments: moments.filter((m) => m.id !== id) });
  }

  const canContinue = moments.length >= 1;

  function goBack() {
    setPath('/reality');
    navigate('/reality');
  }
  function goNext() {
    setPath('/wand');
    navigate('/wand');
  }

  return (
    <ActivityShell
      stepKey="day"
      icon="🌅"
      title="24 Hours at My Place"
      instruction="Think about a normal college day. Show us the little moments that affect your experience."
      onBack={goBack}
      onContinue={goNext}
      canContinue={canContinue}
      hint="Add at least one moment to continue."
    >
      <div className="day-grid">
        {DAY_SECTIONS.map((section) => {
          const sectionMoments = moments.filter((m) => m.section === section.id);
          return (
            <div key={section.id} className={`day-column day-column-${section.color}`}>
              <div className="day-column-header">
                <span>{section.icon}</span>
                <h2>{section.label}</h2>
              </div>

              <AnimatePresence initial={false}>
                {sectionMoments.map((m) => (
                  <MomentCard key={m.id} moment={m} onDelete={deleteMoment} />
                ))}
              </AnimatePresence>

              <AnimatePresence initial={false} mode="wait">
                {openSection === section.id ? (
                  <Composer key="composer" onAdd={(data) => addMoment(section.id, data)} onCancel={() => setOpenSection(null)} />
                ) : (
                  <button
                    key="add-btn"
                    type="button"
                    className="day-add-btn"
                    onClick={() => setOpenSection(section.id)}
                  >
                    + Add a moment
                  </button>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </ActivityShell>
  );
}
