import StatusBadge from '../../components/StatusBadge';
import { formatDate } from '../../utils/formatDate';
import styles from './UserNominationsList.module.css';

export default function UserNominationsList({ nominations }) {
  return (
    <ul className={styles.list}>
      {nominations.map((nomination) => (
        <li key={nomination._id} className={styles.item}>
          <div className={styles.heading}>
            <span className="nomination-id">{nomination.nominationId}</span>
            <StatusBadge status={nomination.status} />
          </div>
          <div className={styles.nominee}>{nomination.nomineeName}</div>
          <div className="muted">
            {nomination.award?.title} · {formatDate(nomination.createdAt)}
          </div>
          {nomination.adminRemarks && <p className={styles.remarks}>{nomination.adminRemarks}</p>}
        </li>
      ))}
    </ul>
  );
}
