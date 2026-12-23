import { useState, useEffect } from 'react';
import { fetchPrograms } from '../services/programService';

export function usePrograms() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetchPrograms()
      .then((data) => {
        if (active) setPrograms(data);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load programs.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { programs, loading, error };
}
