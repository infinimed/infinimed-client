import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { IoIosArrowBack } from 'react-icons/io';
import NavbarTop from '@/components/desktop/NavbarTop';
import SideNavbar from '@/components/desktop/SideNavbar';
import Topbar from '@/components/Topbar';

export const metadata: Metadata = {
  title: 'Verify Phone',
  description: 'Enter your verification code',
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <NavbarTop></NavbarTop>

      <div className="ui-side">
        <SideNavbar></SideNavbar>
      </div>
      <div className="ui-main">
        <div className="lg:hidden">
          <Topbar
            title="Verify Phone"
            leftIcon={<IoIosArrowBack fontSize={'24px'} />}
          ></Topbar>
        </div>
        <>{children}</>
      </div>
    </>
  );
}
