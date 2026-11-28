import { useCallback, useState } from 'react';
import { createAward, getAwards, updateAward } from '../../api/awards';
import { useApiRequest } from '../../hooks/useApiRequest';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { usePageTitle } from '../../hooks/usePageTitle';
import Alert from '../../components/Alert';
import AsyncContent from '../../components/AsyncContent';
import DataTable from '../../components/DataTable';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import Icon from '../../components/Icon';
import SearchInput from '../../components/SearchInput';
import TableSkeleton from '../../components/TableSkeleton';
import { awardIconFor } from '../../utils/awardIcon';
import ActiveToggle from './ActiveToggle';
import AwardForm from './AwardForm';
import styles from './AwardsPage.module.css';

const AWARDS_PER_PAGE = 10;
const CLOSED_EDITOR = { isOpen: false, award: null };

export default function AwardsPage() {
  usePageTitle('Award categories');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);
  const [editor, setEditor] = useState(CLOSED_EDITOR);
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [togglingAwardId, setTogglingAwardId] = useState(null);
  const [pageMessage, setPageMessage] = useState({ tone: 'success', text: '' });
  const debouncedSearch = useDebouncedValue(search);

  const fetchAwards = useCallback(
    () => getAwards({ search: debouncedSearch, status, page, limit: AWARDS_PER_PAGE }),
    [debouncedSearch, status, page],
  );
  const { data, error, isLoading, reload } = useApiRequest(fetchAwards);

  function openEditor(award) {
    setFormError('');
    setEditor({ isOpen: true, award });
  }

  const closeEditor = useCallback(() => setEditor(CLOSED_EDITOR), []);

  async function handleSave(awardInput) {
    setIsSaving(true);
    setFormError('');
    try {
      if (editor.award) {
        await updateAward(editor.award._id, awardInput);
      } else {
        await createAward(awardInput);
      }
      setPageMessage({ tone: 'success', text: `“${awardInput.title}” saved.` });
      closeEditor();
      reload();
    } catch (saveError) {
      setFormError(saveError.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleToggleActive(award) {
    setTogglingAwardId(award._id);
    try {
      await updateAward(award._id, { isActive: !award.isActive });
      reload();
    } catch (toggleError) {
      setPageMessage({ tone: 'error', text: toggleError.message });
    } finally {
      setTogglingAwardId(null);
    }
  }

  const columns = [
    {
      key: 'title',
      header: 'Award',
      render: (award) => (
        <div className={styles.awardCell}>
          <span className={styles.awardIcon}>
            <Icon name={awardIconFor(award.title)} size={18} />
          </span>
          <div>
            <span className="cell-primary">{award.title}</span>
            <span className={`cell-secondary ${styles.text}`}>{award.description}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'eligibility',
      header: 'Eligibility',
      render: (award) => <span className={styles.text}>{award.eligibilityCriteria}</span>,
    },
    {
      key: 'active',
      header: 'Status',
      render: (award) => (
        <ActiveToggle
          isActive={award.isActive}
          isDisabled={togglingAwardId === award._id}
          label={`${award.title} is open for nominations`}
          onToggle={() => handleToggleActive(award)}
        />
      ),
    },
    {
      key: 'actions',
      header: '',
      render: (award) => (
        <button
          type="button"
          className="button button-secondary button-small"
          onClick={() => openEditor(award)}
        >
          <Icon name="edit" size={14} />
          Edit
        </button>
      ),
    },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <span className="eyebrow">Catalogue</span>
          <h1>Award categories</h1>
          <p>Inactive categories are hidden from the public site and closed to new nominations.</p>
        </div>
        <button type="button" className="button button-primary" onClick={() => openEditor(null)}>
          <Icon name="plus" size={16} />
          New award
        </button>
      </div>

      {pageMessage.text && <Alert tone={pageMessage.tone}>{pageMessage.text}</Alert>}

      <div className="card">
        <div className="toolbar">
          <SearchInput
            id="award-search"
            label="Search awards"
            placeholder="Search awards…"
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
          />
          <div className="field">
            <label htmlFor="award-status-filter" className="visually-hidden">
              Filter by status
            </label>
            <select
              id="award-status-filter"
              className="select"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                setPage(1);
              }}
            >
              <option value="all">All categories</option>
              <option value="active">Active only</option>
              <option value="inactive">Inactive only</option>
            </select>
          </div>
        </div>

        <AsyncContent
          isLoading={isLoading}
          hasData={Boolean(data)}
          skeleton={<TableSkeleton columns={4} />}
          error={error}
          onRetry={reload}
          isEmpty={data?.items.length === 0}
          empty={
            <EmptyState
              icon="award"
              title="No award categories found"
              message="Create a category, or change the search and status filter."
            />
          }
        >
          <DataTable
            columns={columns}
            rows={data?.items ?? []}
            getRowKey={(award) => award._id}
            pagination={data?.pagination}
            onPageChange={setPage}
          />
        </AsyncContent>
      </div>

      <Modal
        isOpen={editor.isOpen}
        title={editor.award ? 'Edit award' : 'New award'}
        onClose={closeEditor}
      >
        <AwardForm
          key={editor.award?._id ?? 'new'}
          award={editor.award}
          serverError={formError}
          isSaving={isSaving}
          onSubmit={handleSave}
          onCancel={closeEditor}
        />
      </Modal>
    </>
  );
}
