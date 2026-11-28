import styles from './DetailList.module.css';

// items: [{ label, value }]; empty values are skipped so optional fields don't leave gaps.
export default function DetailList({ items }) {
  return (
    <dl className={styles.list}>
      {items
        .filter((item) => item.value)
        .map((item) => (
          <div key={item.label} className={styles.row}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
    </dl>
  );
}
