import styles from './AuthCard.module.css';

export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="container">
      <section className={styles.card}>
        <span className={styles.rule} aria-hidden="true" />
        <h1 className={styles.title}>{title}</h1>
        <p className="muted">{subtitle}</p>
        {children}
        <div className={styles.footer}>{footer}</div>
      </section>
    </div>
  );
}
