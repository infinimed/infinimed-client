'use client';
import Timeline from '@/components/Timeline';
import { ITestOrder, ITestOrderStatus } from '@/interfaces/ITest';
import { cancelTestOrder, getTestOrder } from '@/services/testOrders';
import { IGetOrderStatusInfo } from '@/app/issue/past-issue/order/[orderId]/(components)/OrderDetails';
import { Box, Flex } from '@radix-ui/themes';
import { AlertCircle, Check, Clock } from 'lucide-react';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';

const mainStatuses: ITestOrderStatus[] = [
  'Order Placed',
  'Collector Assigned',
  'Sample Collected',
  'Report Ready',
  'Report Delivered',
];

const finalStatuses: ITestOrderStatus[] = ['Report Delivered', 'Cancelled'];

const getStatusInfo = (status: ITestOrderStatus) => {
  switch (status) {
    case 'Order Placed':
      return { icon: Clock, color: 'text-yellow-500', bg: 'bg-yellow-100' };
    case 'Cancelled':
      return { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-100' };
    case 'Report Ready':
    case 'Report Delivered':
      return { icon: Check, color: 'text-green-500', bg: 'bg-green-100' };
    default:
      return { icon: Check, color: 'text-blue-500', bg: 'bg-blue-100' };
  }
};

const TestOrderDetails: React.FC = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState<ITestOrder>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellationPrompt, setCancellationPrompt] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    getTestOrder(orderId as string)
      .then((res) => {
        if (!res.ok) throw new Error('Could not load this test order.');
        return res.json();
      })
      .then((res) => setOrder(res))
      .catch((e: unknown) =>
        setError(e instanceof Error ? e.message : 'Unknown error'),
      )
      .finally(() => setLoading(false));
  }, [orderId]);

  async function handleCancel() {
    setCancelling(true);
    setError('');
    try {
      const res = await cancelTestOrder(orderId as string);
      const body = await res.json();
      if (!res.ok) throw new Error(body?.error || 'Could not cancel the order.');
      setOrder((prev) => (prev ? { ...prev, status: body.status } : prev));
      setCancellationPrompt(false);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setCancelling(false);
    }
  }

  const items = order?.cart_id?.cartItems ?? [];
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-[2vw] relative w-full flex flex-col items-center font-poppins pb-[12vh]">
      {loading && <p>Fetching Order</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && order?._id && (
        <Flex className="flex-col lg:flex-row">
          <Flex
            direction={'column'}
            className="p-3 rounded-md mb-2 shadow-md border-[#283891] border-solid border-2 h-fit w-[94vw] lg:w-[30vw]"
          >
            <p className="font-bold">Tests</p>
            {items.map((item) => (
              <Flex
                key={item._id}
                justify={'between'}
                className="border-b-[1px] border-gray-400 py-2 gap-3"
              >
                <p>{item.name}</p>
                <p className="flex-shrink-0">{item.price}Tk</p>
              </Flex>
            ))}
            <Flex justify={'between'} className="pt-2 font-bold">
              <p>Tests total</p>
              <p>{total}Tk</p>
            </Flex>
            <p className="mt-3">
              <span className="text-gray-500 font-bold">Ordered </span>
              {new Date(order.createdAt).toLocaleString('en-GB')}
            </p>
            <p>
              <span className="text-gray-500 font-bold">Collect from </span>
              {order.address?.detail}
            </p>
          </Flex>
          <Timeline
            currentStatus={order.status as never}
            getStatusInfo={getStatusInfo as unknown as IGetOrderStatusInfo}
            mainStatuses={mainStatuses}
            finalStatuses={finalStatuses}
          ></Timeline>
        </Flex>
      )}
      {order?.status === 'Order Placed' && !cancellationPrompt && (
        <Box
          onClick={() => setCancellationPrompt(true)}
          className="w-[96vw] lg:w-[40vw] m-2 bg-red-900 text-white font-bold text-xl p-3 text-center rounded-md cursor-pointer"
        >
          Cancel Order
        </Box>
      )}
      {cancellationPrompt && (
        <Flex direction={'column'} className="w-[96vw] lg:w-[40vw] items-center">
          <p className="font-bold text-xl">
            Are you sure you want to cancel this order?
          </p>
          <Flex width={'100%'}>
            <Box
              onClick={cancelling ? undefined : handleCancel}
              className="w-1/2 m-2 bg-indigo-900 text-white font-bold text-xl p-3 text-center rounded-md cursor-pointer"
            >
              {cancelling ? 'Cancelling…' : 'Yes'}
            </Box>
            <Box
              onClick={() => setCancellationPrompt(false)}
              className="w-1/2 m-2 bg-red-900 text-white font-bold text-xl p-3 text-center rounded-md cursor-pointer"
            >
              No
            </Box>
          </Flex>
        </Flex>
      )}
    </div>
  );
};
export default TestOrderDetails;
