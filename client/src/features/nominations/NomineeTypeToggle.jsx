import styles from './NominationForm.module.css';

const OPTIONS = [
  { value: 'self', label: 'Myself' },
  { value: 'someone', label: 'Someone else' },
];

export default function NomineeTypeToggle({ value, onChange }) {
  return (
    <div className="field">
      <span className="field-label" id="nominate-for-label">
        I am nominating
      </span>
      <div className={styles.segmented} role="radiogroup" aria-labelledby="nominate-for-label">
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={value === option.value}
            className={value === option.value ? styles.segmentActive : styles.segment}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
