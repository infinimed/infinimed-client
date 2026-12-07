'use client';

import Topbar from '@/components/Topbar';
import CartIconTopbar from '@/components/CartIconTopbar';
import { IoIosArrowBack } from 'react-icons/io';
import React, { useEffect, useState } from 'react';
import { Flex } from '@radix-ui/themes';
import Link from 'next/link';
import Image from 'next/image';
import { config } from '@/config';
import { ISubservice } from '@/interfaces/ISubservice';
import { useSearchParams } from 'next/navigation';
// import SearchBar from '@/components/SearchBar';
import { useAppSelector } from '@/lib/hooks';
import SearchBar from '../components/SearchBar';
import ServiceCardSkeleton from '../components/ServiceCardSkeleton';
// import { ISearchResult } from '@/interfaces/ISearchResult';
// import SearchBarSpecific from '@/components/SearchBarSpecific';

const RadioButtonList: React.FC = () => {
  const searchParams = useSearchParams();
  const category_id = searchParams.get('_id');

  const searchResults = useAppSelector((state) => state.searchResults);

  const [options, setOptions] = useState<
    {
      value: string;
      label: string;
      banner_image: string;
    }[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchServices() {
      try {
        const response = await fetch(
          `${config.backendURL}/api/service/sub-category/${category_id}`,
        );
        const data = await response.json();
        const mappedOptions = data.subCategories.map(
          (subCategory: ISubservice) => ({
            label: subCategory.name,
            value: subCategory._id,
            banner_image: subCategory.banner_image,
          }),
        );
        setOptions(mappedOptions);
        setLoading(false);
      } catch (error) {
        setError(error as string);
        setLoading(false);
      }
    }
    fetchServices();
  }, [category_id]);

  return (
    <>
      <Topbar
        title="Services"
        leftIcon={<IoIosArrowBack fontSize={'24px'} />}
        rightIcon={
          <div className="lg:hidden">
            <CartIconTopbar />
          </div>
        }
      />
      <SearchBar
        visibility={true}
        searchEndPoint={`/service/sub-category/${category_id}`}
      />
      <Flex
        wrap={'wrap'}
        align={'start'}
        justify={'center'}
        className="lg:min-h-[50vh] lg:w-[70vw] w-full p-4 pb-[9vh]"
      >
        {error && <p>Faced a server error. Please refresh</p>}
        {loading && <ServiceCardSkeleton showPrice={false} />}
        {options.length === 0 && !loading && (
          <p>
            This category has no service under it yet. IM Health is working on
            it.
          </p>
        )}
        {!loading &&
          (searchResults.length > 0
            ? searchResults.map((item: ISubservice) => ({
                label: item.name,
                value: item._id,
                banner_image: item.banner_image,
              }))
            : options
          ).map((option) => (
            <Link
              key={option.value}
              href={`/issue/services/sub-category?sub_category_id=${option.value}`}
              className="relative flex flex-col my-3 mx-2 bg-white shadow-sm border border-slate-200 rounded-lg w-[95vw] sm:w-[33vw] lg:w-[30%] hover:shadow-lg transition-shadow"
            >
              <div className="relative p-2.5 aspect-video w-full overflow-hidden rounded-xl bg-clip-border">
                <Image
                  width={400}
                  height={400}
                  className="h-full w-full object-cover rounded-md"
                  alt={option.label}
                  src={option.banner_image as string}
                />
              </div>
              <div className="p-4">
                <p className="text-slate-800 text-lg font-poppins font-semibold truncate">
                  {option.label}
                </p>
              </div>
            </Link>
          ))}
      </Flex>
    </>
  );
};

export default RadioButtonList;
