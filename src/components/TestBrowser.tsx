'use client';
import React, { useEffect, useRef, useState } from 'react';
import { Box, TextField } from '@radix-ui/themes';
import Image from 'next/image';
import magnifyingGlass from '@/icons/magnifyingGlass.svg';
import { config } from '@/config';
import { ITest, ITestCategory } from '@/interfaces/ITest';
import TestCard from './TestCard';
import Skeleton from './Skeleton';

const PAGE_SIZE = 10;

const CardSkeleton = () => (
  <div className="w-[45vw] lg:w-[15vw]">
    <Skeleton variant="card" className="w-full h-auto" />
  </div>
);

/** The Tests at Home catalogue: search, category filter and an endless list of tests. */
const TestBrowser: React.FC = () => {
  const [categories, setCategories] = useState<ITestCategory[]>([]);
  const [query, setQuery] = useState('');
  // One object, so changing the filter and going back to page 1 is a single
  // update and never fetches "page 3 of the new category".
  const [params, setParams] = useState({ category: '', searchTerm: '', page: 1 });
  const { category, searchTerm, page } = params;

  const [tests, setTests] = useState<ITest[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [loaderNode, setLoaderNode] = useState<HTMLDivElement | null>(null);

  // Only the newest request may update the list; a slow response for an old
  // category or search term is dropped.
  const latestRequest = useRef(0);

  useEffect(() => {
    fetch(`${config.backendURL}/api/test/category`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch(() => setCategories([]));
  }, []);

  // Debounce typing into the search term actually sent to the server.
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const term = query.trim();
      setParams((prev) =>
        prev.searchTerm === term ? prev : { ...prev, searchTerm: term, page: 1 },
      );
    }, 400);
    return () => clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    const request = ++latestRequest.current;
    const url = searchTerm
      ? `${config.backendURL}/api/search/test?searchTerm=${encodeURIComponent(searchTerm)}`
      : `${config.backendURL}/api/test?page=${page}${category ? `&test_category=${category}` : ''}`;

    setLoading(true);
    setError(false);
    if (page === 1) setTests([]);
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load tests: ${res.status}`);
        return res.json();
      })
      .then((data: ITest[]) => {
        if (request !== latestRequest.current) return;
        if (searchTerm) {
          // Search returns every match at once; the category filter applies on top.
          setTests(
            category
              ? data.filter((test) => test.test_category?._id === category)
              : data,
          );
          setHasMore(false);
        } else {
          setTests((prev) => (page === 1 ? data : [...prev, ...data]));
          setHasMore(data.length === PAGE_SIZE);
        }
        setLoading(false);
      })
      .catch(() => {
        if (request !== latestRequest.current) return;
        setError(true);
        setHasMore(false);
        setLoading(false);
      });
  }, [page, category, searchTerm]);

  useEffect(() => {
    if (!loaderNode || !hasMore || loading) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setParams((prev) => ({ ...prev, page: prev.page + 1 }));
      }
    });
    observer.observe(loaderNode);
    return () => observer.disconnect();
  }, [loaderNode, hasMore, loading]);

  const chip = (value: string, label: string) => (
    <button
      type="button"
      key={value || 'all'}
      onClick={() => setParams((prev) => ({ ...prev, category: value, page: 1 }))}
      className={`rounded-full py-0.5 px-2.5 border border-[#283b77] text-base font-poppins shadow-lg ${
        category === value ? 'bg-[#283b77] text-white' : 'bg-white text-[#283b77]'
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      <Box className="mt-2 rounded-full shadow-lg m-auto w-[94vw] lg:w-[70vw]">
        <TextField.Root
          radius="full"
          className="h-9 rounded-full font-poppins"
          size="3"
          placeholder="Search for a test"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        >
          <TextField.Slot>
            <Image src={magnifyingGlass} alt="search" />
          </TextField.Slot>
        </TextField.Root>
      </Box>

      {categories.length > 1 && (
        <div className="w-[90vw] lg:w-full flex flex-wrap gap-3 mt-4">
          {chip('', 'All')}
          {categories.map((c) => chip(c._id, c.name))}
        </div>
      )}

      <div className="w-[100vw] lg:w-full mt-3 pb-20">
        {error && (
          <p className="w-full text-center text-red-600 font-poppins">
            Faced a server error. Please refresh
          </p>
        )}
        {!loading && !error && tests.length === 0 && (
          <p className="w-full text-center font-poppins text-gray-600 mt-6">
            {searchTerm
              ? `No tests match "${searchTerm}".`
              : 'No tests are available here yet. IM Health is working on it.'}
          </p>
        )}

        <div className="grid grid-cols-[repeat(2,45vw)] lg:grid-cols-[repeat(auto-fill,15vw)] auto-rows-fr justify-evenly lg:justify-start gap-y-3 lg:gap-4 lg:p-2">
          {tests.map((test) => (
            <div key={test._id} className="h-full">
              <TestCard test={test} />
            </div>
          ))}
          {loading &&
            Array.from({ length: tests.length ? 2 : 6 }).map((_, i) => (
              <CardSkeleton key={`skeleton-${i}`} />
            ))}
        </div>
        <div ref={setLoaderNode}></div>
      </div>
    </>
  );
};
export default TestBrowser;
