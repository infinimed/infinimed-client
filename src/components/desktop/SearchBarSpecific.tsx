'use client';
import { Box } from '@radix-ui/themes';
import { TextField } from '@radix-ui/themes';
import React, { ReactNode, useEffect, useState } from 'react';
import magnifyingGlass from '@/icons/magnifyingGlass.svg';
import Image from 'next/image';
import { ISearchResult } from '@/interfaces/ISearchResult';
import axios from 'axios';
import { config } from '@/config';
import { useRouter } from 'next/navigation';

type SearchBarSpecificProps = {
  children?: ReactNode;
  getSearchResults?: (searchQuery: string) => Promise<ISearchResult[]>;
};

const SearchBarSpecific: React.FC<
  SearchBarSpecificProps
> = ({}: SearchBarSpecificProps) => {
  const [results, setResults] = useState<ISearchResult[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    const timeoutId = setTimeout(() => {
      search(query);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query]);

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

  const search = async (searchQuery: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `${config.backendURL}/api/search?searchTerm=${encodeURIComponent(searchQuery)}`,
      );
      // console.log(response);
      setResults(response.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setError('Failed to fetch places. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="relative flex-1 min-w-[200px] max-w-[520px]">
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

      <ul
        className={
          results.length > 0 || loading || error
            ? 'ui-flat results-list list-none m-0 p-0 absolute left-0 right-0 top-full mt-2 z-10 max-h-[200px] overflow-y-auto drop-shadow-md'
            : 'hidden'
        }
      >
        {loading && (
          <li className="px-4 py-3.5 text-sm leading-[21px]">Loading...</li>
        )}
        {error && (
          <li
            className="px-4 py-3.5 text-sm leading-[21px]"
            style={{ color: 'red' }}
          >
            {error}
          </li>
        )}
        {results.map((result) => (
          <li
            key={result.id}
            onClick={() => handleSelect(result)}
            className="px-4 py-3.5 text-sm leading-[21px] cursor-pointer border-b border-[#f0f0f0] last:border-b-0"
          >
            {result.name}
          </li>
        ))}
      </ul>
    </Box>
  );
};
export default SearchBarSpecific;
