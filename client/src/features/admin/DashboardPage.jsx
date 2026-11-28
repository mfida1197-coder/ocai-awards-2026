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
import DashboardSkeleton from './DashboardSkeleton';
import styles from './DashboardPage.module.css';

const recentColumns = [
  {
    key: 'nominationId',
    header: 'Nomination ID',
    render: (nomination) => <span className="nomination-id">{nomination.nominationId}</span>,
  },
  {
    key: 'nominee',
    header: 'Nominee',
    render: (nomination) => <span className="cell-primary">{nomination.nomineeName}</span>,
  },
  { key: 'award', header: 'Award', render: (nomination) => nomination.award?.title },
  {
    key: 'submitted',
    header: 'Submitted',
    render: (nomination) => <span className="cell-nowrap">{formatDate(nomination.createdAt)}</span>,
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
          <span className="eyebrow">Awards team</span>
          <h1>Dashboard</h1>
          <p>How OCAI Awards 2026 nominations are going.</p>
        </div>
      </div>

      <AsyncContent
        isLoading={isLoading}
        hasData={Boolean(stats)}
        skeleton={<DashboardSkeleton />}
        error={error}
        onRetry={reload}
      >
        {stats && (
          <>
            <div className={styles.stats}>
              <StatCard label="Registered users" value={stats.totalUsers} icon="users" />
              <StatCard label="Total nominations" value={stats.totalNominations} icon="inbox" />
              <StatCard
                label="Pending"
                value={stats.pendingNominations}
                tone="pending"
                icon="clock"
              />
              <StatCard
                label="Accepted"
                value={stats.acceptedNominations}
                tone="accepted"
                icon="check"
              />
              <StatCard
                label="Rejected"
                value={stats.rejectedNominations}
                tone="rejected"
                icon="close"
              />
            </div>

            <section className="card">
              <div className={styles.sectionHeader}>
                <div>
                  <h2>Recent nominations</h2>
                  <p className="muted">The five most recent submissions across every category.</p>
                </div>
                <Link to="/admin/nominations" className="button button-secondary button-small">
                  Review all nominations
                </Link>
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
