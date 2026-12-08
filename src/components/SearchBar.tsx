'use client';
import { Box } from '@radix-ui/themes';
import { TextField } from '@radix-ui/themes';
import React, { ReactNode, useState } from 'react';
// import { Magnifying } from '@radix-ui/react-icons'
// import magnifyingGlass from '@/icons/magnifyingGlass.svg';
import Image from 'next/image';
import { useAppSelector } from '@/lib/hooks';
import { ISearchResult } from '@/interfaces/ISearchResult';
import { useRouter } from 'next/navigation';
import { useSearch } from '@/hooks/use-search';

type SearchBarProps = {
  children?: ReactNode;
  visibility?: boolean;
  width?: string;
};

const SearchBar: React.FC<SearchBarProps> = ({ visibility }) => {
  const searchBarVisibility = useAppSelector(
    (state) => state.searchBarVisibility,
  );
  const [query, setQuery] = useState('');
  const { results, loading, error } = useSearch(query);
  const router = useRouter();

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
    <>
      <Box
        display={searchBarVisibility || visibility ? 'block' : 'none'}
        className="relative w-full"
      >
        <TextField.Root
          radius="full"
          className="ui-search w-full !h-12 !rounded-full !shadow-[0_2px_10px_rgba(17,24,39,0.08)] [&_input::placeholder]:text-sm"
          size="3"
          placeholder="Search for Medicine and Medical Services"
          onChange={(e) => setQuery(e.target.value)}
        >
          <TextField.Slot className="">
            <Image
              src="https://res.cloudinary.com/dgayarw1f/image/upload/v1742114434/Search_01_qopros.png"
              width={50}
              height={50}
              className="w-6 h-6"
              alt="search"
            ></Image>
          </TextField.Slot>
        </TextField.Root>

        <ul
          className={
            results.length > 0 || loading || error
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
          {error && (
            <li className="px-4 py-3.5 text-sm leading-[21px] text-red-600">
              {error}
            </li>
          )}
          {!loading &&
            results.map((result) => (
              <li
                className="px-4 py-3.5 text-sm leading-[21px] cursor-pointer hover:bg-gray-50 border-b border-[#f0f0f0] last:border-b-0"
                key={result.id}
                onClick={() => handleSelect(result)}
              >
                {result.name}
              </li>
            ))}
        </ul>
      </Box>
    </>
  );
};
export default SearchBar;
