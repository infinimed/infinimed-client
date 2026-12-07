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
    <div className="w-[45vw] lg:w-[15vw] h-full flex flex-col bg-white border border-gray-200 rounded-lg shadow-lg">
      <Link href={`/test/${test._id}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="w-full aspect-square object-cover rounded-t-lg"
          src={test.image || TEST_FALLBACK_IMAGE}
          alt={test.name}
        />
      </Link>
      <div className="p-5 w-full flex-1 flex flex-col bg-white rounded-b-lg">
        <Link href={`/test/${test._id}`} className="flex-1 flex flex-col">
          <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 break-words">
            {test.name}
          </h5>
          <p className="mb-3 font-normal text-gray-700">
            {test.test_category?.name}
          </p>
          <p className="mt-auto font-poppins font-bold text-xl mb-4">
            {testPrice(test)}Tk
          </p>
        </Link>

        <button
          type="button"
          onClick={() => dispatch(addToCart(testCartItem(test, inCart ? -1 : 1)))}
          className={`w-full px-3 py-2 text-lg font-poppins text-center rounded-lg border-2 border-primary ${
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
