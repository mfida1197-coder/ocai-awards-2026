import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import Wordmark from './Wordmark';
import styles from './Navbar.module.css';

function navLinkClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleLogout() {
    logout();
    closeMenu();
    navigate('/');
  }

  return (
    <header className={styles.navbar}>
      <div className={`container ${styles.inner}`}>
        <Link
          to="/"
          className={styles.brand}
          onClick={closeMenu}
          aria-label="OCAI Awards 2026 home"
        >
          <Wordmark />
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          Menu
        </button>

        <nav
          id="main-navigation"
          className={`${styles.links} ${isMenuOpen ? styles.open : ''}`}
          aria-label="Main"
        >
          <NavLink to="/" end className={navLinkClass} onClick={closeMenu}>
            Awards
          </NavLink>
          {user && (
            <NavLink to="/my-nominations" className={navLinkClass} onClick={closeMenu}>
              My Nominations
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" className={navLinkClass} onClick={closeMenu}>
              Admin
            </NavLink>
          )}
          {user ? (
            <div className={styles.account}>
              <span className={styles.userName}>
                <span className={styles.avatar} aria-hidden="true">
                  {user.name.charAt(0)}
                </span>
                {user.name}
              </span>
              <button
                type="button"
                className="button button-ghost-light button-small"
                onClick={handleLogout}
              >
                Log out
              </button>
            </div>
          ) : (
            <div className={styles.account}>
              <NavLink to="/login" className={navLinkClass} onClick={closeMenu}>
                Log in
              </NavLink>
              <Link to="/register" className="button button-gold button-small" onClick={closeMenu}>
                Register
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
