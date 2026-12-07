'use client';
import Image from 'next/image';
import React from 'react';

import { useAppSelector } from '@/lib/hooks';
import Link from 'next/link';

type CartIconTopbarProps = { compact?: boolean };

const CartIconTopbar: React.FC<CartIconTopbarProps> = ({ compact }) => {
  const cartItems = useAppSelector((state) => state.addToCart.items);
  const total = Object.values(cartItems)
    .reduce(
      (accumulator, currentValue) =>
        accumulator + currentValue.price * currentValue.quantity,
      0,
    )
    .toFixed(2);
  const icon =
    'https://res.cloudinary.com/american-international-university-bangladesh/image/upload/v1746971249/Neomorphic_Icon_set_002-12_o9guhx.svg';

  if (compact) {
    return (
      <Link href={'/cart'} className="relative block shrink-0 w-11 h-11">
        <Image
          width={'100'}
          height={'100'}
          className="w-11 h-11 rounded-full shadow-md"
          src={icon}
          alt="cart"
        />
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-4 px-1.5 rounded-full border border-indigo-900 bg-white text-[10px] leading-[14px] font-semibold t-num text-indigo-900 whitespace-nowrap">
          {total} Tk
        </span>
      </Link>
    );
  }

  return (
    <Link href={'/cart'} className="block shrink-0">
      <div className="h-11 rounded-full border-[1.5px] border-indigo-900 text-indigo-900 bg-white pl-1.5 pr-3 inline-flex items-center gap-1 whitespace-nowrap">
        <Image
          width={'100'}
          height={'100'}
          className="w-8 h-8 shrink-0 rounded-full"
          src={icon}
          alt="cart"
        />
        <span className="text-xs leading-4 font-semibold t-num text-indigo-900">
          {total} Tk
        </span>
      </div>
    </Link>
  );
};
export default CartIconTopbar;
