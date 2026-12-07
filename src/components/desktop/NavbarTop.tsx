import { Flex } from '@radix-ui/themes';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import SelectArea from '../SelectArea';
import SearchBarSpecific from './SearchBarSpecific';
import NotificationIcon from '../NotificationIcon';
import CartIconTopbar from '../CartIconTopbar';
import ProfilePicture from '../ProfilePicture';

type NavbarTopProps = {
  children?: string;
};

const NavbarTop: React.FC<NavbarTopProps> = () => {
  return (
    <div className="hidden lg:block fixed top-0 left-0 w-full h-16 px-6 bg-white z-20 border-b border-gray-200">
      <Flex className="h-full gap-6" justify={'between'} align={'center'}>
        <Link href={'/'} className="shrink-0">
          <Image
            src="https://res.cloudinary.com/dgayarw1f/image/upload/v1730292454/dvhuah5tzhgysxl2lxds.png"
            width={40}
            height={40}
            className="w-10 h-10 object-contain"
            alt=""
          ></Image>
          <p></p>
        </Link>
        <p className="text-[13px] leading-[18px] font-semibold text-gray-700 shrink-0">
          Hello,
          <br /> Welcome to IM Health
        </p>

        <SelectArea></SelectArea>

        <SearchBarSpecific></SearchBarSpecific>
        <Flex className="gap-3 shrink-0" justify={'between'} align={'center'}>
          <CartIconTopbar></CartIconTopbar>
          <NotificationIcon></NotificationIcon>
          <ProfilePicture></ProfilePicture>
        </Flex>
      </Flex>
    </div>
  );
};
export default NavbarTop;
