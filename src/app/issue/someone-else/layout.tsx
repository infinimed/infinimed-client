import Topbar from '@/components/Topbar';

import { ReactNode } from 'react';
import { IoIosArrowBack } from 'react-icons/io';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="lg:hidden">
        <Topbar
          title="Someone Else"
          leftIcon={<IoIosArrowBack fontSize={'24px'} />}
        ></Topbar>
      </div>
      <>{children}</>
    </>
  );
}
