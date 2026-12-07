import Topbar from '@/components/Topbar';

import { ReactNode } from 'react';
import { IoIosArrowBack } from 'react-icons/io';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Topbar
        title="Past Issues"
        leftIcon={<IoIosArrowBack fontSize={'24px'} />}
      ></Topbar>
      <>{children}</>
    </>
  );
}
