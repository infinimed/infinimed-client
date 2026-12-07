'use client';
import Timeline from '@/components/Timeline';
import { IOrderDetails } from '@/interfaces/IOrderItem';

import { getOrder } from '@/services/getOrder';
import Image from 'next/image';

// import Image from 'next/image';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { Check, Clock, X, AlertCircle, LucideProps } from 'lucide-react';
import { Status } from '../../../appointment/[apptId]/(components)/ApppointmentDetails';

type DetailsProps = object;

export type IGetOrderStatusInfo = (status: IStatusOrder | Status) => {
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, 'ref'> & React.RefAttributes<SVGSVGElement>
  >;
  color: string;
  bg: string;
};

export type IStatusOrder =
  | 'Order Placed'
  | 'Out for Procurement'
  | 'Procured'
  | 'Delivery Initiated'
  | 'Rider Found'
  | 'Picked Up'
  | 'Enroute'
  | 'Delivered'
  | 'Returned'
  | 'Cancelled';

const mainStatuses = [
  'Order Placed',
  'Out for Procurement',
  'Procured',
  'Delivery Initiated',
  'Rider Found',
  'Picked Up',
  'Enroute',
  'Delivered',
];

const finalStatuses = ['Delivered', 'Returned', 'Cancelled'];

const OrderDetails: React.FC<DetailsProps> = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState<IOrderDetails>();

  useEffect(() => {
    getOrder(orderId as string)
      .then((res) => res.json())
      .then((res) => {
        setOrder(res);
      });
  }, [orderId]);

  const getStatusInfo = (status: IStatusOrder) => {
    switch (status) {
      case 'Order Placed':
        return { icon: Clock, color: 'text-yellow-500', bg: 'bg-yellow-100' };
      case 'Out for Procurement':
        return { icon: Check, color: 'text-blue-500', bg: 'bg-blue-100' };
      case 'Procured':
        return { icon: Check, color: 'text-blue-500', bg: 'bg-blue-100' };
      case 'Delivery Initiated':
        return { icon: Check, color: 'text-green-500', bg: 'bg-green-100' };
      case 'Rider Found':
        return { icon: X, color: 'text-red-500', bg: 'bg-red-100' };
      case 'Picked Up':
        return { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-100' };
      case 'Enroute':
        return { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-100' };
      case 'Delivered':
        return { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-100' };
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
      <section className="flex flex-col gap-3 min-w-0 lg:flex-[3]">
        <h2 className="t-title">Cart Items</h2>
        <div className="flex flex-col rounded-[14px] border-[1.5px] border-[#283891] px-3 py-1 lg:px-4">
          {order?.cart_id.cartItems.map((cartItem) => {
            const medicine =
              cartItem.medicine_id && typeof cartItem.medicine_id !== 'string'
                ? cartItem.medicine_id
                : null;
            const medicineKey =
              typeof cartItem.medicine_id === 'string'
                ? cartItem.medicine_id
                : (medicine?._id ?? cartItem._id);

            return (
              <div
                key={medicineKey}
                className="flex items-start gap-3 py-3 border-b border-gray-400 last:border-b-0 lg:gap-4 lg:py-4"
              >
                <Image
                  width={70}
                  height={70}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                  src={
                    'https://res.cloudinary.com/dsuiwxwkg/image/upload/v1727873184/medicine_883407_jolgrg.png'
                  }
                  alt="medicine"
                />
                <div className="flex flex-wrap gap-x-4 gap-y-2 flex-1 min-w-0 lg:gap-x-8">
                  <div className="flex flex-col gap-0.5">
                    <p className="t-cap text-gray-500">Generic</p>
                    <p className="t-body">{medicine?.name ?? 'Unknown'}</p>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="t-cap text-gray-500">Brand</p>
                    <p className="t-body">{medicine?.brand ?? 'Unknown'}</p>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="t-cap text-gray-500">Quantity</p>
                    <p className="t-body t-num">{cartItem.quantity}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <aside className="min-w-0 lg:flex-[2] lg:max-w-[360px]">
        <Timeline
          currentStatus={order?.status as IStatusOrder}
          getStatusInfo={getStatusInfo as IGetOrderStatusInfo}
          mainStatuses={mainStatuses}
          finalStatuses={finalStatuses}
        ></Timeline>
      </aside>
    </div>
  );
};
export default OrderDetails;
