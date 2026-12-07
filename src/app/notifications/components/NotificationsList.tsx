'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getNotifications } from '@/services/getNotifications';
import { INotificationBody } from '@/interfaces/INotificationBody';
import Skeleton from '@/components/Skeleton';

type PastOrdersListProps = {
  children?: string;
};

const PastAppointmentsList: React.FC<PastOrdersListProps> = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    getNotifications()
      .then((res) => res.json())
      .then((res) => {
        setLoading(false);
        setNotifications(res);
      })
      .catch((e) => {
        setLoading(false);
        setError(e);
      });
  }, []);

  return (
    <div className="w-full flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:gap-4">
      {error && (
        <p className="ui-state text-red-600 lg:col-span-2">
          Faced a server error. Please refresh
        </p>
      )}
      {loading && (
        <>
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-[92px] rounded-[14px]" />
          ))}
        </>
      )}

      {!loading &&
        notifications.length > 0 &&
        Object.values(notifications).map((notificationJSON: string) => {
          const item: INotificationBody = JSON.parse(notificationJSON);
          const dateTime = new Date(item?.createdAt);
          return (
            <Link
              key={item?.id}
              href={
                item?.type === 'test order update'
                  ? `/past-orders/test-order/${item?.payload.id}`
                  : `/past-orders/appointment/${item?.payload.id}?notification_body=${notificationJSON}`
              }
              className="ui-card p-4 flex flex-col gap-2"
            >
              <p className="t-sub">{item?.message.split('-')[0]}</p>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                <span className="ui-pill">{item?.message.split('-')[1]}</span>
                <p className="t-cap font-normal t-muted t-num">
                  {dateTime.toLocaleString('en-GB')}
                </p>
              </div>
            </Link>
          );
        })}
      {notifications.length === 0 && !loading && (
        <h2 className="ui-state lg:col-span-2">You are all caught up!</h2>
      )}
    </div>
  );
};
export default PastAppointmentsList;
