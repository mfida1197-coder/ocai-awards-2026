import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../../api/admin';
import { useApiRequest } from '../../hooks/useApiRequest';
import { usePageTitle } from '../../hooks/usePageTitle';
import { formatDate } from '../../utils/formatDate';
import AsyncContent from '../../components/AsyncContent';
import DataTable from '../../components/DataTable';
import EmptyState from '../../components/EmptyState';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';
import styles from './DashboardPage.module.css';

const recentColumns = [
  {
    key: 'nominationId',
    header: 'Nomination ID',
    render: (nomination) => <span className="nomination-id">{nomination.nominationId}</span>,
  },
  { key: 'nominee', header: 'Nominee', render: (nomination) => nomination.nomineeName },
  { key: 'award', header: 'Award', render: (nomination) => nomination.award?.title },
  {
    key: 'submitted',
    header: 'Submitted',
    render: (nomination) => formatDate(nomination.createdAt),
  },
  {
    key: 'status',
    header: 'Status',
    render: (nomination) => <StatusBadge status={nomination.status} />,
  },
];

export default function DashboardPage() {
  usePageTitle('Admin dashboard');
  const fetchStats = useCallback(() => getDashboardStats(), []);
  const { data: stats, error, isLoading, reload } = useApiRequest(fetchStats);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>How OCAI Awards 2026 nominations are going.</p>
        </div>
      </div>

      <AsyncContent isLoading={isLoading} error={error} onRetry={reload}>
        {stats && (
          <>
            <div className={styles.stats}>
              <StatCard label="Registered users" value={stats.totalUsers} />
              <StatCard label="Total nominations" value={stats.totalNominations} />
              <StatCard label="Pending" value={stats.pendingNominations} tone="pending" />
              <StatCard label="Accepted" value={stats.acceptedNominations} tone="accepted" />
              <StatCard label="Rejected" value={stats.rejectedNominations} tone="rejected" />
            </div>

            <section className="card">
              <div className="page-header">
                <h2>Recent nominations</h2>
                <Link to="/admin/nominations">Review all nominations</Link>
              </div>
              {stats.recentNominations.length === 0 ? (
                <EmptyState
                  title="No nominations yet"
                  message="New nominations will appear here as soon as they are submitted."
                />
              ) : (
                <DataTable
                  columns={recentColumns}
                  rows={stats.recentNominations}
                  getRowKey={(nomination) => nomination._id}
                />
              )}
            </section>
          </>
        )}
      </AsyncContent>
    </>
  );
}
