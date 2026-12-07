'use client';
import NavbarTop from '@/components/desktop/NavbarTop';
import SideNavbar from '@/components/desktop/SideNavbar';
import Topbar from '@/components/Topbar';

import { ReactNode } from 'react';
import { IoIosArrowBack } from 'react-icons/io';

export default function Layout({ children }: { children: ReactNode }) {
  // const [orderSuccessful, setOrderSuccessful] = useState<string>('');

  return (
    <>
      <NavbarTop></NavbarTop>

      <div className="ui-side">
        <SideNavbar></SideNavbar>
      </div>

      <div className="ui-main">
        <Topbar
          title="Notifications"
          leftIcon={<IoIosArrowBack fontSize={'24px'} />}
        ></Topbar>
        <>{children}</>
      </div>
    </>
  );
}
