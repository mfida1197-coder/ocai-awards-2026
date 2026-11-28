import { useCallback, useEffect, useState } from 'react';
import { getMyNominations } from '../api/nominations';

const MAX_PAGE_SIZE = 100;

// Lets the awards list and the nomination form show the two-category rule before the server enforces it.
export function useNominatedAwardIds(isLoggedIn) {
  const [nominatedAwardIds, setNominatedAwardIds] = useState([]);

  const loadNominatedAwardIds = useCallback(async () => {
    const page = await getMyNominations({ limit: MAX_PAGE_SIZE });
    const awardIds = page.items.map((nomination) => nomination.award?._id);
    setNominatedAwardIds([...new Set(awardIds)]);
  }, []);

  useEffect(() => {
    if (!isLoggedIn) {
      setNominatedAwardIds([]);
      return;
    }
    loadNominatedAwardIds().catch(() => setNominatedAwardIds([]));
  }, [isLoggedIn, loadNominatedAwardIds]);

  return nominatedAwardIds;
}
