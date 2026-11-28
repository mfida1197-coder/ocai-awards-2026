import styles from './OrnamentRule.module.css';

// The gold rule with a small diamond in the middle, used wherever the design marks a "ceremonial" moment.
export default function OrnamentRule({ align = 'center', className = '' }) {
  return (
    <span className={`${styles.rule} ${styles[align]} ${className}`} aria-hidden="true">
      <span className={styles.line} />
      <span className={styles.diamond} />
      <span className={styles.line} />
    </span>
  );
}
