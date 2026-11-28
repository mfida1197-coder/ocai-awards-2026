import styles from './StatCard.module.css';

export default function StatCard({ label, value, tone = 'default' }) {
  return (
    <div className={`${styles.statCard} ${styles[tone]}`}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
}
