'use client';
import React from 'react';
import Link from 'next/link';
import { ITest, TEST_FALLBACK_IMAGE, testPrice } from '@/interfaces/ITest';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { addToCart } from '@/lib/features/cart/addToCart';

type TestCardProps = {
  test: ITest;
};

/** Cart payload for a test. A test is either in the cart or not: quantity ±1 adds or removes it. */
export const testCartItem = (test: ITest, quantity: 1 | -1) => ({
  id: test._id,
  name: test.name,
  price: testPrice(test),
  image: test.image,
  category_name: test.test_category?.name,
  quantity,
  type: 'test' as const,
});

const TestCard: React.FC<TestCardProps> = ({ test }) => {
  const dispatch = useAppDispatch();
  const inCart = useAppSelector(
    (state) => state.addToCart.items[test._id]?.type === 'test',
  );

  return (
    <div className="ui-flat overflow-hidden h-full min-w-0 flex flex-col">
      <Link href={`/test/${test._id}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="w-full aspect-square object-cover"
          src={test.image || TEST_FALLBACK_IMAGE}
          alt={test.name}
        />
      </Link>
      <div className="p-3 w-full min-w-0 flex-1 flex flex-col gap-2 bg-white">
        <Link
          href={`/test/${test._id}`}
          className="flex-1 min-w-0 flex flex-col gap-2"
        >
          <div className="min-w-0 flex flex-col gap-0.5">
            <h5 className="t-sub truncate text-gray-900">{test.name}</h5>
            <p className="t-cap font-normal t-muted truncate">
              {test.test_category?.name}
            </p>
          </div>
          <p className="mt-auto t-sub t-num">{testPrice(test)} Tk</p>
        </Link>

        <button
          type="button"
          onClick={() => dispatch(addToCart(testCartItem(test, inCart ? -1 : 1)))}
          className={`ui-btn ui-btn-sm w-full border-[1.5px] border-primary ${
            inCart ? 'bg-white text-primary' : 'bg-primary text-white'
          }`}
        >
          {inCart ? 'Remove' : 'Add'}
        </button>
      </div>
    </div>
  );
};
export default TestCard;
