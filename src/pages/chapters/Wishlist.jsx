import ActivityShell from '../../components/ActivityShell';
import {
  WISHLIST_FACTORS,
  TOTAL_COINS,
  MIN_CHOICE_COST,
  STEP_COST,
} from '../../utils/constants';
import { useProbeState, useProbeActions } from '../../context/ProbeContext';
import { useChapterNav } from '../../utils/useChapterNav';
import './Wishlist.css';

export default function Wishlist() {
  const state = useProbeState();
  const { patchChapter } = useProbeActions();
  const { goBack, handleSkip, handleContinue } = useChapterNav('wishlist');
  const data = state.chapters.wishlist;

  const coinsMap = data.coins || {};
  const customCoins = Number(data.customCoins || 0);
  const spent =
    Object.values(coinsMap).reduce((sum, val) => sum + Number(val || 0), 0) + customCoins;
  const remaining = Math.max(0, TOTAL_COINS - spent);

  function pickFactor(id) {
    if (remaining < MIN_CHOICE_COST) return;
    patchChapter('wishlist', {
      coins: { ...coinsMap, [id]: MIN_CHOICE_COST },
    });
  }

  function stepFactor(id, delta) {
    const current = Number(coinsMap[id] || 0);
    if (delta < 0 && current <= MIN_CHOICE_COST) {
      patchChapter('wishlist', { coins: { ...coinsMap, [id]: 0 } });
      return;
    }
    const allowedDelta = delta > 0 ? Math.min(delta, remaining) : Math.max(delta, -current);
    patchChapter('wishlist', {
      coins: { ...coinsMap, [id]: current + allowedDelta },
    });
  }

  function pickCustom() {
    if (remaining < MIN_CHOICE_COST) return;
    patchChapter('wishlist', { customCoins: MIN_CHOICE_COST });
  }

  function stepCustom(delta) {
    if (delta < 0 && customCoins <= MIN_CHOICE_COST) {
      patchChapter('wishlist', { customCoins: 0 });
      return;
    }
    const allowedDelta = delta > 0 ? Math.min(delta, remaining) : Math.max(delta, -customCoins);
    patchChapter('wishlist', { customCoins: customCoins + allowedDelta });
  }

  function toggleRealisedAfter(id) {
    const list = data.realisedAfter || [];
    const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
    patchChapter('wishlist', { realisedAfter: next });
  }

  return (
    <ActivityShell
      stepKey="wishlist"
      chapterBadge="Chapter 2 • The Wishlist"
      icon="🪙"
      title="Spend ₹100 on Your Priorities"
      instruction={`You have ₹${TOTAL_COINS} total. Each choice starts at ₹${MIN_CHOICE_COST} minimum, and you can add ₹${STEP_COST} more at a time to what mattered most.`}
      onBack={goBack}
      onSkip={handleSkip}
      onContinue={handleContinue}
    >
      <div className="card wishlist-jar">
        <div className="wishlist-jar-row">
          <div>
            <span className="wishlist-jar-label">
              Budget left (₹{MIN_CHOICE_COST} min per choice • +₹{STEP_COST} to boost)
            </span>
            <strong className="wishlist-jar-count">₹{remaining} / ₹{TOTAL_COINS}</strong>
          </div>
          {spent > 0 && (
            <button
              type="button"
              className="btn btn-ghost wishlist-reset"
              onClick={() => patchChapter('wishlist', { coins: {}, customCoins: 0 })}
            >
              Reset
            </button>
          )}
        </div>
        <div className="wishlist-meter">
          <div className="wishlist-meter-fill" style={{ width: `${spent}%` }} />
        </div>
      </div>

      <div className="wishlist-list">
        {WISHLIST_FACTORS.map((f) => {
          const val = Number(coinsMap[f.id] || 0);
          const isSurprise = (data.realisedAfter || []).includes(f.id);
          return (
            <div key={f.id} className={`card wishlist-row ${val > 0 ? 'is-funded' : ''}`}>
              <div className="wishlist-row-main">
                <span className="wishlist-row-icon">{f.icon}</span>
                <span className="wishlist-row-label">{f.label}</span>
                <span className="wishlist-row-coins">₹{val}</span>
              </div>

              <div className="wishlist-row-actions">
                {val === 0 ? (
                  <button
                    type="button"
                    className="coin-btn is-plus"
                    disabled={remaining < MIN_CHOICE_COST}
                    onClick={() => pickFactor(f.id)}
                  >
                    Pick (₹{MIN_CHOICE_COST})
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      className="coin-btn"
                      onClick={() => stepFactor(f.id, -STEP_COST)}
                    >
                      {val <= MIN_CHOICE_COST ? 'Remove' : `−₹${STEP_COST}`}
                    </button>
                    <button
                      type="button"
                      className="coin-btn is-plus"
                      disabled={remaining < STEP_COST}
                      onClick={() => stepFactor(f.id, STEP_COST)}
                    >
                      +₹{STEP_COST}
                    </button>
                  </>
                )}

                <button
                  type="button"
                  className={`surprise-pill ${isSurprise ? 'is-active' : ''}`}
                  onClick={() => toggleRealisedAfter(f.id)}
                  title="Realised importance only after moving in"
                >
                  💡 Realised after move-in
                </button>
              </div>
            </div>
          );
        })}

        <div className={`card wishlist-row ${customCoins > 0 ? 'is-funded' : ''}`}>
          <div className="wishlist-row-main">
            <span className="wishlist-row-icon">✨</span>
            <input
              type="text"
              className="wishlist-custom-input"
              placeholder="My own factor (optional)..."
              value={data.customLabel || ''}
              onChange={(e) => patchChapter('wishlist', { customLabel: e.target.value })}
            />
            <span className="wishlist-row-coins">₹{customCoins}</span>
          </div>
          <div className="wishlist-row-actions">
            {customCoins === 0 ? (
              <button
                type="button"
                className="coin-btn is-plus"
                disabled={remaining < MIN_CHOICE_COST}
                onClick={pickCustom}
              >
                Pick (₹{MIN_CHOICE_COST})
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="coin-btn"
                  onClick={() => stepCustom(-STEP_COST)}
                >
                  {customCoins <= MIN_CHOICE_COST ? 'Remove' : `−₹${STEP_COST}`}
                </button>
                <button
                  type="button"
                  className="coin-btn is-plus"
                  disabled={remaining < STEP_COST}
                  onClick={() => stepCustom(STEP_COST)}
                >
                  +₹{STEP_COST}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </ActivityShell>
  );
}
