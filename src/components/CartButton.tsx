'use client';
import React from 'react';
import { Box, Flex } from '@radix-ui/themes';
import { useAppSelector } from '@/lib/hooks';

type CartButtonProps = object;

const CartButton: React.FC<CartButtonProps> = () => {
  const cart = useAppSelector((state) => state.addToCart.items);

  return (
    <Box className="w-full">
      <Flex
        justify={'center'}
        className="w-full h-[52px] items-center px-5 bg-primary flex text-white text-base leading-6 font-semibold rounded-xl"
      >
        <p className="w-1/2 text-end pr-2">Cart</p>
        <p>|</p>
        <p className="w-1/2 text-start pl-2 t-num">
          {Object.values(cart).reduce(
            (accumulator, currentValue) =>
              accumulator + currentValue.price * currentValue.quantity,
            0,
          )}
          Tk
        </p>
      </Flex>
    </Box>
  );
};
export default CartButton;
