import ActivityShell from '../../components/ActivityShell';
import { RECEIPT_EXTRAS } from '../../utils/constants';
import { useProbeState, useProbeActions } from '../../context/ProbeContext';
import { useChapterNav } from '../../utils/useChapterNav';
import './Money.css';

export default function Money() {
  const state = useProbeState();
  const { patchChapter } = useProbeActions();
  const { goBack, handleSkip, handleContinue } = useChapterNav('money');
  const data = state.chapters.money;
  const extras = data.extras || {};

  const advertised = Number(data.advertisedRent || 0);
  const actualRent = Number(data.actualRent || data.advertisedRent || 0);
  const extrasTotal = RECEIPT_EXTRAS.reduce((sum, item) => {
    if (item.id === 'brokerage' && data.skippedBrokers) return sum;
    return sum + Number(extras[item.id] || 0);
  }, 0);
  const actualFirstMonth = actualRent + extrasTotal;
  const gap = actualFirstMonth - advertised;

  function setExtra(id, val) {
    patchChapter('money', { extras: { ...extras, [id]: val } });
  }

  function toggleSkippedBrokers() {
    const next = !data.skippedBrokers;
    patchChapter('money', {
      skippedBrokers: next,
      extras: next ? { ...extras, brokerage: '0' } : extras,
    });
  }

  return (
    <ActivityShell
      stepKey="money"
      chapterBadge="Chapter 5 • The Money Reveal"
      icon="🧾"
      title="Receipt of Reality"
      instruction="Enter the rent advertised in the listing on the left, then fill in what you actually paid in Month 1 on the right. We'll calculate the hidden cost gap automatically."
      onBack={goBack}
      onSkip={handleSkip}
      onContinue={handleContinue}
    >
      <div className="money-receipts">
        <div className="card money-receipt is-advertised">
          <div className="receipt-head">
            <span>WHAT THEY ADVERTISED</span>
            <small>Listing / Quote</small>
          </div>
          <label className="receipt-row">
            <span>Advertised monthly rent (₹)</span>
            <input
              type="number"
              min="0"
              placeholder="e.g. 10000"
              value={data.advertisedRent}
              onChange={(e) => patchChapter('money', { advertisedRent: e.target.value })}
            />
          </label>
          <div className="receipt-total">
            <span>Expected total</span>
            <strong>₹{advertised.toLocaleString('en-IN')}</strong>
          </div>
        </div>

        <div className="card money-receipt is-actual">
          <div className="receipt-head">
            <span>WHAT YOU ACTUALLY PAID (MONTH 1)</span>
            <small>Real Outgoing</small>
          </div>

          <label className="receipt-row">
            <span>Actual rent paid (₹)</span>
            <input
              type="number"
              min="0"
              placeholder={data.advertisedRent || '10000'}
              value={data.actualRent}
              onChange={(e) => patchChapter('money', { actualRent: e.target.value })}
            />
          </label>

          <button
            type="button"
            className={`broker-skip-toggle ${data.skippedBrokers ? 'is-active' : ''}`}
            onClick={toggleSkippedBrokers}
          >
            {data.skippedBrokers ? '✓ I skipped brokers (₹0 brokerage)' : 'No broker used? Tap to skip brokerage'}
          </button>

          {RECEIPT_EXTRAS.map((item) => {
            if (item.id === 'brokerage' && data.skippedBrokers) return null;
            return (
              <label key={item.id} className="receipt-row">
                <span>{item.label} (₹)</span>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={extras[item.id] || ''}
                  onChange={(e) => setExtra(item.id, e.target.value)}
                />
              </label>
            );
          })}

          <div className="receipt-total">
            <span>Actual Month 1 total</span>
            <strong>₹{actualFirstMonth.toLocaleString('en-IN')}</strong>
          </div>
        </div>
      </div>

      {(advertised > 0 || actualFirstMonth > 0) && (
        <div className={`card money-gap-banner ${gap > 0 ? 'is-gap' : ''}`}>
          <span className="money-gap-label">Hidden / Extra Month-1 Cost Gap</span>
          <strong className="money-gap-amount">
            {gap >= 0 ? `+₹${gap.toLocaleString('en-IN')}` : `-₹${Math.abs(gap).toLocaleString('en-IN')}`}
          </strong>
          {advertised > 0 && gap > 0 && (
            <span className="money-gap-pct">
              ({Math.round((gap / advertised) * 100)}% above advertised rent)
            </span>
          )}
        </div>
      )}
    </ActivityShell>
  );
}
