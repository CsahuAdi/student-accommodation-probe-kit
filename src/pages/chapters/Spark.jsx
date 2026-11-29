import { useState } from 'react';
import { nanoid } from 'nanoid';
import ActivityShell from '../../components/ActivityShell';
import { SPARK_SOURCES, colorFor } from '../../utils/constants';
import { useProbeState, useProbeActions } from '../../context/ProbeContext';
import { useChapterNav } from '../../utils/useChapterNav';
import './Spark.css';

export default function Spark() {
  const state = useProbeState();
  const { patchChapter } = useProbeActions();
  const { goBack, handleSkip, handleContinue } = useChapterNav('spark');
  const sparkData = state.chapters.spark;
  const timeline = sparkData.timeline || [];
  const finalHelperUid = sparkData.finalHelperUid || null;
  const [expandedUid, setExpandedUid] = useState(null);

  function addSource(src) {
    const uid = nanoid(6);
    const next = [
      ...timeline,
      { uid, id: src.id, label: src.label, icon: src.icon, note: '' },
    ];
    patchChapter('spark', { timeline: next });
    setExpandedUid(uid);
  }

  function removeItem(uid) {
    const next = timeline.filter((item) => item.uid !== uid);
    patchChapter('spark', {
      timeline: next,
      finalHelperUid: finalHelperUid === uid ? null : finalHelperUid,
    });
  }

  function moveItem(index, dir) {
    const target = index + dir;
    if (target < 0 || target >= timeline.length) return;
    const copy = [...timeline];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    patchChapter('spark', { timeline: copy });
  }

  function updateNote(uid, note) {
    patchChapter('spark', {
      timeline: timeline.map((item) => (item.uid === uid ? { ...item, note } : item)),
    });
  }

  function toggleFinalHelper(uid) {
    patchChapter('spark', {
      finalHelperUid: finalHelperUid === uid ? null : uid,
    });
  }

  return (
    <ActivityShell
      stepKey="spark"
      chapterBadge="Chapter 1 • The Spark"
      icon="🗺️"
      title="Your Rewind Map"
      instruction="Tap the people, apps, or places you used in order from Day 1 to Moved In. Tap any card to note what they did, and star (⭐) the one that helped you finally find your place."
      onBack={goBack}
      onSkip={handleSkip}
      onContinue={handleContinue}
    >
      <div className="card spark-palette">
        <div className="spark-palette-title">Step 1: Tap icons to build your search timeline</div>
        <div className="spark-sources">
          {SPARK_SOURCES.map((src) => (
            <button
              type="button"
              key={src.id}
              className="spark-source-btn"
              onClick={() => addSource(src)}
            >
              <span>{src.icon}</span>
              <span>{src.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="spark-timeline-wrap">
        <div className="spark-endpoints">
          <span>🌅 Day 1</span>
          <span>⭐ Tap star on what helped finally</span>
          <span>🔑 Moved in</span>
        </div>

        {timeline.length === 0 ? (
          <div className="card spark-empty">
            Tap any icon above to place your first step!
          </div>
        ) : (
          <div className="spark-list">
            {timeline.map((item, idx) => {
              const isOpen = expandedUid === item.uid;
              const isFinalHelper = finalHelperUid === item.uid;
              return (
                <div
                  key={item.uid}
                  className={`card spark-node is-${colorFor(idx)} ${isFinalHelper ? 'is-final-helper' : ''}`}
                >
                  <div className="spark-node-top">
                    <button
                      type="button"
                      className="spark-node-main"
                      onClick={() => setExpandedUid(isOpen ? null : item.uid)}
                    >
                      <span className="spark-step-num">{idx + 1}</span>
                      <span className="spark-node-icon">{item.icon}</span>
                      <div className="spark-node-text">
                        <strong>
                          {item.label}
                          {isFinalHelper && <span className="spark-helper-tag"> ⭐ Helped finally</span>}
                        </strong>
                        <span className="spark-node-sub">
                          {item.note ? item.note : 'Tap to add what they did for you'}
                        </span>
                      </div>
                    </button>

                    <div className="spark-node-controls">
                      <button
                        type="button"
                        className={`spark-star-btn ${isFinalHelper ? 'is-active' : ''}`}
                        aria-label="Mark as what helped finally"
                        title="This helped me finally find my place"
                        onClick={() => toggleFinalHelper(item.uid)}
                      >
                        {isFinalHelper ? '⭐' : '☆'}
                      </button>
                      <button
                        type="button"
                        aria-label="Move up"
                        disabled={idx === 0}
                        onClick={() => moveItem(idx, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        aria-label="Move down"
                        disabled={idx === timeline.length - 1}
                        onClick={() => moveItem(idx, 1)}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        aria-label="Remove"
                        onClick={() => removeItem(item.uid)}
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="spark-node-note">
                      <input
                        type="text"
                        placeholder="What did they actually do for you?"
                        value={item.note}
                        onChange={(e) => updateNote(item.uid, e.target.value)}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </ActivityShell>
  );
}
