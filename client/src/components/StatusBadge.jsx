import styles from './StatusBadge.module.css';

// Nominators see gentler wording than the admin team (DESIGN.md §6).
const USER_LABELS = {
  Pending: 'Under review',
  Accepted: 'Accepted',
  Rejected: 'Not decided this time',
};

export default function StatusBadge({ status, audience = 'admin' }) {
  const label = audience === 'user' ? USER_LABELS[status] : status;
  return (
    <span className={`${styles.badge} ${styles[status.toLowerCase()]}`}>
      <span className={styles.dot} aria-hidden="true" />
      {label}
    </span>
  );
}
