import ErrorState from './ErrorState';
import Spinner from './Spinner';
import styles from './AsyncContent.module.css';

// First load shows a skeleton; later reloads keep the current content on screen and only dim it.
export default function AsyncContent({
  isLoading,
  hasData,
  error,
  onRetry,
  isEmpty,
  empty,
  skeleton,
  children,
}) {
  if (error) {
    return <ErrorState message={error.message} onRetry={onRetry} />;
  }
  if (isLoading && !hasData) {
    return skeleton ?? <Spinner />;
  }

  return (
    <div className={isLoading ? styles.refreshing : styles.ready} aria-busy={isLoading}>
      {isEmpty ? empty : children}
    </div>
  );
}
