import OrnamentRule from '../../components/OrnamentRule';
import Wordmark from '../../components/Wordmark';
import styles from './AuthLayout.module.css';

export default function AuthLayout({ eyebrow, title, subtitle, children, footer }) {
  return (
    <div className={styles.layout}>
      <aside className={styles.brandPanel}>
        <span className={styles.watermark} aria-hidden="true">
          A
        </span>
        <div className={styles.brandContent}>
          <Wordmark size="large" />
          <OrnamentRule align="start" className={styles.rule} />
          <p className={styles.quote}>
            An evening for the people who quietly make their communities <em>better</em>.
          </p>
          <ul className={styles.facts}>
            <li>Nominate yourself or someone you admire</li>
            <li>Up to two award categories per member</li>
            <li>Follow every nomination from your dashboard</li>
          </ul>
        </div>
      </aside>

      <section className={styles.formPanel}>
        <div className={styles.formInner}>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
          {children}
          <div className={styles.footer}>{footer}</div>
        </div>
      </section>
    </div>
  );
}
