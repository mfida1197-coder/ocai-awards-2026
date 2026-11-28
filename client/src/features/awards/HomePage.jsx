import { useCallback, useState } from 'react';
import { getAwards } from '../../api/awards';
import { useAuth } from '../../context/useAuth';
import { useApiRequest } from '../../hooks/useApiRequest';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { useNominatedAwardIds } from '../../hooks/useNominatedAwardIds';
import { usePageTitle } from '../../hooks/usePageTitle';
import { MAX_NOMINATION_CATEGORIES } from '../../utils/constants';
import AsyncContent from '../../components/AsyncContent';
import AwardCard from '../../components/AwardCard';
import EmptyState from '../../components/EmptyState';
import Pagination from '../../components/Pagination';
import SearchInput from '../../components/SearchInput';
import AwardGridSkeleton from './AwardGridSkeleton';
import Hero from './Hero';
import styles from './HomePage.module.css';

const AWARDS_PER_PAGE = 9;

function describeAvailability(awardId, nominatedAwardIds) {
  if (nominatedAwardIds.includes(awardId)) {
    return { canNominate: true, note: "You've nominated in this category" };
  }
  if (nominatedAwardIds.length >= MAX_NOMINATION_CATEGORIES) {
    return { canNominate: false, note: 'You have reached the two-category limit' };
  }
  return { canNominate: true, note: '' };
}

export default function HomePage() {
  usePageTitle('Award categories');
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebouncedValue(search);
  const nominatedAwardIds = useNominatedAwardIds(Boolean(user));

  const fetchAwards = useCallback(
    () => getAwards({ search: debouncedSearch, page, limit: AWARDS_PER_PAGE }),
    [debouncedSearch, page],
  );
  const { data, error, isLoading, reload } = useApiRequest(fetchAwards);

  function handleSearchChange(value) {
    setSearch(value);
    setPage(1);
  }

  return (
    <>
      <Hero categoryCount={data?.pagination.total} />
      <section id="categories" className={styles.section}>
        <div className="container">
          <div className={styles.listHeader}>
            <div>
              <span className="eyebrow">The categories</span>
              <h2>Award categories</h2>
              <p className="muted">
                You can nominate in up to two categories. Each card lists who is eligible.
              </p>
            </div>
            <div className={styles.search}>
              <SearchInput
                id="award-search"
                label="Search award categories"
                placeholder="Search categories…"
                value={search}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          <AsyncContent
            isLoading={isLoading}
            hasData={Boolean(data)}
            skeleton={<AwardGridSkeleton />}
            error={error}
            onRetry={reload}
            isEmpty={data?.items.length === 0}
            empty={
              <div className={styles.emptyPanel}>
                <EmptyState
                  icon="search"
                  title={debouncedSearch ? 'No categories match your search' : 'No categories yet'}
                  message={
                    debouncedSearch
                      ? `Nothing matched “${debouncedSearch}”. Try a different word.`
                      : 'Award categories will appear here once the awards team opens them.'
                  }
                />
              </div>
            }
          >
            <div className={styles.grid}>
              {data?.items.map((award) => (
                <AwardCard
                  key={award._id}
                  award={award}
                  {...describeAvailability(award._id, nominatedAwardIds)}
                />
              ))}
            </div>
            {data && (
              <Pagination
                page={data.pagination.page}
                totalPages={data.pagination.totalPages}
                total={data.pagination.total}
                limit={data.pagination.limit}
                onPageChange={setPage}
              />
            )}
          </AsyncContent>
        </div>
      </section>
    </>
  );
}
