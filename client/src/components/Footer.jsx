import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.brand}>OCAI Awards 2026</span>
        <span>Celebrating the people who made this year remarkable.</span>
      </div>
    </footer>
  );
}
