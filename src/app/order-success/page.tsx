// import Lottie from 'react-lottie';
'use client';
import React from 'react';
import { Check } from 'lucide-react';
// import * as successAnimation from '@/assets/success-animation.json';
import { clearCart } from '@/lib/features/cart/addToCart';
import { useAppDispatch } from '@/lib/hooks';

type pageProps = object;
// const mobileOptions = {
//   loop: true,
//   autoplay: true,
//   animationData: successAnimation,
//   rendererSettings: {
//     preserveAspectRatio: 'xMidYMid slice',
//   },
// };

const Page: React.FC<pageProps> = () => {
  const dispatch = useAppDispatch();
  dispatch(clearCart());
  return (
    <>
      <div
        aria-hidden="true"
        className="w-[72px] h-[72px] rounded-full bg-[#283b77] text-white flex items-center justify-center"
      >
        <Check size={32} strokeWidth={2.5} />
      </div>
      <p className="t-display">We have received your order.</p>
    </>
  );
};
export default Page;
