'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

import Skeleton from '@/components/Skeleton';
import { ITestOrder, TEST_FALLBACK_IMAGE } from '@/interfaces/ITest';
import { getPastTestOrders } from '@/services/testOrders';

const PastTestOrdersList: React.FC = () => {
  const [orders, setOrders] = useState<ITestOrder[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      setLoading(false);
      return;
    }

    getPastTestOrders()
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch test orders: ${res.status}`);
        return res.json();
      })
      .then((payload) => {
        setOrders(Array.isArray(payload) ? payload : []);
        setLoading(false);
      })
      .catch((e: unknown) => {
        setError(e instanceof Error ? e.message : 'Unknown error');
        setLoading(false);
      });
  }, []);

  return (
    <div className="w-full flex flex-col gap-3">
      <h2 className="t-title">Tests</h2>
      <div className="flex flex-col gap-3">
        {loading &&
          Array.from({ length: 3 }).map((_, i) => (
            <Skeleton
              key={i}
              variant="list-item"
              className="p-3 h-20 rounded-[14px]"
            />
          ))}
        {!loading && error && <p className="ui-state text-red-600">{error}</p>}
        {!loading && !error && orders.length === 0 && (
          <p className="ui-state">No test orders yet.</p>
        )}

        {!loading &&
          !error &&
          orders.map((order) => {
            const items = order.cart_id?.cartItems ?? [];
            return (
              <Link
                key={order._id}
                href={`/past-orders/test-order/${order._id}`}
                className="ui-card p-3 flex items-center gap-3"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={TEST_FALLBACK_IMAGE}
                  width={56}
                  height={56}
                  alt="test order"
                  className="ui-thumb"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <p className="t-sub truncate">Tests at Home</p>
                  <p className="t-body t-muted truncate">
                    {items[0]?.name}
                    {items.length > 1 && ` +${items.length - 1} more`}
                  </p>
                  <p className="t-cap t-muted t-num">
                    {new Date(order.createdAt).toLocaleDateString('en-GB')}
                  </p>
                </div>

                <span className="ui-pill">{order.status}</span>
              </Link>
            );
          })}
      </div>
    </div>
  );
};
export default PastTestOrdersList;
