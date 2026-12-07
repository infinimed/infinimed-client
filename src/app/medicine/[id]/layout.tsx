// import SearchBarSpecific from '@/components/SearchBarSpecific';
import Topbar from '@/components/Topbar';
import { ReactNode } from 'react';
import { IoIosArrowBack } from 'react-icons/io';

import type { Metadata } from 'next';
import NavbarTop from '@/components/desktop/NavbarTop';
import SideNavbar from '@/components/desktop/SideNavbar';

export const metadata: Metadata = {
  title: 'Medicine',
  description: '',
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <NavbarTop></NavbarTop>

      <div className="ui-side">
        <SideNavbar></SideNavbar>
      </div>
      {/* <SearchBarSpecific purpose="medicine" /> */}
      <div className="ui-main">
        <Topbar
          title="Medicine"
          leftIcon={<IoIosArrowBack fontSize={'24px'} />}
        ></Topbar>
        {/* <SearchBarSpecific /> */}
        <div className="pb-40 lg:pb-0">{children}</div>
      </div>
    </>
  );
}
