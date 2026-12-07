'use client';
import NavbarTop from '@/components/desktop/NavbarTop';
import SideNavbar from '@/components/desktop/SideNavbar';
import Topbar from '@/components/Topbar';
import { useAppSelector } from '@/lib/hooks';

import { changeOrderFormat } from '@/lib/utils/changeOrderFormat.processing';
import { createOrder } from '@/services/createOrder';
import { OrderTotals } from '@/components/OrderItemList';
import SelectAreaOrder from '@/components/SelectAreaOrder';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ReactNode, useState } from 'react';
import { IoIosArrowBack } from 'react-icons/io';
import loader from '@/assets/loader.svg';

export default function Layout({ children }: { children: ReactNode }) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const isLoggedIn = useAppSelector((state) => state.setIsLoggedIn);
  const cart = useAppSelector((state) => state.addToCart);
  const area = useAppSelector((state) => state.area);

  function handleOrderMore() {
    router.push('/');
  }
  async function handlePlaceOrder() {
    if (!isLoggedIn) {
      router.push('/login?from_cart=true');
      return;
    }
    if (!area?.detail || !area?.geocode?.lat || !area?.geocode?.long) {
      setError('Please select a delivery area before placing your order');
      router.push('/add-area');
      return;
    }
    setLoading(true);
    setError(undefined);
    const processedOrderItems = changeOrderFormat(cart, {
      detail: area.detail,
      lat: area.geocode.lat,
      long: area.geocode.long,
    });
    try {
      const response = await createOrder(processedOrderItems);
      const order = await response.json().catch(() => ({}));
      // e.g. a chamber visit outside the doctor's hours: nothing was placed.
      if (!response.ok) {
        setLoading(false);
        setError(
          order?.message || 'Could not place your order. Please try again',
        );
        return;
      }
      router.push(`/order-success?order_id = ${order._id}`);
    } catch (error) {
      setLoading(false);
      setError(`Server Error : ${error}. Please try again`);
    }
  }
  return (
    <>
      <NavbarTop></NavbarTop>

      <div className="ui-side">
        <SideNavbar></SideNavbar>
      </div>
      <div className="ui-main">
        <Topbar
          title="Cart"
          leftIcon={<IoIosArrowBack fontSize={'24px'} />}
        ></Topbar>
        <div className="ui-page pb-24 lg:pb-0 lg:flex lg:flex-row lg:gap-8 lg:items-start">
          <>{children}</>
          <aside className="w-full min-w-0 flex flex-col gap-6 lg:flex-[2] lg:max-w-[380px]">
            <OrderTotals></OrderTotals>
            <div className="flex flex-col gap-3">
              <SelectAreaOrder></SelectAreaOrder>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => router.push('add-area')}
                  className="flex-1 ui-btn ui-btn-outline px-2 text-[15px] bg-white text-[#283b77] border-[#283b77]"
                >
                  Change Area
                </button>
                <button
                  type="button"
                  onClick={handleOrderMore}
                  className="flex-1 ui-btn ui-btn-outline px-2 text-[15px] bg-white text-[#283b77] border-[#283b77]"
                >
                  Order more
                </button>
              </div>
            </div>
            {error && <div className="text-sm text-red-600">{error}</div>}
            <button
              type="button"
              onClick={handlePlaceOrder}
              className="ui-btn bg-[#283b77] text-white"
            >
              {loading ? (
                <Image
                  className="w-8 h-8 text-white"
                  src={loader}
                  alt="loader"
                />
              ) : (
                <p>Place Order</p>
              )}
            </button>
          </aside>
        </div>
      </div>
    </>
  );
}
