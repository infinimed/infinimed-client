'use client';
import NavbarTop from '@/components/desktop/NavbarTop';
import SideNavbar from '@/components/desktop/SideNavbar';
import Topbar from '@/components/Topbar';
import { useRouter } from 'next/navigation';
import { ReactNode, Suspense } from 'react';
import { IoIosArrowBack } from 'react-icons/io';

export default function Layout({ children }: { children: ReactNode }) {
  const router = useRouter();

  // const [orderSuccessful, setOrderSuccessful] = useState<string>('');
  function handleSeeRunningOrders() {
    router.push('/past-orders');
  }

  return (
    <>
      <Suspense>
        <NavbarTop></NavbarTop>

        <div className="ui-side">
          <SideNavbar></SideNavbar>
        </div>
        {/* <SearchBarSpecific purpose="medicine" /> */}
        <div className="ui-main">
          <Topbar
            title="Order Success"
            leftIcon={<IoIosArrowBack fontSize={'24px'} />}
          ></Topbar>
          <div className="w-full px-4 py-16 flex flex-col items-center gap-8 text-center lg:px-0">
            <>{children}</>
            <button
              type="button"
              onClick={handleSeeRunningOrders}
              className="ui-btn bg-[#283b77] text-white lg:max-w-[320px]"
            >
              See Running Orders
            </button>
          </div>
        </div>
        {/* <CartButton></CartButton> */}
      </Suspense>
    </>
  );
}
