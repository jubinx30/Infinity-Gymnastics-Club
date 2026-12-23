import { useState, useEffect, useCallback } from 'react';
import { fetchPostsAndEvents } from '../services/eventService';

export function useEvents() {
  const [events, setEvents] = useState([]);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchPostsAndEvents();
      setEvents(data.events);
      setArticles(data.articles);
    } catch (err) {
      setError(err.message || 'Unable to load live club updates.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { events, articles, loading, error, reload: load };
}
