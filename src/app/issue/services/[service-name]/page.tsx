'use client';

import Topbar from '@/components/Topbar';
import CartIconTopbar from '@/components/CartIconTopbar';
import { IoIosArrowBack } from 'react-icons/io';
import React, { useEffect, useState } from 'react';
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
      <div className="ui-page pt-4 lg:pt-0 gap-4 pb-24 lg:pb-0">
        <SearchBar
          visibility={true}
          searchEndPoint={`/service/sub-category/${category_id}`}
        />
        {error && (
          <p className="ui-state">Faced a server error. Please refresh</p>
        )}
        {options.length === 0 && !loading && (
          <p className="ui-state">
            This category has no service under it yet. IM Health is working on
            it.
          </p>
        )}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-[repeat(auto-fill,minmax(200px,1fr))] lg:gap-4">
          {loading && <ServiceCardSkeleton showPrice={false} />}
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
                className="ui-flat overflow-hidden flex flex-col min-w-0"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    width={400}
                    height={400}
                    className="h-full w-full object-cover"
                    alt={option.label}
                    src={option.banner_image as string}
                  />
                </div>
                <div className="p-3 min-w-0">
                  <p className="text-slate-800 t-sub truncate">
                    {option.label}
                  </p>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </>
  );
};

export default RadioButtonList;
