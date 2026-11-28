import { useEffect } from 'react';

export function useEscapeKey(onEscape, isEnabled = true) {
  useEffect(() => {
    if (!isEnabled) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onEscape();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onEscape, isEnabled]);
}
