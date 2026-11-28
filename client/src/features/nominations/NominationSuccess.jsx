import { Link } from 'react-router-dom';
import styles from './NominationSuccess.module.css';

export default function NominationSuccess({ nomination }) {
  return (
    <section className={styles.panel} aria-live="polite">
      <p className={styles.eyebrow}>Nomination received</p>
      <h1 className={styles.title}>Thank you — your nomination is in.</h1>
      <p>Keep this ID safe. You will need it if you contact the awards team.</p>

      <p className={styles.nominationId}>{nomination.nominationId}</p>

      <p className={styles.summary}>
        {nomination.nomineeName} · {nomination.award.title}
      </p>
      <p className={styles.summary}>
        Status: Under review. We&apos;ll update it on your My Nominations page.
      </p>

      <div className={styles.actions}>
        <Link to="/my-nominations" className="button button-gold">
          View my nominations
        </Link>
        <Link to="/" className={styles.secondaryLink}>
          Back to the awards
        </Link>
      </div>
    </section>
  );
}
