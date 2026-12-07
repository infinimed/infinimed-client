import React from 'react';
import { notFound } from 'next/navigation';

import { config } from '@/config';
import { ITest, TEST_FALLBACK_IMAGE, testPrice } from '@/interfaces/ITest';
import AddTestButton from '../components/AddTestButton';

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const res = await fetch(`${config.backendURL}/api/test/${id}`, {
    cache: 'no-store',
  });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`Failed to load test: ${res.status}`);
  const test: ITest = await res.json();
  const discounted =
    test.discounted_price !== undefined && test.discounted_price < test.price;

  return (
    <div className="ui-page">
      <div className="flex flex-col gap-6 lg:flex-row lg:gap-8 lg:items-start">
        <div className="w-full min-w-0 flex flex-col rounded-2xl overflow-hidden bg-slate-300 lg:flex-1 lg:max-w-[460px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={test.image || TEST_FALLBACK_IMAGE}
            alt={test.name}
            className="w-full h-[220px] lg:h-[280px] object-cover"
          />
          <div className="p-4 flex flex-col gap-1">
            <p className="t-title break-words">{test.name}</p>
            <p className="text-[11px] leading-4 font-semibold tracking-[0.06em] uppercase">
              {test.test_category?.name}
            </p>
            <div className="pt-1 flex flex-col">
              {discounted && (
                <p className="line-through text-[15px] leading-[22px] font-semibold t-num">
                  Tk. {test.price}
                </p>
              )}
              <p className="text-[24px] leading-8 font-semibold t-num">
                Tk. {testPrice(test)}
              </p>
            </div>
          </div>
        </div>
        <div className="min-w-0 flex flex-col gap-6 lg:flex-1">
          <div className="flex flex-col gap-2">
            <p className="text-black t-title">How it works</p>
            <p className="t-body text-gray-700 lg:max-w-[52ch]">
              Add the test to your cart and place the order. Our team will call
              you to arrange a convenient time to collect the sample from your
              address.
            </p>
          </div>
          {test.description && (
            <div className="flex flex-col gap-2">
              <p className="text-black t-title">Description</p>
              <p className="t-body text-gray-700 lg:max-w-[52ch]">
                {test.description}
              </p>
            </div>
          )}
          <AddTestButton test={test}></AddTestButton>
        </div>
      </div>
    </div>
  );
};
export default Page;
