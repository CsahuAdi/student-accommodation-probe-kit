import './StickyNote.css';

const ROTATIONS = [-3, 2, -1.5, 3, -2.5, 1.5, -1, 2.5];

export default function StickyNote({ color = 'yellow', rotateIndex = 0, tape = true, className = '', children }) {
  const rotation = ROTATIONS[rotateIndex % ROTATIONS.length];
  return (
    <div
      className={`sticky-note sticky-${color} ${className}`}
      style={{ '--rotate': `${rotation}deg` }}
    >
      {tape && <span className="sticky-tape" aria-hidden="true" />}
      {children}
    </div>
  );
}
