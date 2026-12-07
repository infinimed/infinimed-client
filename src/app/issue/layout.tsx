// import CartButton from '@/components/CartButton';

import NavbarTop from '@/components/desktop/NavbarTop';
import SideNavbar from '@/components/desktop/SideNavbar';
import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Issue',
  description: 'Choose Issue',
};

// import SearchBarSpecific from '@/components/SearchBarSpecific';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <div>
        <NavbarTop />
        <div className="ui-side">
          <SideNavbar />
        </div>
        {/* <SearchBarSpecific purpose="medicine" /> */}
        <div className="ui-main">
          <>{children}</>
        </div>
        {/* <CartButton></CartButton> */}
      </div>
    </Suspense>
  );
}
