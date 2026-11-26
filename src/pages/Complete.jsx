import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ActivityShell from '../components/ActivityShell';
import HouseIllustration from '../components/HouseIllustration';
import ConfettiBurst from '../components/ConfettiBurst';
import { useProbeState, useProbeActions } from '../context/ProbeContext';
import './Complete.css';

export default function Complete() {
  const navigate = useNavigate();
  const state = useProbeState();
  const { submit, restart, setPath } = useProbeActions();

  function goBack() {
    setPath('/wand');
    navigate('/wand');
  }

  function handleSubmit() {
    submit(state);
  }

  function handleRestart() {
    restart();
    navigate('/');
  }

  const submitted = Boolean(state.completedAt);

  return (
    <ActivityShell
      stepKey="complete"
      icon={submitted ? '✓' : '🎉'}
      title={submitted ? 'Probe completed ✓' : 'You made it home!'}
      onBack={submitted ? null : goBack}
      onContinue={handleSubmit}
      canContinue={!submitted}
      continueLabel={submitted ? 'Submitted' : 'Submit My Probe'}
    >
      <div className="complete-stage">
        {submitted && <ConfettiBurst />}
        <motion.div
          className="complete-house"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 120, damping: 12 }}
        >
          <HouseIllustration size={160} />
        </motion.div>

        {!submitted ? (
          <div className="complete-text">
            <p>Thanks for letting us into a small part of your accommodation experience.</p>
            <p>
              Your responses will help us understand what students actually need — beyond just rooms and rent.
            </p>
            <p className="complete-id">You'll be recorded as participant <strong>{state.participantId}</strong>.</p>
          </div>
        ) : (
          <div className="complete-text">
            <p className="complete-thanks">🎉 Your probe has been submitted. Thank you!</p>
            <p className="complete-id">Participant ID <strong>{state.participantId}</strong> — recorded {new Date(state.completedAt).toLocaleString()}.</p>
            <button type="button" className="btn btn-ghost complete-restart" onClick={handleRestart}>
              Handing this to someone else? Start a new probe →
            </button>
          </div>
        )}
      </div>
    </ActivityShell>
  );
}
