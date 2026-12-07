'use client';
import Timeline from '@/components/Timeline';
import { IOrderDetails } from '@/interfaces/IOrderItem';

import { getOrder } from '@/services/getOrder';
import Image from 'next/image';
import loader from '@/assets/loader.svg';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  // X
  AlertCircle,
  LucideProps,
} from 'lucide-react';
import { Status } from '@/app/issue/past-issue/appointment/[apptId]/(components)/ApppointmentDetails';
import { updateOrder } from '@/services/updateOrder';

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
  const [cancellationPrompt, setCancellationPrompt] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);
  const [loadingYes, setLoadingYes] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getOrder(orderId as string)
      .then((res) => res.json())
      .then((res) => {
        setLoading(false);
        setOrder(res);
      })
      .catch((e) => {
        setLoading(false);
        setError(e);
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
        return { icon: Check, color: 'text-red-500', bg: 'bg-red-100' };
      case 'Picked Up':
        return { icon: Check, color: 'text-red-500', bg: 'bg-red-100' };
      case 'Enroute':
        return { icon: Check, color: 'text-red-500', bg: 'bg-red-100' };
      case 'Delivered':
        return { icon: Check, color: 'text-red-500', bg: 'bg-red-100' };
      case 'Cancelled':
        return { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-100' };
    }
  };

  function handleCancelOrder() {
    setCancellationPrompt(true);
  }

  function handleYes() {
    setLoadingYes(true);
    updateOrder(orderId as string, {
      status: 'Cancelled',
    })
      .then((res) => res.json())
      .then((res) => {
        setLoadingYes(false);
        console.log(res);
      })
      .catch((e) => {
        setLoadingYes(false);
        setError(e);
      });
  }

  function handleNo() {
    setCancellationPrompt(false);
  }

  return (
    <>
      {error && <p className="ui-state">Faced a server error. Please refresh</p>}
      {loading && <p className="ui-state">Fetching Order</p>}
      {!loading && order?._id && (
        <div className="w-full flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <section className="flex flex-col gap-3 min-w-0 lg:flex-[3]">
            <h2 className="t-title">Cart Items</h2>
            <div className="rounded-[14px] border-[1.5px] border-[#283891] px-4 py-1">
              {order?.cart_id.cartItems.map((cartItem) => {
                const medicine =
                  cartItem.medicine_id &&
                  typeof cartItem.medicine_id !== 'string'
                    ? cartItem.medicine_id
                    : null;
                const medicineKey =
                  typeof cartItem.medicine_id === 'string'
                    ? cartItem.medicine_id
                    : medicine?._id ?? cartItem._id;

                return (
                  <div
                    key={medicineKey}
                    className="flex gap-3 py-3 items-start border-b border-gray-400 last:border-b-0"
                  >
                    <Image
                      width={64}
                      height={64}
                      src={
                        'https://res.cloudinary.com/dsuiwxwkg/image/upload/v1727873184/medicine_883407_jolgrg.png'
                      }
                      alt="medicine"
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-wrap gap-x-6 gap-y-2">
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <p className="t-cap t-muted">Generic</p>
                        <p className="t-body">{medicine?.name ?? 'Unknown'}</p>
                      </div>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <p className="t-cap t-muted">Brand</p>
                        <p className="t-body">{medicine?.brand ?? 'Unknown'}</p>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <p className="t-cap t-muted">Quantity</p>
                        <p className="t-body t-num">{cartItem.quantity}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
          <aside className="flex flex-col gap-6 min-w-0 lg:flex-[2] lg:max-w-[360px]">
            <Timeline
              currentStatus={order?.status as IStatusOrder}
              getStatusInfo={getStatusInfo as IGetOrderStatusInfo}
              mainStatuses={mainStatuses}
              finalStatuses={finalStatuses}
            ></Timeline>
            {order?.status === 'Order Placed' && !cancellationPrompt && (
              <button
                type="button"
                onClick={handleCancelOrder}
                className="ui-btn bg-red-900"
              >
                Cancel Order
              </button>
            )}
            {cancellationPrompt && (
              <div className="flex flex-col gap-3">
                <p className="t-sub">
                  Are you sure you want to cancel this order?
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleYes}
                    className="ui-btn flex-1 bg-indigo-900"
                  >
                    {loadingYes ? (
                      <Image
                        className="w-8 h-8 text-white"
                        src={loader}
                        alt="loader"
                      />
                    ) : (
                      'Yes'
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleNo}
                    className="ui-btn flex-1 bg-red-900"
                  >
                    No
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
};
export default OrderDetails;
