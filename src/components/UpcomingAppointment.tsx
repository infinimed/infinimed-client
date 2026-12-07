'use client';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
// import { getPastAppointments } from '@/services/getPastAppointments';
// import { IPastAppointment } from '@/interfaces/IPastAppointments';
// import { format } from 'date-fns';
import { getUpcomingAppointment } from '@/services/getAppointment';
import { IUpcomingAppointment } from '@/interfaces/IAppointment';
import { useAppSelector } from '@/lib/hooks';

type PastOrdersListProps = {
  children?: string;
};

const UpcomingAppointment: React.FC<PastOrdersListProps> = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState();
  const isLoggedIn = useAppSelector((state) => state.setIsLoggedIn);

  useEffect(() => {
    if (isLoggedIn) {
      getUpcomingAppointment()
        .then((res) => res.json())
        .then((res) => {
          setOrders(res);
        })
        .catch((e) => {
          setError(e);
        });
    }
  }, [isLoggedIn]);

  return (
    <div
      className={`w-full flex-col gap-3 ${
        orders.length > 0 || error ? 'flex' : 'hidden'
      }`}
    >
      {error && (
        <p className="ui-state">
          Failed to fetch Upcoming Appointment please try again
        </p>
      )}
      <h2 className="t-title empty:hidden">
        {orders.length > 0 && 'Upcoming Appointment'}
      </h2>
      <div className="flex flex-col gap-3 empty:hidden">
        {isLoggedIn &&
          Object.values(orders).map((item: IUpcomingAppointment) => {
            return (
              <Link
                key={item?._id}
                href={`/past-orders/appointment/${item?._id}`}
                className="ui-card p-3 lg:p-4 flex items-center gap-3 lg:gap-4 w-full lg:max-w-[560px]"
              >
                <Image
                  src={
                    'https://res.cloudinary.com/dsuiwxwkg/image/upload/v1727873184/medicine_883407_jolgrg.png'
                  }
                  className="ui-thumb"
                  width={50}
                  height={50}
                  alt="cart-item"
                ></Image>
                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <p className="t-sub truncate">
                    {item?.issue_id?.service_id?.sub_category?.name}{' '}
                    {item?.issue_id?.service_id?.name}
                  </p>
                  <p className="t-cap t-muted">Date and Time</p>
                  <p className="t-body t-num">
                    {new Date(item?.apt_time).toLocaleString('en-GB')}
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
export default UpcomingAppointment;
