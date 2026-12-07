'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';

import { getPastOrders } from '@/services/getPastOrders';
import { IPastOrder } from '@/interfaces/IPastOrder';
import Link from 'next/link';
import Skeleton from '@/components/Skeleton';

type PastOrdersListProps = {
  children?: string;
};

const PastOrdersList: React.FC<PastOrdersListProps> = () => {
  const [orders, setOrders] = useState<IPastOrder[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const pageToLoad = 1;
    setLoading(true);
    setError('');

    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (!token) {
      setLoading(false);
      return;
    }

    getPastOrders(pageToLoad)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch orders: ${res.status}`);
        return res.json();
      })
      .then((payload) => {
        let list: IPastOrder[] = [];
        if (Array.isArray(payload)) list = payload as IPastOrder[];
        else if (Array.isArray(payload?.data)) list = payload.data as IPastOrder[];
        else if (Array.isArray(payload?.orders)) list = payload.orders as IPastOrder[];
        else list = [];
        setOrders(list);
        setLoading(false);
      })
      .catch((e: unknown) => {
        setError(e instanceof Error ? e.message : 'Unknown error');
        setOrders([]);
        setLoading(false);
      });
  }, []);

  return (
    <div className="w-full flex flex-col gap-3">
      <h2 className="t-title">Orders</h2>
      <div className="flex flex-col gap-3">
        {loading &&
          Array.from({ length: 5 }).map((_, i) => (
            <Skeleton
              key={i}
              variant="list-item"
              className="p-3 h-20 rounded-[14px]"
            />
          ))}
        {!loading && error && <p className="ui-state text-red-600">{error}</p>}
        {!loading && !error && orders.length === 0 && (
          <p className="ui-state">No orders yet.</p>
        )}

        {!loading &&
          !error &&
          orders.map((item) => {
            return (
              <Link
                key={item._id}
                href={`/past-orders/order/${item._id}`}
                className="ui-card p-3 flex items-center gap-3"
              >
                <Image
                  src={
                    'https://res.cloudinary.com/dsuiwxwkg/image/upload/v1727873184/medicine_883407_jolgrg.png'
                  }
                  width={56}
                  height={56}
                  alt="cart-item"
                  className="ui-thumb"
                ></Image>
                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <p className="t-sub truncate">Pharmacy</p>
                  <p className="t-body t-muted truncate">
                    {item?.medicine_name}
                  </p>
                </div>

                <span className="ui-pill">{item?.status}</span>
              </Link>
            );
          })}
      </div>
    </div>
  );
};
export default PastOrdersList;
