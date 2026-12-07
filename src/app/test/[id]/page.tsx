import React from 'react';
import { Box, Flex } from '@radix-ui/themes';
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
    <>
      <div className="w-full h-fit overflow-y-scroll no-scrollbar">
        <div className="relative flex flex-col lg:flex-row w-full lg:w-[70vw] items-center lg:justify-evenly">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={test.image || TEST_FALLBACK_IMAGE}
            alt={test.name}
            className="w-screen lg:w-[25vw] aspect-video lg:aspect-square object-cover lg:mt-10"
          />
          <Flex
            justify={'between'}
            align={'center'}
            className="absolute lg:relative bottom-[-7.5vh] bg-slate-300 w-[90vw] lg:w-[30vw] min-h-[15vh] rounded-3xl p-6 shadow-lg z-10 lg:z-0 gap-4"
          >
            <Flex direction={'column'}>
              <p className="font-poppins font-bold break-words">{test.name}</p>
              <p className="font-poppins">{test.test_category?.name}</p>
            </Flex>
            <Flex direction={'column'} align={'center'} className="flex-shrink-0">
              {discounted && (
                <p className="line-through text-xl font-poppins font-bold">
                  Tk. {test.price}
                </p>
              )}
              <p className="text-2xl font-poppins font-bold">
                Tk. {testPrice(test)}
              </p>
            </Flex>
          </Flex>
        </div>
        <Box className="pt-[10vh] pl-[5vw] pr-[5vw] bg-white w-full">
          <p className="text-black font-bold font-poppins text-xl mt-6">
            How it works
          </p>
          <p className="text-black font-poppins mt-3">
            Add the test to your cart and place the order. Our team will call
            you to arrange a convenient time to collect the sample from your
            address.
          </p>
          {test.description && (
            <>
              <p className="text-black font-bold font-poppins text-xl mt-6">
                Description
              </p>
              <p className="text-black font-poppins mt-3">{test.description}</p>
            </>
          )}
        </Box>
      </div>
      <AddTestButton test={test}></AddTestButton>
    </>
  );
};
export default Page;
