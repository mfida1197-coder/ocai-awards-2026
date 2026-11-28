import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import OrnamentRule from '../../components/OrnamentRule';
import styles from './NominationSuccess.module.css';

export default function NominationSuccess({ nomination }) {
  return (
    <section className={styles.panel} aria-live="polite">
      <span className={styles.seal}>
        <Icon name="check" size={28} strokeWidth={2} />
      </span>
      <p className={styles.eyebrow}>Nomination received</p>
      <h1 className={styles.title}>
        Thank you — your nomination is <span className="display-italic">in</span>.
      </h1>
      <OrnamentRule />

      <p className={styles.idLabel}>Your nomination ID</p>
      <p className={`gold-text ${styles.nominationId}`}>{nomination.nominationId}</p>
      <p className={styles.keepSafe}>
        Keep it safe — you’ll need it if you contact the awards team.
      </p>

      <dl className={styles.summary}>
        <div>
          <dt>Nominee</dt>
          <dd>{nomination.nomineeName}</dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd>{nomination.award.title}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>Under review</dd>
        </div>
      </dl>

      <div className={styles.actions}>
        <Link to="/my-nominations" className="button button-gold">
          View my nominations
        </Link>
        <Link to="/" className="button button-ghost-light">
          Back to the awards
        </Link>
      </div>
    </section>
  );
}
