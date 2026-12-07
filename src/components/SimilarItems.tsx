import { Button } from '@radix-ui/themes';
import React from 'react';
import * as subServiceList from '@/data/service.json';
// import { ISubservice } from '@/interfaces/ISubservice';
import Link from 'next/link';
import { Url } from 'next/dist/shared/lib/router/router';
import Image from 'next/image';

type SimilarItemsProps = {
  serviceSlug?: string;
};

const SimilarItems: React.FC<SimilarItemsProps> = ({ serviceSlug }) => {
  const data: { [key: string]: { [key: string]: string | number }[] } =
    subServiceList;

  return (
    <section className="flex flex-col gap-3 w-full min-w-0">
      <p className="t-title">
        {data[serviceSlug as string] && 'Similar Items'}
      </p>
      <div className="flex items-stretch gap-3 w-full overflow-x-auto no-scrollbar lg:gap-4">
        {data[serviceSlug as string] &&
          data[serviceSlug as string]
            .slice(0, 4)
            .map((service: { [key: string]: string | number }) => (
              <Link
                key={service.id}
                href={`/issue?sub-service=${service.id}`}
                className="ui-flat overflow-hidden flex flex-col flex-none w-[164px] lg:w-[200px]"
              >
                <Image
                  width={200}
                  height={200}
                  className="w-full h-24 lg:h-[110px] object-cover"
                  alt="service"
                  src={service.image as string}
                />
                <div className="flex items-center justify-between gap-2 py-2 pr-2 pl-3">
                  <p className="text-black text-[13px] leading-[18px] font-semibold truncate min-w-0">
                    {service.subserviceName}
                  </p>
                  <Button className="!w-11 !h-9 !p-0 !rounded-full shrink-0">
                    +
                  </Button>
                </div>
              </Link>
            ))}
        <div className="flex-none flex items-center px-2 lg:hidden">
          <Link
            href={(serviceSlug || '') as Url}
            className="ui-link text-danger"
          >
            See More
          </Link>
        </div>
      </div>
    </section>
  );
};
export default SimilarItems;
