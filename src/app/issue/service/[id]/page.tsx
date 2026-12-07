'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import SimilarItems from '@/components/SimilarItems';
import { config } from '@/config';
import { IServiceDetails } from '@/interfaces/IService';
import Topbar from '@/components/Topbar';
import CartIconTopbar from '@/components/CartIconTopbar';
import { IoIosArrowBack } from 'react-icons/io';
import ScheduleButton from '../components/ScheduleButton';

type ServiceData = IServiceDetails & {
  discountedPrice?: number;
  dosage?: string;
  description?: string;
};

const Page = ({ params }: { params: { id: string } }) => {
  const [data, setData] = useState<ServiceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchService = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const res = await fetch(
          `${config.backendURL}/api/service/single/${params.id}`,
        );
        if (!res.ok) {
          throw new Error('Failed to load service data');
        }
        const json = (await res.json()) as ServiceData;
        if (isMounted) {
          setData(json);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Unknown error');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchService();
    return () => {
      isMounted = false;
    };
  }, [params.id]);

  if (isLoading) {
    return <p className="ui-state">Loading service...</p>;
  }

  if (error || !data) {
    return (
      <p className="ui-state text-red-600">{error ?? 'Service not found'}</p>
    );
  }

  return (
    <>
      <Topbar
        title={` ${data.sub_category.name} ${data.name}`}
        leftIcon={<IoIosArrowBack fontSize={'24px'} />}
        rightIcon={<CartIconTopbar></CartIconTopbar>}
      />
      <div className="ui-page pt-4 lg:pt-0 pb-40 lg:pb-0">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <div className="flex flex-col min-w-0 rounded-2xl overflow-hidden bg-indigo-900 lg:flex-1 lg:max-w-[460px]">
            <div className="px-2 pt-2">
              <Image
                width={300}
                height={300}
                src={data.banner_image}
                alt="medicine-picture"
                className="w-full h-[200px] lg:h-[260px] object-cover rounded-[10px]"
              />
            </div>
            <div className="flex flex-col gap-2 p-4 text-white">
              <p className="t-sub text-balance">
                {data.name} | {data.sub_category.name} |{' '}
                {data.sub_category.category_id.name}
              </p>
              {/* <p className="font-poppins font-bold"></p>
              <p className="font-poppins">{data.brand?.toUpperCase()}</p> */}
              <div className="flex flex-col">
                <p
                  className={`${data.discountedPrice ? 'line-through t-body' : 'text-[24px] leading-8 font-semibold'} t-num`}
                >
                  Tk. {data?.price}
                </p>

                <p className="text-[24px] leading-8 font-semibold t-num">
                  {' '}
                  {(data.discountedPrice as number) > 0 &&
                    `Tk. ${data?.discountedPrice}`}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 min-w-0 lg:flex-1">
            {data?.dosage && (
              <p className="t-body text-gray-700">{data?.dosage}</p>
            )}
            <section className="flex flex-col gap-2">
              <h2 className="t-title text-black">Description</h2>
              <p className="t-body text-gray-700 lg:max-w-[52ch]">
                {data?.description}
              </p>
            </section>
            <ScheduleButton service={data} />
          </div>
        </div>
        <SimilarItems serviceSlug="online-consultation"></SimilarItems>
      </div>
    </>
  );
};
export default Page;
