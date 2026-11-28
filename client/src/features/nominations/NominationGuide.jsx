import Icon from '../../components/Icon';
import OrnamentRule from '../../components/OrnamentRule';
import styles from './NominationGuide.module.css';

const GUIDE_POINTS = [
  { icon: 'award', text: 'You can nominate in up to two award categories.' },
  { icon: 'users', text: 'Each person can be nominated once per category by you.' },
  { icon: 'shield', text: 'Nominees aged 8–17 need a parent or guardian’s details.' },
  { icon: 'clock', text: 'Every nomination starts as “Under review” on your dashboard.' },
];

export default function NominationGuide() {
  return (
    <aside className={styles.guide}>
      <h2 className={styles.title}>Before you begin</h2>
      <OrnamentRule align="start" className={styles.rule} />
      <ul className={styles.list}>
        {GUIDE_POINTS.map((point) => (
          <li key={point.text}>
            <span className={styles.icon}>
              <Icon name={point.icon} size={16} />
            </span>
            {point.text}
          </li>
        ))}
      </ul>
    </aside>
  );
}
