import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import Icon from '../../components/Icon';
import Wordmark from '../../components/Wordmark';
import styles from './AdminLayout.module.css';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Dashboard', icon: 'grid', end: true },
  { to: '/admin/nominations', label: 'Nominations', icon: 'inbox' },
  { to: '/admin/awards', label: 'Awards', icon: 'award' },
  { to: '/admin/users', label: 'Users', icon: 'users' },
];

function sidebarLinkClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <Link to="/admin" className={styles.brand} aria-label="Admin dashboard">
          <Wordmark tag="Admin" size="compact" />
        </Link>
        <nav className={styles.nav} aria-label="Admin">
          <span className={styles.navLabel}>Manage</span>
          {ADMIN_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={sidebarLinkClass}>
              <Icon name={link.icon} size={18} />
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className={styles.account}>
          <span className={styles.avatar} aria-hidden="true">
            {user.name.charAt(0)}
          </span>
          <div className={styles.accountText}>
            <span className={styles.userName}>{user.name}</span>
            <span className={styles.accountLinks}>
              <Link to="/">View site</Link>
              <button type="button" onClick={handleLogout}>
                Log out
              </button>
            </span>
          </div>
        </div>
      </aside>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
