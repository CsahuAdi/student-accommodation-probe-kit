import './OptionRow.css';

export default function OptionRow({ options, value, onChange, size = 'md' }) {
  return (
    <div className={`option-row option-row-${size}`}>
      {options.map((opt) => (
        <button
          type="button"
          key={opt.id}
          className={`option-btn option-${opt.color || 'blue'} ${value === opt.id ? 'is-selected' : ''}`}
          onClick={() => onChange(opt.id)}
          aria-pressed={value === opt.id}
        >
          <span className="option-emoji">{opt.icon}</span>
          <span className="option-label">{opt.label}</span>
        </button>
      ))}
    </div>
  );
}
