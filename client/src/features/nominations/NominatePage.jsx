import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getAwards } from '../../api/awards';
import { submitNomination } from '../../api/nominations';
import { useAuth } from '../../context/useAuth';
import { useApiRequest } from '../../hooks/useApiRequest';
import { useNominatedAwardIds } from '../../hooks/useNominatedAwardIds';
import { usePageTitle } from '../../hooks/usePageTitle';
import AsyncContent from '../../components/AsyncContent';
import EmptyState from '../../components/EmptyState';
import NominationForm from './NominationForm';
import NominationSuccess from './NominationSuccess';

const MAX_PAGE_SIZE = 100;

export default function NominatePage() {
  usePageTitle('Submit a nomination');
  const { awardId } = useParams();
  const { user } = useAuth();
  const nominatedAwardIds = useNominatedAwardIds(true);
  const [createdNomination, setCreatedNomination] = useState(null);
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchOpenAwards = useCallback(() => getAwards({ limit: MAX_PAGE_SIZE }), []);
  const { data, error, isLoading, reload } = useApiRequest(fetchOpenAwards);
  const selectedAward = data?.items.find((award) => award._id === awardId);

  async function handleSubmit(payload) {
    setIsSubmitting(true);
    setServerError('');
    try {
      setCreatedNomination(await submitNomination(payload));
      window.scrollTo({ top: 0 });
    } catch (submitError) {
      setServerError(submitError.message);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (createdNomination) {
    return (
      <div className="container">
        <NominationSuccess nomination={createdNomination} />
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1>Submit a nomination</h1>
          <p>
            {selectedAward
              ? `Nominating for ${selectedAward.title}.`
              : 'Tell us who deserves recognition.'}
          </p>
        </div>
      </div>

      <AsyncContent
        isLoading={isLoading}
        error={error}
        onRetry={reload}
        isEmpty={!selectedAward}
        empty={
          <EmptyState
            title="This category isn't open for nominations"
            message="It may have been closed by the awards team. Choose another category to continue."
            action={
              <Link to="/" className="button button-primary">
                Browse categories
              </Link>
            }
          />
        }
      >
        <div className="card">
          <NominationForm
            awards={data?.items ?? []}
            initialAwardId={awardId}
            currentUser={user}
            nominatedAwardIds={nominatedAwardIds}
            serverError={serverError}
            isSubmitting={isSubmitting}
            onSubmit={handleSubmit}
          />
        </div>
      </AsyncContent>
    </div>
  );
}
