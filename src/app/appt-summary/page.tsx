import OrderItemList from '@/components/OrderItemList';
import SelectAreaOrder from '@/components/SelectAreaOrder';
import React from 'react';

type pageProps = object;

const page: React.FC<pageProps> = () => {
  return (
    <div className="ui-page pb-24 lg:pb-0">
      <div className="flex flex-col gap-3">
        <p className="t-title">Order Details</p>
        <OrderItemList></OrderItemList>
      </div>
      <SelectAreaOrder></SelectAreaOrder>
      <button type="button" className="ui-btn bg-cyan-700 text-white">
        Place Order
      </button>
    </div>
  );
};
export default page;
