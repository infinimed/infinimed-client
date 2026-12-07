'use client';
import Topbar from '@/components/Topbar';
import { useAppSelector } from '@/lib/hooks';

import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { IoIosArrowBack } from 'react-icons/io';

type IssueChoice = {
  id: number;
  label: string;
  image: string;
  link: string;
};

const options: IssueChoice[] = [
  {
    id: 1,
    label: 'New Issue',
    link: '/docs',
    image:
      'https://res.cloudinary.com/dgayarw1f/image/upload/v1730665005/cvs-health-scriptpath-prescription-bottle-schedule-media-gallery_yv8sml.jpg',
  },
  {
    id: 2,
    label: 'Past Issue',
    link: '/past-issue',
    image:
      'https://res.cloudinary.com/dgayarw1f/image/upload/v1730665004/history_dbxrbv.jpg',
  },
  {
    id: 3,
    label: 'Someone Else',
    link: '/someone-else',
    image:
      'https://res.cloudinary.com/dgayarw1f/image/upload/v1730665004/6-Important-Benefits-Of-Having-A-Family-Doctor_a5ziww.jpg',
  },
];

const Issue = () => {
  const searchParams = useSearchParams();
  const service_id = searchParams.get('service_id');
  const service_name = searchParams.get('service_name');
  const price = searchParams.get('price');
  const sub_category_name = searchParams.get('sub_category_name');
  const category_name = searchParams.get('category_name');
  const isLoggedIn = useAppSelector((state) => state.setIsLoggedIn);

  return (
    <>
      <Topbar title="Issue" leftIcon={<IoIosArrowBack fontSize={'24px'} />} />
      <div className="ui-page pt-4 lg:pt-0 pb-24 lg:pb-0">
        <div className="flex flex-col gap-3 lg:flex-row lg:gap-4">
          {options.map((option) => (
            <Link
              key={option.id}
              href={`${isLoggedIn ? `./issue/${option.link}?service_id=${service_id}&service_name=${service_name}&price=${price}&sub_category_name=${sub_category_name}&category_name=${category_name}` : `./login?service_id=${service_id}&service_name=${service_name}&price=${price}&sub_category_name=${sub_category_name}&category_name=${category_name}`}`}
              className="relative block h-[168px] lg:h-60 lg:flex-1 lg:min-w-0 rounded-2xl overflow-hidden"
            >
              <Image
                width={300}
                height={300}
                className="absolute inset-0 w-full h-full object-cover brightness-50"
                alt="service"
                src={option.image}
              />
              <p className="absolute left-4 bottom-3.5 lg:left-5 lg:bottom-4 z-10 text-white text-[22px] leading-7 font-semibold">
                {option.label}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

// href={`${isLoggedIn ? `./issue/${option.link}?service_id=${service_id}&service_name=${service_name}` : `./login?service_id=${service_id}&service_name=${service_name}`}`}

export default Issue;
