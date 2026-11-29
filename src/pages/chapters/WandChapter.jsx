import ActivityShell from '../../components/ActivityShell';
import { WISH_STARTERS } from '../../utils/constants';
import { useProbeState, useProbeActions } from '../../context/ProbeContext';
import { useChapterNav } from '../../utils/useChapterNav';
import './WandChapter.css';

export default function WandChapter() {
  const state = useProbeState();
  const { patchChapter } = useProbeActions();
  const { goBack, handleSkip, handleContinue } = useChapterNav('wand');
  const data = state.chapters.wand;

  function applyStarter(starter) {
    if (!data.wish1) patchChapter('wand', { wish1: starter });
    else if (!data.wish2) patchChapter('wand', { wish2: starter });
    else if (!data.wish3) patchChapter('wand', { wish3: starter });
  }

  return (
    <ActivityShell
      stepKey="wand"
      chapterBadge="Chapter 8 • Time Machine"
      icon="🪄"
      title="The Magic Wand"
      instruction="If you had a magic wand for future students, what are 3 things you'd wish for? Tap a quick idea or type your own, then answer the final question below."
      onBack={goBack}
      onSkip={handleSkip}
      onContinue={handleContinue}
      continueLabel="Review & Finish"
    >
      <div className="card wand-starters-card">
        <span className="wand-starters-label">Quick wish ideas (tap to fill next empty wish):</span>
        <div className="wand-starters">
          {WISH_STARTERS.map((s) => (
            <button
              type="button"
              key={s}
              className="wand-starter-chip"
              onClick={() => applyStarter(s)}
            >
              + {s}
            </button>
          ))}
        </div>
      </div>

      <div className="wand-wishes">
        {[
          { key: 'wish1', num: '✨ Wish 1', placeholder: 'e.g. Verified photos & real room videos...' },
          { key: 'wish2', num: '✨ Wish 2', placeholder: 'e.g. Zero hidden electricity or deposit surprises...' },
          { key: 'wish3', num: '✨ Wish 3', placeholder: 'e.g. Honest reviews from previous students...' },
        ].map((w) => (
          <div key={w.key} className="card wand-wish-card">
            <label htmlFor={w.key}>{w.num}</label>
            <input
              id={w.key}
              type="text"
              placeholder={w.placeholder}
              value={data[w.key] || ''}
              onChange={(e) => patchChapter('wand', { [w.key]: e.target.value })}
            />
          </div>
        ))}
      </div>

      <div className="card wand-finale-card">
        <label htmlFor="changeOneThing">
          🌟 If you could change one thing about the accommodation-search process, what would it be?
        </label>
        <textarea
          id="changeOneThing"
          rows={3}
          placeholder="Say it in your own words..."
          value={data.changeOneThing || ''}
          onChange={(e) => patchChapter('wand', { changeOneThing: e.target.value })}
        />
      </div>
    </ActivityShell>
  );
}
