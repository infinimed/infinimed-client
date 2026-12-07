'use client';

import Topbar from '@/components/Topbar';
import { IoIosArrowBack } from 'react-icons/io';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { config } from '@/config';
import { ISubservice } from '@/interfaces/ISubservice';
import { useSearchParams } from 'next/navigation';
import SearchBar from '../components/SearchBar';
import ServiceCardSkeleton from '../components/ServiceCardSkeleton';
import { useAppSelector } from '@/lib/hooks';
import CartIconTopbar from '@/components/CartIconTopbar';
import { FiClock, FiMapPin } from 'react-icons/fi';
import {
  IChamberFields,
  isChamberService,
  summarizeAvailability,
} from '@/lib/utils/chamberAvailability';

type ServiceFromApi = ISubservice &
  IChamberFields & {
    sub_category: { name: string; category_id?: { name: string } };
  };

type ServiceOption = {
  value: string;
  label: string;
  banner_image: string;
  price: number;
  sub_category_name: string;
  category_name: string;
  hours?: string[];
  location?: IChamberFields['location'];
};

const toOption = (service: ServiceFromApi): ServiceOption => ({
  label: service.name,
  value: service._id,
  banner_image: service.banner_image,
  price: service.price,
  sub_category_name: service?.sub_category?.name,
  category_name: service?.sub_category?.category_id?.name || '',
  ...(isChamberService(service) && {
    hours: summarizeAvailability(service.availability ?? []),
    location: service.location,
  }),
});

// Frequency-named services (e.g. "Once Daily", "Twice Daily", "Thrice Daily")
// should always appear in ascending frequency. Others keep their API order.
const FREQUENCY_ORDER: [RegExp, number][] = [
  [/\bonce\b/i, 1],
  [/\btwice\b/i, 2],
  [/\b(thrice|three times)\b/i, 3],
  [/\bfour times\b/i, 4],
  [/\bfive times\b/i, 5],
];

const frequencyRank = (name: string) =>
  FREQUENCY_ORDER.find(([re]) => re.test(name))?.[1] ?? Infinity;

const sortByFrequency = <T extends { label: string }>(items: T[]) =>
  items
    .map((item, index) => ({ item, index }))
    .sort(
      (a, b) =>
        frequencyRank(a.item.label) - frequencyRank(b.item.label) ||
        a.index - b.index,
    )
    .map(({ item }) => item);

const RadioButtonList: React.FC = () => {
  const searchParams = useSearchParams();

  const sub_category_id = searchParams.get('sub_category_id');
  const searchResults = useAppSelector((state) => state.searchResults);

  const [options, setOptions] = useState<ServiceOption[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchServices() {
      try {
        const response = await fetch(
          `${config.backendURL}/api/service/${sub_category_id}`,
        );
        const data = await response.json();
        console.log(data);
        const mappedOptions = data.services.map(toOption);
        setOptions(sortByFrequency(mappedOptions));
        setLoading(false);
      } catch (error) {
        console.log(error);
        setError(error as string);
        setLoading(false);
      }
    }
    fetchServices();
  }, [sub_category_id]);

  return (
    <>
      <Topbar
        title="Services"
        leftIcon={<IoIosArrowBack fontSize={'24px'} />}
        rightIcon={<CartIconTopbar></CartIconTopbar>}
      />
      <div className="ui-page pt-4 lg:pt-0 gap-4 pb-24 lg:pb-0">
        <SearchBar
          visibility={true}
          searchEndPoint={`/service/${sub_category_id}`}
        />
        {error && (
          <p className="ui-state">Faced a server error. Please refresh</p>
        )}
        {options.length === 0 && !loading && (
          <p className="ui-state">
            This service has no sub-service under it yet. IM Health is working
            on it.
          </p>
        )}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-[repeat(auto-fill,minmax(200px,1fr))] lg:gap-4">
          {loading && <ServiceCardSkeleton showPrice={true} />}
          {!loading &&
            (searchResults.length > 0
              ? sortByFrequency(searchResults.map(toOption))
              : options
            ).map((option) => (
              <Link
                key={option.value}
                href={`/issue?service_id=${option.value}&service_name=${option.label}&price=${option.price}&sub_category_name=${option.sub_category_name}&category_name=${option.category_name}`}
                className="ui-flat overflow-hidden flex flex-col min-w-0"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    width={400}
                    height={400}
                    className="h-full w-full object-cover"
                    alt={option.label}
                    src={option.banner_image}
                  />
                </div>
                <div className="p-3 flex flex-col gap-1 min-w-0">
                  <p className="text-slate-800 t-sub truncate">
                    {option.label}
                  </p>
                  <p className="text-cyan-600 t-sub t-num whitespace-nowrap">
                    {option.price} Tk
                  </p>
                  {option.hours && (
                    <div className="flex flex-col gap-0.5 text-[12px] leading-4 text-gray-600">
                      {option.hours.length === 0 ? (
                        <p className="text-gray-400">No chamber hours yet</p>
                      ) : (
                        option.hours.map((line) => (
                          <p
                            key={line}
                            className="flex items-start gap-1 t-num min-w-0"
                          >
                            <FiClock className="mt-0.5 shrink-0" />
                            <span className="min-w-0">{line}</span>
                          </p>
                        ))
                      )}
                      {option.location && (
                        <p
                          className="flex items-start gap-1 min-w-0"
                          title={`${option.location.name}, ${option.location.address}`}
                        >
                          <FiMapPin className="mt-0.5 shrink-0" />
                          <span className="min-w-0 line-clamp-2">
                            {option.location.name}, {option.location.address}
                          </span>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </Link>
            ))}
        </div>
      </div>
    </>
  );
};

export default RadioButtonList;
