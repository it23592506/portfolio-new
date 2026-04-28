import { useEffect, useState } from 'react';
import { getPublicContent } from '../api/client';

const initialState = {
  data: null,
  loading: true,
  error: null,
};

export function usePortfolioData() {
  const [state, setState] = useState(initialState);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        setState((current) => ({ ...current, loading: true, error: null }));
        const data = await getPublicContent();
        if (isMounted) {
          setState({ data, loading: false, error: null });
        }
      } catch (error) {
        if (isMounted) {
          setState({ data: null, loading: false, error: error?.response?.data?.message || 'Failed to load portfolio content.' });
        }
      }
    }

    load();
    return () => {
      isMounted = false;
    };
  }, []);

  return state;
}