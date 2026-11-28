import StatusBadge from '../../components/StatusBadge';
import { formatAgeGroup } from '../../utils/formatAgeGroup';
import { formatDate } from '../../utils/formatDate';
import DetailList from './DetailList';
import styles from './NominationDetail.module.css';

function profileLinkFor(url) {
  if (!url) {
    return null;
  }
  return (
    <a href={url} target="_blank" rel="noreferrer noopener">
      {url}
    </a>
  );
}

export default function NominationDetail({ nomination }) {
  const nomineeDetails = [
    {
      label: 'Nominating for',
      value: nomination.nominateFor === 'self' ? 'Themselves' : 'Someone else',
    },
    { label: 'Nominee', value: nomination.nomineeName },
    { label: 'Email', value: nomination.nomineeEmail },
    { label: 'Mobile', value: nomination.nomineePhone },
    { label: 'Age group', value: formatAgeGroup(nomination.ageGroup) },
    { label: 'Social profile', value: profileLinkFor(nomination.socialProfileUrl) },
  ];
  const submissionDetails = [
    { label: 'Award', value: nomination.award?.title },
    { label: 'Submitted by', value: nomination.submittedBy?.name },
    { label: 'Their email', value: nomination.submittedBy?.email },
    { label: 'Submitted on', value: formatDate(nomination.createdAt) },
  ];

  return (
    <div>
      <div className={styles.summary}>
        <div>
          <span className={styles.summaryLabel}>Nomination ID</span>
          <span className={`gold-text ${styles.summaryId}`}>{nomination.nominationId}</span>
        </div>
        <StatusBadge status={nomination.status} />
      </div>

      <h3 className={styles.heading}>Nominee</h3>
      <DetailList items={nomineeDetails} />

      {nomination.guardianName && (
        <div className={styles.guardian}>
          <h3 className={styles.heading}>Parent or legal guardian</h3>
          <DetailList
            items={[
              { label: 'Name', value: nomination.guardianName },
              { label: 'Contact', value: nomination.guardianContact },
            ]}
          />
        </div>
      )}

      <h3 className={styles.heading}>Biography</h3>
      <p className={styles.biography}>{nomination.biography}</p>

      <h3 className={styles.heading}>Submission</h3>
      <DetailList items={submissionDetails} />
    </div>
  );
}
