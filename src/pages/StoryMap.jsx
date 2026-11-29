import { useNavigate } from 'react-router-dom';
import { CHAPTERS } from '../utils/constants';
import { useProbeState, useProbeActions } from '../context/ProbeContext';
import './StoryMap.css';

const STATUS_META = {
  done: { label: 'Done ✓', cls: 'is-done' },
  skipped: { label: 'Skipped ↷', cls: 'is-skipped' },
  in_progress: { label: 'In progress', cls: 'is-progress' },
  untouched: { label: 'Not started', cls: 'is-untouched' },
};

export default function StoryMap() {
  const navigate = useNavigate();
  const state = useProbeState();
  const { setPath } = useProbeActions();
  const statusMap = state.chapterStatus || {};

  function openChapter(path) {
    setPath(path);
    navigate(path);
  }

  const doneCount = CHAPTERS.filter((c) => statusMap[c.key] === 'done').length;

  return (
    <div className="storymap-page container">
      <header className="storymap-header">
        <button type="button" className="btn btn-ghost" onClick={() => openChapter('/')}>
          ← Welcome
        </button>
        <span className="storymap-counter">{doneCount} / {CHAPTERS.length} completed</span>
      </header>

      <div className="storymap-intro">
        <h1>The Room Hunt: Story Map 🗺️</h1>
        <p>Jump into any chapter in any order you like, or skip anything that doesn’t apply to you.</p>
      </div>

      <div className="storymap-grid">
        {CHAPTERS.map((ch) => {
          const st = statusMap[ch.key] || 'untouched';
          const meta = STATUS_META[st] || STATUS_META.untouched;
          return (
            <button
              type="button"
              key={ch.key}
              className={`card storymap-card ${meta.cls}`}
              onClick={() => openChapter(ch.path)}
            >
              <div className="storymap-card-top">
                <span className="storymap-ch-num">Ch {ch.number}</span>
                <span className={`storymap-status ${meta.cls}`}>{meta.label}</span>
              </div>
              <div className="storymap-card-icon">{ch.icon}</div>
              <h2>{ch.title.replace(/^Chapter \d+:\s*/, '')}</h2>
              <p>{ch.description}</p>
              <span className="storymap-time">⏱ {ch.estTime}</span>
            </button>
          );
        })}
      </div>

      <div className="storymap-footer">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => openChapter('/complete')}
        >
          Review & Submit Probe →
        </button>
      </div>
    </div>
  );
}
