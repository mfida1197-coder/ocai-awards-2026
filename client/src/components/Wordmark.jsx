import Icon from './Icon';
import styles from './Wordmark.module.css';

export default function Wordmark({ tag, size = 'regular' }) {
  return (
    <span className={`${styles.wordmark} ${styles[size]}`}>
      <span className={styles.medallion}>
        <Icon name="star" size={size === 'large' ? 22 : 16} strokeWidth={1.6} />
      </span>
      <span className={styles.text}>
        OCAI Awards <span className={styles.year}>2026</span>
      </span>
      {tag && <span className={styles.tag}>{tag}</span>}
    </span>
  );
}
