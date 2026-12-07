'use client';
import { IMedicine } from '@/interfaces/IMedicine';
import { addToCart } from '@/lib/features/cart/addToCart';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import React from 'react';

type AddToCartButtonProps = {
  medicine: IMedicine & {
    _id: string;
    generic: {
      name: string;
    };
    name: string;
  };
};

const AddToCartButton: React.FC<AddToCartButtonProps> = ({ medicine }) => {
  const dispatch = useAppDispatch();

  const cart = useAppSelector((state) => state.addToCart.items);

  function handleAddToCart(quantityToAdd: number) {
    dispatch(
      addToCart({
        ...medicine,
        id: medicine._id,
        quantity: quantityToAdd,
        type: 'medicine',
      }),
    );
  }

  return (
    <div className="fixed bottom-[88px] left-4 right-4 z-30 lg:static lg:z-auto lg:max-w-[320px]">
      {cart[medicine._id]?.quantity ? (
        <div className="h-[52px] flex items-center justify-between gap-4 px-1 bg-white rounded-xl shadow-lg lg:shadow-none border border-gray-100">
          <button
            type="button"
            aria-label="Decrease"
            onClick={() => handleAddToCart(-1)}
            className="w-11 h-11 shrink-0 flex items-center justify-center text-xl leading-none text-white bg-primary rounded-full hover:bg-blue-600 active:scale-95 transition-all duration-150"
          >
            −
          </button>

          <div className="flex-1 min-w-[60px] text-center text-base leading-6 font-semibold text-primary t-num">
            {cart[medicine._id as string].quantity}
          </div>

          <button
            type="button"
            aria-label="Increase"
            onClick={() => handleAddToCart(1)}
            className="w-11 h-11 shrink-0 flex items-center justify-center text-xl leading-none text-white bg-primary rounded-full hover:bg-blue-600 active:scale-95 transition-all duration-150"
          >
            +
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => handleAddToCart(1)}
          className="ui-btn bg-primary text-white hover:bg-blue-600 active:scale-[0.98] shadow-lg lg:shadow-none"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
};
export default AddToCartButton;
