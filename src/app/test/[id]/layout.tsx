import Topbar from '@/components/Topbar';
import { ReactNode } from 'react';
import { IoIosArrowBack } from 'react-icons/io';

import type { Metadata } from 'next';
import CartIconTopbar from '@/components/CartIconTopbar';
import NavbarTop from '@/components/desktop/NavbarTop';
import SideNavbar from '@/components/desktop/SideNavbar';

export const metadata: Metadata = {
  title: 'Test',
  description: '',
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <NavbarTop></NavbarTop>

      <div className="ui-side">
        <SideNavbar></SideNavbar>
      </div>
      <div className="ui-main">
        <Topbar
          title="Test"
          leftIcon={<IoIosArrowBack fontSize={'24px'} />}
          rightIcon={<CartIconTopbar></CartIconTopbar>}
        ></Topbar>
        <div className="pb-40 lg:pb-0">{children}</div>
      </div>
    </>
  );
}
