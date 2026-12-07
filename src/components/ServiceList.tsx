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
        const data = await response.json();
        setServices(data.serviceCategories);
        setLoading(false);
      } catch (error) {
        setError(error as string);
      }
    }
    fetchServices();
  }, []);

  return (
    <div className="w-full flex flex-col gap-3 lg:gap-4">
      <Label className="t-title empty:hidden">
        {services.length > 0 && 'Services'}
      </Label>
      <div className="w-full grid grid-cols-3 gap-x-3 gap-y-4 lg:flex lg:flex-wrap lg:justify-between lg:gap-6">
        {loading &&
          new Array(6)
            .fill(0)
            .map((item) => (
              <Skeleton
                key={item}
                className="w-full aspect-square rounded-2xl lg:w-[120px] lg:h-[120px]"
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
            className="flex flex-col items-center gap-2 min-w-0 lg:w-[120px]"
          >
            <Image
              width={150}
              height={150}
              className="ui-card rounded-2xl w-full h-auto aspect-square object-cover lg:w-[120px] lg:h-[120px]"
              alt="service"
              src={service.icon}
            />
            <p className="w-full text-black text-[13px] leading-[18px] font-medium text-center">
              {service.name}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ServiceList;
