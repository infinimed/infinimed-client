'use client';
import { IUser } from '@/interfaces/IUser';
import { useAppSelector } from '@/lib/hooks';
import { getUser } from '@/services/getUser';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

type ProfilePictureProps = {
  children?: string;
};

const ProfilePicture: React.FC<ProfilePictureProps> = () => {
  const isLoggedIn = useAppSelector((state) => state.setIsLoggedIn);
  const [user, setUser] = useState<IUser>();

  useEffect(() => {
    if (isLoggedIn) {
      getUser()
        .then((res) => res.json())
        .then((res) => setUser(res));
    }
  }, [isLoggedIn]);

  return (
    <div className="w-11 h-11 shrink-0">
      {' '}
      {isLoggedIn === true ? (
        <Link href={'/profile'} className="block w-11 h-11">
          <Image
            src={
              (user?.profile_picture?.toString() as string)?.includes('http')
                ? (user?.profile_picture?.toString() as string)
                : 'https://res.cloudinary.com/dgayarw1f/image/upload/v1745768387/Neomorphic_Icon_set_002-14_lwhw05.svg'
            }
            width={100}
            height={100}
            className="rounded-full w-11 h-11 object-cover border-solid border-2 shadow-md"
            alt=""
          ></Image>
          <p></p>
        </Link>
      ) : (
        <Link href={'/login'} className="block w-11 h-11">
          <Image
            src="https://res.cloudinary.com/dgayarw1f/image/upload/v1745768387/Neomorphic_Icon_set_002-14_lwhw05.svg"
            width={100}
            height={100}
            className="rounded-full w-11 h-11 object-cover shadow-md"
            alt=""
          ></Image>
          <p></p>
        </Link>
      )}
    </div>
  );
};
export default ProfilePicture;
