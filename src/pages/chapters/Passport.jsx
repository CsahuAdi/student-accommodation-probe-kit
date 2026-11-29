import ActivityShell from '../../components/ActivityShell';
import {
  ACCOMMODATION_TYPES,
  DURATION_OPTIONS,
  ROOM_STICKERS,
} from '../../utils/constants';
import { useProbeState, useProbeActions } from '../../context/ProbeContext';
import { useChapterNav } from '../../utils/useChapterNav';
import './Passport.css';

export default function Passport() {
  const state = useProbeState();
  const { patchChapter } = useProbeActions();
  const { goBack, handleSkip, handleContinue } = useChapterNav('passport');
  const data = state.chapters.passport;

  function toggleSticker(id) {
    const has = data.stickers.includes(id);
    if (has) {
      patchChapter('passport', { stickers: data.stickers.filter((s) => s !== id) });
    } else if (data.stickers.length < 3) {
      patchChapter('passport', { stickers: [...data.stickers, id] });
    }
  }

  return (
    <ActivityShell
      stepKey="passport"
      chapterBadge="Chapter 0 • Check-in"
      icon="🛂"
      title="Your Room Passport"
      instruction="Step 1: Tap a stamp for where you stay. Step 2: Add your area, duration, and up to 3 vibe stickers (leave anything blank if you prefer)."
      onBack={goBack}
      onSkip={handleSkip}
      onContinue={handleContinue}
    >
      <div className="card passport-book">
        <div className="passport-header-strip">
          <span className="passport-country">STUDENT HOUSING PASSPORT</span>
          <span className="passport-id">{state.participantId}</span>
        </div>

        <div className="passport-section">
          <h3>1. Stamp your stay type</h3>
          <div className="passport-stamps">
            {ACCOMMODATION_TYPES.map((item) => {
              const active = data.type === item.id;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => patchChapter('passport', { type: item.id })}
                  className={`passport-stamp ${active ? 'is-stamped' : ''}`}
                >
                  <span className="passport-stamp-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="passport-grid">
          <div className="passport-section">
            <h3>2. Neighbourhood / Area</h3>
            <input
              type="text"
              className="passport-input"
              placeholder="e.g. Vijay Nagar, North Campus..."
              value={data.area}
              onChange={(e) => patchChapter('passport', { area: e.target.value })}
            />
          </div>

          <div className="passport-section">
            <h3>3. How long have you lived there?</h3>
            <div className="passport-pills">
              {DURATION_OPTIONS.map((dur) => (
                <button
                  type="button"
                  key={dur}
                  onClick={() => patchChapter('passport', { duration: dur })}
                  className={`passport-pill ${data.duration === dur ? 'is-selected' : ''}`}
                >
                  {dur}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="passport-section">
          <h3>4. Room personality stickers ({data.stickers.length}/3)</h3>
          <div className="passport-stickers">
            {ROOM_STICKERS.map((st) => {
              const active = data.stickers.includes(st.id);
              return (
                <button
                  type="button"
                  key={st.id}
                  onClick={() => toggleSticker(st.id)}
                  className={`passport-sticker ${active ? 'is-stuck' : ''}`}
                >
                  <span>{st.icon}</span>
                  <span>{st.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </ActivityShell>
  );
}
