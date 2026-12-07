'use client';
import Timeline from '@/components/Timeline';
import { ITestOrder, ITestOrderStatus } from '@/interfaces/ITest';
import { cancelTestOrder, getTestOrder } from '@/services/testOrders';
import { IGetOrderStatusInfo } from '@/app/issue/past-issue/order/[orderId]/(components)/OrderDetails';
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
    <div className="ui-page pb-24 lg:pb-0 relative">
      {loading && <p className="ui-state">Fetching Order</p>}
      {error && <p className="ui-state text-red-600">{error}</p>}
      {!loading && order?._id && (
        <div className="w-full flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <section className="flex flex-col gap-3 min-w-0 lg:flex-[3]">
            <h2 className="t-title">Tests</h2>
            <div className="rounded-[14px] border-[1.5px] border-[#283891] px-4 py-1">
              {items.map((item) => (
                <div
                  key={item._id}
                  className="flex justify-between gap-3 py-3 border-b border-gray-400"
                >
                  <p className="t-body min-w-0">{item.name}</p>
                  <p className="t-body t-num shrink-0">{item.price}Tk</p>
                </div>
              ))}
              <div className="flex justify-between gap-3 py-3">
                <p className="t-sub">Tests total</p>
                <p className="t-sub t-num">{total}Tk</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <p className="t-body">
                <span className="t-cap t-muted">Ordered </span>
                <span className="t-num">
                  {new Date(order.createdAt).toLocaleString('en-GB')}
                </span>
              </p>
              <p className="t-body">
                <span className="t-cap t-muted">Collect from </span>
                {order.address?.detail}
              </p>
            </div>
          </section>
          <aside className="flex flex-col gap-6 min-w-0 lg:flex-[2] lg:max-w-[360px]">
            <Timeline
              currentStatus={order.status as never}
              getStatusInfo={getStatusInfo as unknown as IGetOrderStatusInfo}
              mainStatuses={mainStatuses}
              finalStatuses={finalStatuses}
            ></Timeline>
            {order?.status === 'Order Placed' && !cancellationPrompt && (
              <button
                type="button"
                onClick={() => setCancellationPrompt(true)}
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
                    onClick={cancelling ? undefined : handleCancel}
                    className="ui-btn flex-1 bg-indigo-900"
                  >
                    {cancelling ? 'Cancelling…' : 'Yes'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCancellationPrompt(false)}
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
    </div>
  );
};
export default TestOrderDetails;
