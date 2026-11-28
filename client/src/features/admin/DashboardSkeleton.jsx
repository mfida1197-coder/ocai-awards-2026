import Skeleton from '../../components/Skeleton';
import TableSkeleton from '../../components/TableSkeleton';
import styles from './DashboardPage.module.css';

const STAT_CARDS = 5;

export default function DashboardSkeleton() {
  return (
    <div role="status" aria-label="Loading dashboard">
      <div className={styles.stats}>
        {Array.from({ length: STAT_CARDS }, (_, index) => (
          <div key={index} className={styles.skeletonStat}>
            <Skeleton width={36} height={36} radius="50%" />
            <Skeleton width="40%" height={40} />
            <Skeleton width="70%" height={10} />
          </div>
        ))}
      </div>
      <div className="card">
        <TableSkeleton columns={5} />
      </div>
    </div>
  );
}
