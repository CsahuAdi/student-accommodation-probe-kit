import './Chip.css';

export default function Chip({ label, selected, onClick, color = 'blue' }) {
  return (
    <button
      type="button"
      className={`chip chip-${color} ${selected ? 'is-selected' : ''}`}
      onClick={onClick}
      aria-pressed={selected}
    >
      {label}
    </button>
  );
}
