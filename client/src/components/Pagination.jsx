import Icon from './Icon';
import styles from './Pagination.module.css';

export default function Pagination({ page, totalPages, total, limit, onPageChange }) {
  if (totalPages <= 1) {
    return null;
  }

  const firstItem = (page - 1) * limit + 1;
  const lastItem = Math.min(page * limit, total);

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <span className={styles.summary}>
        Showing <strong>{firstItem}</strong>–<strong>{lastItem}</strong> of <strong>{total}</strong>
      </span>
      <div className={styles.controls}>
        <button
          type="button"
          className="button button-secondary button-small"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <Icon name="chevronLeft" size={16} />
          Previous
        </button>
        <span className={styles.pageNumber}>
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          className="button button-secondary button-small"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
          <Icon name="chevronRight" size={16} />
        </button>
      </div>
    </nav>
  );
}
