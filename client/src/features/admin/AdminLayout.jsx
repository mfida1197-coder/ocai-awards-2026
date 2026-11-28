import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import styles from './AdminLayout.module.css';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/nominations', label: 'Nominations' },
  { to: '/admin/awards', label: 'Awards' },
  { to: '/admin/users', label: 'Users' },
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
        <Link to="/admin" className={styles.brand}>
          <span className={styles.star} aria-hidden="true">
            ★
          </span>
          OCAI Admin
        </Link>
        <nav className={styles.nav} aria-label="Admin">
          {ADMIN_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={sidebarLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className={styles.account}>
          <span className={styles.userName}>{user.name}</span>
          <Link to="/" className={styles.siteLink}>
            View public site
          </Link>
          <button type="button" className={styles.logout} onClick={handleLogout}>
            Log out
          </button>
        </div>
      </aside>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
