import { useEffect } from 'react';

export function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} · OCAI Awards 2026`;
  }, [title]);
}
