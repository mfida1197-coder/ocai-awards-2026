import Skeleton from '../../components/Skeleton';
import styles from './HomePage.module.css';

const PLACEHOLDER_CARDS = 6;

export default function AwardGridSkeleton() {
  return (
    <div className={styles.grid} role="status" aria-label="Loading award categories">
      {Array.from({ length: PLACEHOLDER_CARDS }, (_, index) => (
        <div key={index} className={styles.skeletonCard}>
          <Skeleton width={52} height={52} radius="50%" />
          <Skeleton width="70%" height={22} />
          <Skeleton height={12} />
          <Skeleton width="85%" height={12} />
          <Skeleton height={84} radius={8} />
          <Skeleton height={46} radius={8} />
        </div>
      ))}
    </div>
  );
}
