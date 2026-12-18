import { requestPermissions } from '@thirteen-labs/react-native-mediastore';
import { useCallback, useEffect, useState } from 'react';

import { loadMedia, normalizeError, type MediaRow, type ProbeError } from './mediaProbe';
import type { MediaCategory } from './MediaCategoryPills';

export type ProbeState =
  | { status: 'loading' }
  | { status: 'ready'; rows: MediaRow[] }
  | { status: 'error'; error: ProbeError };

export const useMediaProbe = (initialCategory: MediaCategory) => {
  const [state, setState] = useState<ProbeState>({ status: 'loading' });
  const [request, setRequest] = useState({ category: initialCategory, attempt: 0 });

  const startRequest = useCallback((category: MediaCategory) => {
    setState({ status: 'loading' });
    setRequest((previous) => ({ category, attempt: previous.attempt + 1 }));
  }, []);

  const selectCategory = useCallback(
    (category: MediaCategory) => {
      startRequest(category);
    },
    [startRequest]
  );

  const refresh = useCallback(() => {
    startRequest(request.category);
  }, [request.category, startRequest]);

  useEffect(() => {
    let active = true;

    loadMedia(request.category)
      .then((rows) => {
        if (active) {
          setState({ status: 'ready', rows });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setState({ status: 'error', error: normalizeError(error) });
        }
      });

    return () => {
      active = false;
    };
  }, [request]);

  const requestAccessAndRefresh = useCallback(async () => {
    try {
      await requestPermissions();
    } catch {
      // A failed request still refreshes, so the error state stays visible.
    }

    refresh();
  }, [refresh]);

  return { state, selected: request.category, selectCategory, refresh, requestAccessAndRefresh };
};
