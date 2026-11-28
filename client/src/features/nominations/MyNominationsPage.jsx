import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyNominations } from '../../api/nominations';
import { useApiRequest } from '../../hooks/useApiRequest';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { usePageTitle } from '../../hooks/usePageTitle';
import { formatDate } from '../../utils/formatDate';
import AsyncContent from '../../components/AsyncContent';
import DataTable from '../../components/DataTable';
import EmptyState from '../../components/EmptyState';
import SearchInput from '../../components/SearchInput';
import TableSkeleton from '../../components/TableSkeleton';
import StatusBadge from '../../components/StatusBadge';
import styles from './MyNominationsPage.module.css';

const NOMINATIONS_PER_PAGE = 10;

const columns = [
  {
    key: 'nominationId',
    header: 'Nomination ID',
    render: (nomination) => <span className="nomination-id">{nomination.nominationId}</span>,
  },
  { key: 'award', header: 'Award', render: (nomination) => nomination.award?.title },
  {
    key: 'nominee',
    header: 'Nominee',
    render: (nomination) => (
      <>
        <span className="cell-primary">{nomination.nomineeName}</span>
        <span className="cell-secondary">{nomination.nomineeEmail}</span>
      </>
    ),
  },
  {
    key: 'submitted',
    header: 'Submitted',
    render: (nomination) => <span className="cell-nowrap">{formatDate(nomination.createdAt)}</span>,
  },
  {
    key: 'status',
    header: 'Status',
    render: (nomination) => (
      <div className={styles.status}>
        <StatusBadge status={nomination.status} audience="user" />
        {nomination.adminRemarks && <p className={styles.remarks}>{nomination.adminRemarks}</p>}
      </div>
    ),
  },
];

export default function MyNominationsPage() {
  usePageTitle('My nominations');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebouncedValue(search);

  const fetchMyNominations = useCallback(
    () => getMyNominations({ search: debouncedSearch, page, limit: NOMINATIONS_PER_PAGE }),
    [debouncedSearch, page],
  );
  const { data, error, isLoading, reload } = useApiRequest(fetchMyNominations);

  function handleSearchChange(value) {
    setSearch(value);
    setPage(1);
  }

  const hasNoNominationsAtAll = data?.pagination.total === 0 && !debouncedSearch;

  return (
    <div className="container page-body">
      <div className="page-header">
        <div>
          <span className="eyebrow">Your dashboard</span>
          <h1>My nominations</h1>
          <p>Where each of your nominations stands, and any notes from the awards team.</p>
        </div>
        <Link to="/" className="button button-primary">
          Nominate someone
        </Link>
      </div>

      <div className="card">
        {!hasNoNominationsAtAll && (
          <div className="toolbar">
            <SearchInput
              id="my-nominations-search"
              label="Search my nominations"
              placeholder="Search by nominee or nomination ID…"
              value={search}
              onChange={handleSearchChange}
            />
          </div>
        )}

        <AsyncContent
          isLoading={isLoading}
          hasData={Boolean(data)}
          skeleton={<TableSkeleton columns={5} />}
          error={error}
          onRetry={reload}
          isEmpty={data?.items.length === 0}
          empty={
            hasNoNominationsAtAll ? (
              <EmptyState
                title="You haven't nominated anyone yet"
                message="Browse the award categories and put forward someone who deserves it."
                action={
                  <Link to="/" className="button button-primary">
                    Browse award categories
                  </Link>
                }
              />
            ) : (
              <EmptyState
                icon="search"
                title="No nominations match your search"
                message="Try a nominee name or a nomination ID."
              />
            )
          }
        >
          <DataTable
            columns={columns}
            rows={data?.items ?? []}
            getRowKey={(nomination) => nomination._id}
            pagination={data?.pagination}
            onPageChange={setPage}
          />
        </AsyncContent>
      </div>
    </div>
  );
}
