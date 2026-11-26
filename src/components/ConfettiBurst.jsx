import { useMemo } from 'react';
import { motion } from 'framer-motion';
import './ConfettiBurst.css';

const EMOJI = ['🎉', '✨', '🏠', '🎈', '💛', '🌟'];

function seeded(seed) {
  const x = Math.sin(seed * 999) * 10000;
  return x - Math.floor(x);
}

export default function ConfettiBurst({ count = 24 }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: seeded(i + 1) * 100,
        delay: seeded(i + 20) * 0.6,
        duration: 2.2 + seeded(i + 40) * 1.4,
        emoji: EMOJI[i % EMOJI.length],
        drift: (seeded(i + 60) - 0.5) * 80,
        rotate: seeded(i + 80) * 360,
      })),
    [count]
  );

  return (
    <div className="confetti-burst" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="confetti-piece"
          style={{ left: `${p.left}%` }}
          initial={{ y: -30, opacity: 0, rotate: 0, x: 0 }}
          animate={{ y: 340, opacity: [0, 1, 1, 0], rotate: p.rotate, x: p.drift }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
        >
          {p.emoji}
        </motion.span>
      ))}
    </div>
  );
}
