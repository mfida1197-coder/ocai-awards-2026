import Icon from './Icon';
import styles from './SearchInput.module.css';

export default function SearchInput({ id, label, value, onChange, placeholder }) {
  return (
    <div className={`field ${styles.search}`}>
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <Icon name="search" size={18} className={styles.icon} />
      <input
        id={id}
        type="search"
        className={`input ${styles.input}`}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
