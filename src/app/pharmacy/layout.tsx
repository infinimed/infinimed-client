// import CartButton from '@/components/CartButton';
import Topbar from '@/components/Topbar';

import { ReactNode } from 'react';
import { IoIosArrowBack } from 'react-icons/io';
import CartIconTopbar from '@/components/CartIconTopbar';
import NavbarTop from '@/components/desktop/NavbarTop';
import SideNavbar from '@/components/desktop/SideNavbar';
// import SearchBarSpecific from '@/components/SearchBarSpecific';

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
          title="Pharmacy"
          leftIcon={<IoIosArrowBack fontSize={'24px'} />}
          rightIcon={<CartIconTopbar></CartIconTopbar>}
        ></Topbar>
        {/* <SearchBarSpecific purpose="medicine" /> */}
        <>{children}</>
        {/* <CartButton></CartButton> */}
      </div>
    </>
  );
}
