import { Link } from 'react-router-dom';
import OrnamentRule from '../../components/OrnamentRule';
import HeroEmblem from './HeroEmblem';
import styles from './Hero.module.css';

export default function Hero({ categoryCount }) {
  const categoryLabel = categoryCount ? `${categoryCount} award categories` : 'Award categories';

  return (
    <section className={styles.hero}>
      <span className={styles.watermark} aria-hidden="true">
        A
      </span>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>The 2026 season · Nominations are open</p>
          <h1 className={styles.title}>
            OCAI Awards <span className="gold-text display-italic">2026</span>
          </h1>
          <OrnamentRule align="start" className={styles.rule} />
          <p className={styles.intro}>
            Every year we honour the innovators, volunteers, artists and teachers who quietly make
            their communities better. Put forward someone who deserves to be recognised — or
            nominate yourself.
          </p>
          <div className={styles.actions}>
            <a href="#categories" className="button button-gold">
              Browse the categories
            </a>
            <Link to="/my-nominations" className="button button-ghost-light">
              Track my nominations
            </Link>
          </div>
        </div>
        <div className={styles.visual}>
          <HeroEmblem />
        </div>
      </div>

      <div className={`container ${styles.stripWrapper}`}>
        <ul className={styles.strip}>
          <li>
            <strong>{categoryLabel}</strong>
          </li>
          <li>
            <strong>Up to two</strong> categories per member
          </li>
          <li>
            <strong>Winners</strong> announced in 2026
          </li>
        </ul>
      </div>
    </section>
  );
}
