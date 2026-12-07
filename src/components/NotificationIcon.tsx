'use client';
import { getNotificationsCount } from '@/services/getNotifications';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

type NotificationIconProps = object;

const NotificationIcon: React.FC<NotificationIconProps> = () => {
  const [notificationCount, setNotificationCount] = useState(0);

  useEffect(() => {
    getNotificationsCount()
      .then((res) => res.json())
      .then((res) => {
        setNotificationCount(res.count);
      });
  }, []);

  return (
    <Link href={'/notifications'} className="block shrink-0">
      <div className="relative w-11 h-11">
        <Image
          src="https://res.cloudinary.com/dgayarw1f/image/upload/v1745768382/Neomorphic_Icon_set_002-08_q0kryi.svg"
          height={80}
          width={80}
          className="w-11 h-11 rounded-full shadow-md"
          alt=""
        ></Image>

        <div
          className={`${notificationCount > 0 ? 'absolute' : 'hidden'} -top-1 -right-1 min-w-5 h-5 px-1.5 rounded-full bg-indigo-900 text-white text-[11px] leading-5 font-semibold text-center t-num`}
        >
          {' '}
          {notificationCount}
        </div>
      </div>
    </Link>
  );
};
export default NotificationIcon;
