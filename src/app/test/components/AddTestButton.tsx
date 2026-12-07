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
    <div className="fixed bottom-[88px] left-4 right-4 z-30 lg:static lg:z-auto lg:max-w-[320px]">
      {inCart ? (
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => dispatch(addToCart(testCartItem(test, -1)))}
            className="flex-1 ui-btn ui-btn-outline bg-white text-primary border-primary shadow-lg lg:shadow-none"
          >
            Remove
          </button>
          <Link
            href="/cart"
            className="flex-1 ui-btn bg-primary text-white shadow-lg lg:shadow-none"
          >
            Go to Cart
          </Link>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => dispatch(addToCart(testCartItem(test, 1)))}
          className="ui-btn bg-primary text-white hover:bg-blue-600 active:scale-[0.98] shadow-lg lg:shadow-none"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
};
export default AddTestButton;
