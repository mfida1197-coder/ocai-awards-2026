import Spinner from './Spinner';
import ErrorState from './ErrorState';

// Gives every data screen the same loading → error → empty → content sequence.
export default function AsyncContent({ isLoading, error, onRetry, isEmpty, empty, children }) {
  if (isLoading) {
    return <Spinner />;
  }
  if (error) {
    return <ErrorState message={error.message} onRetry={onRetry} />;
  }
  if (isEmpty) {
    return empty;
  }
  return children;
}
