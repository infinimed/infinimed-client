'use client';
import { Box } from '@radix-ui/themes';
import { TextField } from '@radix-ui/themes';
import React, { ReactNode, useEffect, useState, useCallback } from 'react';
import magnifyingGlass from '@/icons/magnifyingGlass.svg';
import Image from 'next/image';
import { ISearchResult } from '@/interfaces/ISearchResult';
import { useRouter } from 'next/navigation';

type SearchBarSpecificProps = {
  children?: ReactNode;
  getSearchResults: (searchQuery: string) => Promise<ISearchResult[]>;
  handleRedirect: (result: ISearchResult) => void;
};

const SearchBarSpecific: React.FC<SearchBarSpecificProps> = ({
  getSearchResults,
}: SearchBarSpecificProps) => {
  const [results, setResults] = useState<ISearchResult[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const search = useCallback(
    async (searchQuery: string) => {
      setLoading(true);
      setError(null);
      try {
        const response = await getSearchResults(searchQuery);
        setResults(response || []);
      } catch (err) {
        console.log(err);
        setError('Failed to fetch places. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    [getSearchResults],
  );

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    const timeoutId = setTimeout(() => {
      search(query);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query, search]);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    console.log(e.target.value);
    setQuery(e.target.value);
  }

  async function handleSelect(result: ISearchResult) {
    if (result.category === 'service') {
      router.push(`/issue/service/${result.id}`);
    } else if (result.category === 'test') {
      router.push(`/test/${result.id}`);
    } else {
      router.push(`/medicine/${result.id}`);
    }
  }

  return (
    <Box className="relative w-full">
      <TextField.Root
        radius="full"
        className="ui-search w-full !h-12 !rounded-full !shadow-[0_2px_10px_rgba(17,24,39,0.08)] [&_input::placeholder]:text-sm"
        size="3"
        placeholder="Search"
        onChange={handleChange}
      >
        <TextField.Slot className="">
          <Image src={magnifyingGlass} className="w-5 h-5" alt="search"></Image>
        </TextField.Slot>
      </TextField.Root>
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}

      <ul
        className={
          results.length > 0 || loading
            ? 'ui-flat results-list list-none m-0 p-0 absolute left-0 right-0 top-full mt-2 z-10 max-h-[200px] overflow-y-auto'
            : 'hidden'
        }
      >
        {loading && (
          <>
            {Array.from({ length: 3 }).map((_, i) => (
              <li key={i} className="px-4 py-3.5 text-sm leading-[21px]">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </li>
            ))}
          </>
        )}
        {!loading &&
          results.map((result) => (
            <li
              key={result.id}
              onClick={() => handleSelect(result)}
              className="px-4 py-3.5 text-sm leading-[21px] cursor-pointer hover:bg-gray-50 border-b border-[#f0f0f0] last:border-b-0"
            >
              {result.name}
            </li>
          ))}
      </ul>
    </Box>
  );
};
export default SearchBarSpecific;
