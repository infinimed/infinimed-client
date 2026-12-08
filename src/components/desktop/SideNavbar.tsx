'use client';
import { config } from '@/config';
import { categoryHref } from '@/lib/utils/categoryHref';
import { IService } from '@/interfaces/IService';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

type SideNavbarProps = {
  children?: string;
};

const SideNavbar: React.FC<SideNavbarProps> = () => {
  const [services, setServices] = useState<IService[]>([]);

  useEffect(() => {
    async function fetchServices() {
      // On failure the sidebar just shows the static links (e.g. Orders).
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
      }
    }
    fetchServices();
  }, []);

  return (
    <div className="p-4 flex flex-col gap-1">
      {services.map((service: IService) => (
        <Link key={service._id} href={categoryHref(service)}>
          <div
            key={service._id}
            className="h-14 px-4 flex items-center gap-3 rounded-xl hover:bg-indigo-50"
          >
            <Image
              src={service.icon}
              width={36}
              height={36}
              alt="service-icon"
              className="w-9 h-9 rounded-lg object-cover shrink-0"
            ></Image>
            <p className="text-sm leading-5 font-medium">{service.name}</p>
          </div>
        </Link>
      ))}
      <Link href={'/past-orders'}>
        <div className="h-14 px-4 flex items-center gap-3 rounded-xl hover:bg-indigo-50">
          <Image
            src={
              'https://res.cloudinary.com/dgayarw1f/image/upload/v1745768380/Neomorphic_Icon_set_002-06_lemien.svg'
            }
            width={36}
            height={36}
            className="w-9 h-9 rounded-lg object-cover shrink-0"
            alt="service-icon"
          ></Image>
          <p className="text-sm leading-5 font-medium">Orders</p>
        </div>
      </Link>
    </div>
  );
};
export default SideNavbar;
