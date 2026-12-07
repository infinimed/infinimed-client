import Topbar from '@/components/Topbar';

import { ReactNode } from 'react';
import { IoIosArrowBack } from 'react-icons/io';
import CartIconTopbar from '@/components/CartIconTopbar';
import NavbarTop from '@/components/desktop/NavbarTop';
import SideNavbar from '@/components/desktop/SideNavbar';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <NavbarTop></NavbarTop>

      <div className="ui-side">
        <SideNavbar></SideNavbar>
      </div>
      <div className="ui-main">
        <Topbar
          title="Tests at Home"
          leftIcon={<IoIosArrowBack fontSize={'24px'} />}
          rightIcon={<CartIconTopbar></CartIconTopbar>}
        ></Topbar>
        <>{children}</>
      </div>
    </>
  );
}
