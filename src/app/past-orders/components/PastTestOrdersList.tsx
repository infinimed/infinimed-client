'use client';
import { Box, Flex } from '@radix-ui/themes';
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
    <div className="w-full mt-4 ">
      <h2 className="font-poppins text-2xl mb-2 font-bold">Tests</h2>
      <Box>
        {loading && (
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} variant="list-item" className="mb-2" />
            ))}
          </div>
        )}
        {!loading && error && (
          <p className="font-poppins text-red-600">{error}</p>
        )}
        {!loading && !error && orders.length === 0 && (
          <p className="font-poppins text-gray-600">No test orders yet.</p>
        )}

        {!loading &&
          !error &&
          orders.map((order) => {
            const items = order.cart_id?.cartItems ?? [];
            return (
              <Link
                key={order._id}
                href={`/past-orders/test-order/${order._id}`}
              >
                <Flex
                  align={'center'}
                  width={'full'}
                  justify={'between'}
                  className="border-2 p-2 rounded-md mb-2 shadow-md"
                >
                  <Flex className="items-center min-w-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={TEST_FALLBACK_IMAGE}
                      width={50}
                      height={50}
                      alt="test order"
                      className="w-[50px] h-[50px] rounded-md flex-shrink-0"
                    />
                    <div className="ml-2 min-w-0">
                      <p className="font-poppins font-bold">Tests at Home</p>
                      <p className="font-poppins truncate">
                        {items[0]?.name}
                        {items.length > 1 && ` +${items.length - 1} more`}
                      </p>
                      <p className="font-poppins text-sm text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString('en-GB')}
                      </p>
                    </div>
                  </Flex>

                  <div className="rounded-full bg-[#283b77] lg:py-0.5 lg:px-2.5 px-1 border border-transparent text-base text-white font-poppins transition-all shadow-lg text-center flex-shrink-0">
                    {order.status}
                  </div>
                </Flex>
              </Link>
            );
          })}
      </Box>
    </div>
  );
};
export default PastTestOrdersList;
