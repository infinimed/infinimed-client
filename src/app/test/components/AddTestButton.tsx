'use client';
import { ITest } from '@/interfaces/ITest';
import { testCartItem } from '@/components/TestCard';
import { addToCart } from '@/lib/features/cart/addToCart';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import Link from 'next/link';
import React from 'react';

type AddTestButtonProps = {
  test: ITest;
};

const AddTestButton: React.FC<AddTestButtonProps> = ({ test }) => {
  const dispatch = useAppDispatch();
  const inCart = useAppSelector(
    (state) => state.addToCart.items[test._id]?.type === 'test',
  );

  return (
    <div className="fixed bottom-[12vh] left-1/2 transform -translate-x-1/2 w-[90vw] max-w-md lg:w-[28vw] lg:max-w-sm">
      {inCart ? (
        <div className="flex gap-3 bg-white rounded-2xl shadow-lg p-3 border border-gray-100">
          <button
            onClick={() => dispatch(addToCart(testCartItem(test, -1)))}
            className="flex-1 bg-white text-primary border-2 border-primary font-poppins font-bold text-xl py-3 rounded-2xl"
          >
            Remove
          </button>
          <Link
            href="/cart"
            className="flex-1 bg-primary text-white font-poppins font-bold text-xl py-3 rounded-2xl text-center"
          >
            Go to Cart
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
          <button
            onClick={() => dispatch(addToCart(testCartItem(test, 1)))}
            className="w-full bg-primary text-white font-poppins font-bold text-xl py-4 rounded-2xl hover:bg-blue-600 active:scale-[0.98] transition-all duration-150 shadow-md"
          >
            Add to Cart
          </button>
        </div>
      )}
    </div>
  );
};
export default AddTestButton;
