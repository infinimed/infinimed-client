'use client';
import React, { ReactNode, useEffect, useState } from 'react';
import Image from 'next/image';
import { Label } from '@radix-ui/react-label';
import Link from 'next/link';
import { config } from '@/config';
import { categoryHref } from '@/lib/utils/categoryHref';
import Skeleton from './Skeleton';
import { useNavigationLoader } from './NavigationLoaderProvider';

type IServiceListProps = {
  data?: ReactNode;
};

type IService = {
  _id: number;
  icon: string;
  name: string;
  decription: string;
};

const ServiceList: React.FC<IServiceListProps> = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { start: startNavigation } = useNavigationLoader();

  useEffect(() => {
    async function fetchServices() {
      try {
        const response = await fetch(
          `${config.backendURL}/api/service/category/`,
        );
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();
        setServices(data.serviceCategories ?? []);
      } catch (error) {
        console.log(error);
        setError('Server Error please try again');
      } finally {
        setLoading(false);
      }
    }
    fetchServices();
  }, []);

  return (
    <div className="w-full flex flex-col gap-3 lg:gap-4">
      <Label className="t-title empty:hidden">
        {services.length > 0 && 'Services'}
      </Label>
      <div className="w-full grid grid-cols-3 gap-x-3 gap-y-4 lg:gap-4 2xl:grid-cols-6">
        {loading &&
          Array.from({ length: 6 }, (_, i) => i).map((i) => (
            <Skeleton
              key={`skeleton-${i}`}
              className="w-full aspect-square rounded-2xl lg:aspect-auto lg:h-20"
            />
          ))}
        {error && (
          <>
            <p className="ui-state col-span-3">Server Error please try again</p>
          </>
        )}
        {services?.map((service: IService) => (
          <Link
            key={service._id}
            href={categoryHref(service)}
            onClick={() => startNavigation()}
            className="flex flex-col items-center gap-2 min-w-0 lg:flex-row lg:gap-3 lg:p-3 lg:ui-card lg:hover:bg-indigo-50"
          >
            <Image
              width={150}
              height={150}
              className="ui-card rounded-2xl w-full h-auto aspect-square object-cover lg:w-14 lg:h-14 lg:shrink-0 lg:rounded-xl lg:shadow-none"
              alt="service"
              src={service.icon}
            />
            <p className="w-full text-black text-[13px] leading-[18px] font-medium text-center lg:min-w-0 lg:text-left lg:text-[15px] lg:leading-5">
              {service.name}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ServiceList;
