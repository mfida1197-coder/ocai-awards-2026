import { useCallback } from 'react';
import { getAwards } from '../../api/awards';
import { useApiRequest } from '../../hooks/useApiRequest';

const MAX_PAGE_SIZE = 100;

// Every award, active or not, for the category filters on the admin screens.
export function useAwardOptions() {
  const fetchAllAwards = useCallback(() => getAwards({ status: 'all', limit: MAX_PAGE_SIZE }), []);
  const { data } = useApiRequest(fetchAllAwards);
  return data?.items ?? [];
}
