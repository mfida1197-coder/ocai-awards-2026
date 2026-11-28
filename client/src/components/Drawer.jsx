import { useEffect, useRef } from 'react';
import { useEscapeKey } from '../hooks/useEscapeKey';
import Icon from './Icon';
import styles from './Drawer.module.css';

export default function Drawer({ isOpen, title, onClose, children }) {
  const panelRef = useRef(null);
  useEscapeKey(onClose, isOpen);

  useEffect(() => {
    if (isOpen) {
      panelRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className={styles.backdrop} onMouseDown={onClose}>
      <aside
        ref={panelRef}
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        tabIndex={-1}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <h2 id="drawer-title">{title}</h2>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
            <Icon name="close" size={18} />
          </button>
        </header>
        <div className={styles.body}>{children}</div>
      </aside>
    </div>
  );
}
