import OrnamentRule from './OrnamentRule';
import Wordmark from './Wordmark';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <Wordmark />
        <OrnamentRule />
        <p className={styles.tagline}>
          Celebrating the innovators, volunteers, artists and teachers who made this year
          remarkable.
        </p>
        <p className={styles.fineprint}>OCAI Awards 2026 · Nominations &amp; Management System</p>
      </div>
    </footer>
  );
}
