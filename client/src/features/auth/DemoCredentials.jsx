import styles from './AuthCard.module.css';

// Seeded accounts from server/seed/seedData.js, shown so reviewers can try both roles quickly.
export default function DemoCredentials() {
  return (
    <aside className={styles.demoHint} aria-label="Demo accounts">
      <p>
        <strong>Demo accounts</strong>
      </p>
      <p>
        Admin: <code>admin@ocai.example.com</code> / <code>Admin@2026</code>
      </p>
      <p>
        Member: <code>ayesha@ocai.example.com</code> / <code>Member@2026</code>
      </p>
    </aside>
  );
}
