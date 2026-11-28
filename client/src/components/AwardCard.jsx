import { Link } from 'react-router-dom';
import styles from './AwardCard.module.css';

export default function AwardCard({ award, note, canNominate = true }) {
  return (
    <article className={styles.card}>
      <span className={styles.icon} aria-hidden="true">
        ★
      </span>
      <h3 className={styles.title}>{award.title}</h3>
      <p className={styles.description}>{award.description}</p>

      <div className={styles.eligibility}>
        <span className={styles.eligibilityLabel}>Eligibility</span>
        <p>{award.eligibilityCriteria}</p>
      </div>

      <div className={styles.footer}>
        {note && <span className={styles.note}>{note}</span>}
        {canNominate ? (
          <Link to={`/nominate/${award._id}`} className="button button-primary">
            Nominate Now
          </Link>
        ) : (
          <button type="button" className="button button-primary" disabled>
            Nominate Now
          </button>
        )}
      </div>
    </article>
  );
}
