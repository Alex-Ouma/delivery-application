import { NavLink, Outlet } from 'react-router-dom';
import { useAuthContext } from '../providers/AuthProvider';
import styles from './DashboardLayout.module.css';

export function DashboardLayout() {
  const { user, logout } = useAuthContext();

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>Delivery Admin</div>
        <nav className={styles.nav}>
          <NavLink to="/" end className={({ isActive }) => (isActive ? styles.active : styles.link)}>
            Dashboard
          </NavLink>
          <NavLink to="/jobs" className={({ isActive }) => (isActive ? styles.active : styles.link)}>
            Jobs
          </NavLink>
          <NavLink to="/riders" className={({ isActive }) => (isActive ? styles.active : styles.link)}>
            Riders
          </NavLink>
          <NavLink to="/reports" className={({ isActive }) => (isActive ? styles.active : styles.link)}>
            Reports
          </NavLink>
        </nav>
      </aside>
      <div className={styles.contentArea}>
        <header className={styles.topbar}>
          <div>
            <div className={styles.topbarLabel}>Logged in as</div>
            <div className={styles.topbarUser}>{user?.name}</div>
          </div>
          <button type="button" className={styles.logoutButton} onClick={logout}>
            Log Out
          </button>
        </header>
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
