import { OrderItems } from '@/components/OrderItemList';
import React from 'react';

type pageProps = object;

// The totals, area and action buttons sit in the layout's aside column.
const page: React.FC<pageProps> = () => {
  return (
    <div className="w-full min-w-0 flex flex-col gap-3 lg:flex-[3]">
      <p className="t-title">Order Details</p>
      <OrderItems></OrderItems>
    </div>
  );
};
export default page;
