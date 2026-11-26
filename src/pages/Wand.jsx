import { useNavigate } from 'react-router-dom';
import ActivityShell from '../components/ActivityShell';
import StickyNote from '../components/StickyNote';
import { useProbeState, useProbeActions } from '../context/ProbeContext';
import './Wand.css';

const WISHES = [
  { key: 'wish1', color: 'yellow', rotate: 0 },
  { key: 'wish2', color: 'pink', rotate: 3 },
  { key: 'wish3', color: 'purple', rotate: 6 },
];

export default function Wand() {
  const navigate = useNavigate();
  const state = useProbeState();
  const { patchActivity, setPath } = useProbeActions();
  const { wish1, wish2, wish3, sentence } = state.activity6;
  const wishValues = { wish1, wish2, wish3 };

  const anyWish = [wish1, wish2, wish3].some((w) => w.trim().length > 0);
  const canContinue = anyWish && sentence.trim().length > 0;

  function goBack() {
    setPath('/day');
    navigate('/day');
  }
  function goNext() {
    setPath('/complete');
    navigate('/complete');
  }

  return (
    <ActivityShell
      stepKey="wand"
      icon="🪄"
      title="If you could fix anything…"
      instruction="You have a magic wand. Money, technology and practicality don't matter for the next two minutes. What would you change about finding or living in student accommodation?"
      onBack={goBack}
      onContinue={goNext}
      canContinue={canContinue}
      hint="Fill in at least one wish and the sentence below."
    >
      <div className="wish-grid">
        {WISHES.map((w, i) => (
          <StickyNote key={w.key} color={w.color} rotateIndex={i + 3} tape className="wish-note">
            <h3 className="wish-title">✨ Wish #{i + 1}</h3>
            <textarea
              className="wish-textarea"
              rows={4}
              placeholder="I wish..."
              value={wishValues[w.key]}
              onChange={(e) => patchActivity('activity6', { [w.key]: e.target.value })}
            />
          </StickyNote>
        ))}
      </div>

      <section className="wand-sentence-section">
        <h2 className="detective-heading">Finish this sentence…</h2>
        <p className="wand-sentence-prompt">"Finding student accommodation would be much easier if"</p>
        <textarea
          className="wand-sentence-input"
          rows={3}
          placeholder="...................................................."
          value={sentence}
          onChange={(e) => patchActivity('activity6', { sentence: e.target.value })}
        />
      </section>
    </ActivityShell>
  );
}
