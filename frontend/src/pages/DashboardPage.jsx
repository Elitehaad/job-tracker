import { useQuery } from '@tanstack/react-query';
import { getStats, getApplications } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import styles from './DashboardPage.module.css';

const STATUS_ORDER = ['APPLIED', 'PHONE_SCREEN', 'INTERVIEW', 'OFFER', 'REJECTED', 'WITHDRAWN'];

export default function DashboardPage() {
  const { data: stats = {} } = useQuery({ queryKey: ['stats'], queryFn: getStats });
  const { data: recent = [] } = useQuery({
    queryKey: ['applications', { limit: 5 }],
    queryFn: () => getApplications(),
  });

  const total = Object.values(stats).reduce((a, b) => a + b, 0);

  return (
    <div data-cy="dashboard">
      <h2 className={styles.heading}>Dashboard</h2>

      <div className={styles.statsGrid}>
        <div className={styles.statCard} data-cy="stat-total">
          <span className={styles.statNum}>{total}</span>
          <span className={styles.statLabel}>Total Applications</span>
        </div>
        {STATUS_ORDER.map((s) => (
          <div key={s} className={styles.statCard} data-cy={`stat-${s}`}>
            <span className={styles.statNum}>{stats[s] || 0}</span>
            <span className={styles.statLabel}>{s.replace('_', ' ')}</span>
          </div>
        ))}
      </div>

      <h3 className={styles.subheading}>Recent Applications</h3>
      <div className={styles.list}>
        {recent.slice(0, 5).map((app) => (
          <div key={app.id} className={styles.listItem}>
            <div>
              <p className={styles.company}>{app.company}</p>
              <p className={styles.role}>{app.role}</p>
            </div>
            <StatusBadge status={app.status} />
          </div>
        ))}
        {recent.length === 0 && <p className={styles.empty}>No applications yet. Add your first one!</p>}
      </div>
    </div>
  );
}
