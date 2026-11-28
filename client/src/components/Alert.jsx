import Icon from './Icon';
import styles from './Alert.module.css';

const TONE_ICONS = { error: 'alert', success: 'check' };

export default function Alert({ tone = 'error', children }) {
  return (
    <div className={`${styles.alert} ${styles[tone]}`} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon name={TONE_ICONS[tone]} size={18} />
      <div>{children}</div>
    </div>
  );
}
