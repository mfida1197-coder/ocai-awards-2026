import Icon from './Icon';
import styles from './StatCard.module.css';

export default function StatCard({ label, value, icon, tone = 'default' }) {
  return (
    <div className={`${styles.statCard} ${styles[tone]}`}>
      <span className={styles.icon}>
        <Icon name={icon} size={18} />
      </span>
      <span className={styles.value}>{value}</span>
      <span className={styles.label}>
        <span className={styles.accent} aria-hidden="true" />
        {label}
      </span>
    </div>
  );
}
