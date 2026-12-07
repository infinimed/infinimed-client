import React from 'react';
import Image from 'next/image';
import SimilarItems from '@/components/SimilarItems';

import { config } from '@/config';
import AddToCartButton from '../components/AddToCartButton';

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const slug = (await params).id;
  const res = await fetch(`${config.backendURL}/api/medicine/${slug}`);
  const data = await res.json();

  return (
    <div className="ui-page">
      <div className="flex flex-col gap-6 lg:flex-row lg:gap-8 lg:items-start">
        <div className="w-full min-w-0 flex flex-col rounded-2xl overflow-hidden bg-slate-300 lg:flex-1 lg:max-w-[460px]">
          <Image
            width={300}
            height={300}
            src={
              data.image ||
              'https://res.cloudinary.com/dsuiwxwkg/image/upload/v1727873184/medicine_883407_jolgrg.png'
            }
            alt="medicine-picture"
            className="w-full h-[220px] lg:h-[280px] object-contain p-2 bg-red-200"
          />
          <div className="p-4 flex flex-col gap-1">
            {/* <p className="font-poppins font-bold text-xl">
                {data.generic.name?.toUpperCase()}
              </p> */}
            <p className="t-title">{data.name}</p>
            <p className="text-[11px] leading-4 font-semibold tracking-[0.06em] uppercase">
              {data.brand.toUpperCase()}
            </p>
            <div className="pt-1 flex flex-col">
              <p
                className={`${data.discountedPrice ? 'line-through text-[15px] leading-[22px]' : 'text-[24px] leading-8'} font-semibold t-num`}
              >
                Tk. {data.price}
              </p>

              <p className="text-[24px] leading-8 font-semibold t-num">
                {' '}
                {(data.discountedPrice as number) > 0 &&
                  `Tk. ${data.discountedPrice}`}
              </p>
            </div>
          </div>
        </div>
        <div className="min-w-0 flex flex-col gap-6 lg:flex-1">
          <div className="flex flex-col gap-2">
            <p className="text-black t-title">Dosage </p>
            <p className="t-body text-gray-700">{data.dosage}</p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-black t-title">Description</p>
            <p className="t-body text-gray-700 lg:max-w-[52ch]">
              {data.description ||
                'Indication Treatment or prevention of, Vitamin C Deficiency, Scurvy, Infection, Trauma, Burns, Cold exposure, Following Surgery, common cold, Fever, scurvy, Stress, Cancer, Methaemoglobinaemia and Children receiving unfortified formulas. Also indicated in, Hematuria, Dental Caries, Gum Diseases, Pyorrhea, Acne, Infertility, Atherosclerosis, Fractures, Leg ulcers, Hay fever, Vascular thrombosis prevention, Levodopa toxicity, Arsenic toxicity.'}
            </p>
          </div>
          <AddToCartButton medicine={data}></AddToCartButton>
        </div>
      </div>
      <div className="w-full min-w-0">
        <SimilarItems serviceSlug="online-consultation"></SimilarItems>
      </div>
    </div>
  );
};
export default Page;
