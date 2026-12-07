'use client';
import { IServiceDetails } from '@/interfaces/IService';
// import { addToCart } from '@/lib/features/cart/addToCart';
// import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import Link from 'next/link';
import React from 'react';

type ScheduleButtonProps = {
  service: IServiceDetails;
};

const ScheduleButton: React.FC<ScheduleButtonProps> = ({ service }) => {
  return (
    <div className="fixed bottom-[88px] left-4 right-4 z-30 lg:static lg:max-w-[320px]">
      <Link
        href={`/issue?service_id=${service._id}&service_name=${service.name}&price=${service.price}&sub_category_name=${service.sub_category.name}&category_name=${service.sub_category.category_id.name}`}
        className="ui-btn ui-btn-outline border-solid border-primary text-primary"
      >
        Schedule
      </Link>
    </div>
  );
};
export default ScheduleButton;
