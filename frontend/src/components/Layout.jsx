import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import styles from './Layout.module.css';

export default function Layout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className={styles.shell}>
      <nav className={styles.nav}>
        <span className={styles.logo}>JobTracker</span>
        <div className={styles.links}>
          <NavLink to="/" end className={({ isActive }) => isActive ? styles.active : ''}>Dashboard</NavLink>
          <NavLink to="/applications" className={({ isActive }) => isActive ? styles.active : ''}>Applications</NavLink>
        </div>
        <div className={styles.user}>
          <span>{user?.name}</span>
          <button onClick={handleLogout} className="btn-ghost">Logout</button>
        </div>
      </nav>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
