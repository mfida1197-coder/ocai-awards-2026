import Icon from './Icon';
import styles from './ErrorState.module.css';

export default function ErrorState({ message, onRetry }) {
  return (
    <div className={styles.errorState} role="alert">
      <span className={styles.icon}>
        <Icon name="alert" size={26} />
      </span>
      <h3 className={styles.title}>We couldn&apos;t load this</h3>
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <button type="button" className="button button-secondary" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
