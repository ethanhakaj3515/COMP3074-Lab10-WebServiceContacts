import { useEffect, useState } from 'react';

export default function useResource(loader, id) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ loading: true });

  useEffect(() => {
    const controller = new AbortController();
    setState({ loading: true });
    loader(id, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setState({ data });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setState({ error: error.message || 'Request failed.' });
      });
    return () => controller.abort();
  }, [loader, id, attempt]);

  return { ...state, retry: () => setAttempt((value) => value + 1) };
}