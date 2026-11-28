import { useCallback, useState } from 'react';
import { getAllNominations, reviewNomination } from '../../api/nominations';
import { useApiRequest } from '../../hooks/useApiRequest';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { usePageTitle } from '../../hooks/usePageTitle';
import { NOMINATION_STATUSES } from '../../utils/constants';
import { formatDate } from '../../utils/formatDate';
import Alert from '../../components/Alert';
import AsyncContent from '../../components/AsyncContent';
import DataTable from '../../components/DataTable';
import Drawer from '../../components/Drawer';
import EmptyState from '../../components/EmptyState';
import SearchInput from '../../components/SearchInput';
import StatusBadge from '../../components/StatusBadge';
import TableSkeleton from '../../components/TableSkeleton';
import NominationDetail from './NominationDetail';
import ReviewForm from './ReviewForm';
import { useAwardOptions } from './useAwardOptions';

const NOMINATIONS_PER_PAGE = 10;

const columns = [
  {
    key: 'nominationId',
    header: 'Nomination ID',
    render: (nomination) => <span className="nomination-id">{nomination.nominationId}</span>,
  },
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
  { key: 'award', header: 'Award', render: (nomination) => nomination.award?.title },
  {
    key: 'submittedBy',
    header: 'Submitted by',
    render: (nomination) => nomination.submittedBy?.name,
  },
  {
    key: 'submitted',
    header: 'Date',
    render: (nomination) => <span className="cell-nowrap">{formatDate(nomination.createdAt)}</span>,
  },
  {
    key: 'status',
    header: 'Status',
    render: (nomination) => <StatusBadge status={nomination.status} />,
  },
];

export default function NominationsPage() {
  usePageTitle('Nominations');
  const awardOptions = useAwardOptions();
  const [filters, setFilters] = useState({ search: '', status: '', award: '' });
  const [page, setPage] = useState(1);
  const [selectedNomination, setSelectedNomination] = useState(null);
  const [reviewError, setReviewError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const debouncedSearch = useDebouncedValue(filters.search);

  const fetchNominations = useCallback(
    () =>
      getAllNominations({
        search: debouncedSearch,
        status: filters.status || undefined,
        award: filters.award || undefined,
        page,
        limit: NOMINATIONS_PER_PAGE,
      }),
    [debouncedSearch, filters.status, filters.award, page],
  );
  const { data, error, isLoading, reload } = useApiRequest(fetchNominations);

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
    setPage(1);
  }

  function openNomination(nomination) {
    setReviewError('');
    setSuccessMessage('');
    setSelectedNomination(nomination);
  }

  const closeDrawer = useCallback(() => setSelectedNomination(null), []);

  async function handleReview(decision) {
    setIsSaving(true);
    setReviewError('');
    try {
      const updated = await reviewNomination(selectedNomination._id, decision);
      setSuccessMessage(`${updated.nominationId} marked as ${updated.status}.`);
      setSelectedNomination(null);
      reload();
    } catch (saveError) {
      setReviewError(saveError.message);
    } finally {
      setIsSaving(false);
    }
  }

  const hasFilters = Boolean(debouncedSearch || filters.status || filters.award);

  return (
    <>
      <div className="page-header">
        <div>
          <span className="eyebrow">Review</span>
          <h1>Nominations</h1>
          <p>Open a nomination to read the full details and accept or reject it.</p>
        </div>
      </div>

      {successMessage && <Alert tone="success">{successMessage}</Alert>}

      <div className="card">
        <div className="toolbar">
          <SearchInput
            id="nomination-search"
            label="Search nominations"
            placeholder="Search nominee, email or ID…"
            value={filters.search}
            onChange={(value) => updateFilter('search', value)}
          />
          <div className="field">
            <label htmlFor="status-filter" className="visually-hidden">
              Filter by status
            </label>
            <select
              id="status-filter"
              className="select"
              value={filters.status}
              onChange={(event) => updateFilter('status', event.target.value)}
            >
              <option value="">All statuses</option>
              {NOMINATION_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="award-filter" className="visually-hidden">
              Filter by category
            </label>
            <select
              id="award-filter"
              className="select"
              value={filters.award}
              onChange={(event) => updateFilter('award', event.target.value)}
            >
              <option value="">All categories</option>
              {awardOptions.map((award) => (
                <option key={award._id} value={award._id}>
                  {award.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <AsyncContent
          isLoading={isLoading}
          hasData={Boolean(data)}
          skeleton={<TableSkeleton columns={6} />}
          error={error}
          onRetry={reload}
          isEmpty={data?.items.length === 0}
          empty={
            <EmptyState
              icon={hasFilters ? 'search' : 'inbox'}
              title={hasFilters ? 'No nominations match these filters' : 'No nominations yet'}
              message={
                hasFilters
                  ? 'Try clearing the search or choosing a different status or category.'
                  : 'Nominations will appear here as soon as members submit them.'
              }
            />
          }
        >
          <DataTable
            columns={columns}
            rows={data?.items ?? []}
            getRowKey={(nomination) => nomination._id}
            onRowClick={openNomination}
            pagination={data?.pagination}
            onPageChange={setPage}
          />
        </AsyncContent>
      </div>

      <Drawer
        isOpen={Boolean(selectedNomination)}
        title={selectedNomination?.nomineeName ?? ''}
        onClose={closeDrawer}
      >
        {selectedNomination && (
          <>
            <NominationDetail nomination={selectedNomination} />
            <ReviewForm
              key={selectedNomination._id}
              nomination={selectedNomination}
              isSaving={isSaving}
              error={reviewError}
              onReview={handleReview}
            />
          </>
        )}
      </Drawer>
    </>
  );
}
