// import CartButton from '@/components/CartButton';

import { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import NavbarTop from '@/components/desktop/NavbarTop';
import SideNavbar from '@/components/desktop/SideNavbar';

export const metadata: Metadata = {
  title: 'Issue',
  description: 'Choose Issue',
};

// import SearchBarSpecific from '@/components/SearchBarSpecific';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <NavbarTop></NavbarTop>
      <div className="ui-side">
        <SideNavbar></SideNavbar>
      </div>
      <div className="ui-main">
        <>{children}</>
      </div>
    </Suspense>
  );
}
