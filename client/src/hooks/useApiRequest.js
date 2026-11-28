import { useCallback, useEffect, useState } from 'react';

// Runs a request whenever the (memoised) request function changes and tracks its loading state.
export function useApiRequest(request) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let isCurrent = true;
    setIsLoading(true);
    setError(null);

    request()
      .then((result) => {
        if (isCurrent) {
          setData(result);
        }
      })
      .catch((requestError) => {
        if (isCurrent) {
          setError(requestError);
        }
      })
      .finally(() => {
        if (isCurrent) {
          setIsLoading(false);
        }
      });

    // A newer request replaces this one, so a slow old response cannot overwrite fresh data.
    return () => {
      isCurrent = false;
    };
  }, [request, reloadCount]);

  const reload = useCallback(() => setReloadCount((count) => count + 1), []);

  return { data, error, isLoading, reload };
}
