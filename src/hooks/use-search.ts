'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { config } from '@/config';
import { ISearchResult } from '@/interfaces/ISearchResult';

const DEBOUNCE_MS = 500;

/**
 * Debounced search against /api/search.
 *
 * Each new query cancels the pending timer AND aborts the in-flight request
 * for the previous query, so a slow response for an old term can never
 * overwrite the results (or the loading state) of the current one.
 */
export function useSearch(query: string) {
  const [results, setResults] = useState<ISearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const term = query.trim();
    if (term === '') {
      setResults([]);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get<ISearchResult[]>(
          `${config.backendURL}/api/search`,
          { params: { searchTerm: term }, signal: controller.signal },
        );
        setResults(response.data);
      } catch (err) {
        if (axios.isCancel(err)) return; // superseded by a newer query
        console.log(err);
        setError('Failed to fetch results. Please try again.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [query]);

  return { results, loading, error };
}
