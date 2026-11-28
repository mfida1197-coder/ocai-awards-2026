import { Link } from 'react-router-dom';
import { awardIconFor } from '../utils/awardIcon';
import Icon from './Icon';
import styles from './AwardCard.module.css';

export default function AwardCard({ award, note, canNominate = true }) {
  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <span className={styles.icon}>
          <Icon name={awardIconFor(award.title)} size={24} />
        </span>
        <h3 className={styles.title}>{award.title}</h3>
        <p className={styles.description}>{award.description}</p>
      </div>

      <div className={styles.eligibility}>
        <span className={styles.eligibilityLabel}>Eligibility</span>
        <p>{award.eligibilityCriteria}</p>
      </div>

      <div className={styles.footer}>
        {note && <span className={styles.note}>{note}</span>}
        {canNominate ? (
          <Link to={`/nominate/${award._id}`} className={`button button-primary ${styles.cta}`}>
            Nominate Now
            <Icon name="arrowRight" size={16} />
          </Link>
        ) : (
          <button type="button" className={`button button-primary ${styles.cta}`} disabled>
            Nominate Now
          </button>
        )}
      </div>
    </article>
  );
}
