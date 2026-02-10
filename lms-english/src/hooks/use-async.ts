import { useState, useCallback, useEffect, useRef } from 'react';

/**
 * Custom hook for managing async operations
 */
export const useAsync = <T,>(
  asyncFunction: () => Promise<T>,
  immediate = true,
) => {
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const isMountedRef = useRef(true);

  const execute = useCallback(async () => {
    setStatus('pending');
    setData(null);
    setError(null);
    try {
      const response = await asyncFunction();
      if (isMountedRef.current) {
        setData(response);
        setStatus('success');
      }
      return response;
    } catch (err) {
      if (isMountedRef.current) {
        setError(err as Error);
        setStatus('error');
      }
    }
  }, [asyncFunction]);

  // Call execute on mount if immediate is true
  useEffect(() => {
    if (immediate) {
      void execute();
    }

    return () => {
      isMountedRef.current = false;
    };
  }, [execute, immediate]);

  return { execute, status, data, error };
};
