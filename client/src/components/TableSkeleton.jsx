import Skeleton from './Skeleton';
import styles from './TableSkeleton.module.css';

const COLUMN_WIDTHS = ['70%', '85%', '60%', '50%', '40%', '55%'];

export default function TableSkeleton({ rows = 5, columns = 5 }) {
  const columnWidths = COLUMN_WIDTHS.slice(0, columns);

  return (
    <div className={styles.skeleton} role="status" aria-label="Loading">
      <div className={styles.header}>
        {columnWidths.map((_, index) => (
          <Skeleton key={index} width="40%" height={10} />
        ))}
      </div>
      {Array.from({ length: rows }, (_, rowIndex) => (
        <div key={rowIndex} className={styles.row}>
          {columnWidths.map((width, index) => (
            <Skeleton key={index} width={width} height={12} />
          ))}
        </div>
      ))}
    </div>
  );
}
