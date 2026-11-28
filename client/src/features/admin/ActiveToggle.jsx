import styles from './ActiveToggle.module.css';

export default function ActiveToggle({ isActive, isDisabled, label, onToggle }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isActive}
      aria-label={label}
      className={`${styles.toggle} ${isActive ? styles.on : ''}`}
      disabled={isDisabled}
      onClick={onToggle}
    >
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb} />
      </span>
      <span>{isActive ? 'Active' : 'Inactive'}</span>
    </button>
  );
}
