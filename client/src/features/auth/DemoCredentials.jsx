import styles from './DemoCredentials.module.css';

// Seeded accounts from server/seed/seedData.js, shown so reviewers can try both roles quickly.
const DEMO_ACCOUNTS = [
  { role: 'Admin', email: 'admin@ocai.example.com', password: 'Admin@2026' },
  { role: 'Member', email: 'ayesha@ocai.example.com', password: 'Member@2026' },
];

export default function DemoCredentials({ onSelect }) {
  return (
    <aside className={styles.box} aria-label="Demo accounts">
      <div className={styles.heading}>
        <span>Demo accounts</span>
        <span className={styles.hint}>Click one to fill the form</span>
      </div>
      <ul className={styles.list}>
        {DEMO_ACCOUNTS.map((account) => (
          <li key={account.email}>
            <button type="button" className={styles.account} onClick={() => onSelect(account)}>
              <span className={styles.role}>{account.role}</span>
              <span className={styles.values}>
                <code>{account.email}</code>
                <code>{account.password}</code>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
