'use client';
import React from 'react';
import { IMedicine } from '@/interfaces/IMedicine';
import Image from 'next/image';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { addToCart } from '@/lib/features/cart/addToCart';

type MedicineCardProps = {
  medicine: IMedicine & {
    _id: string;
    generic: {
      name: string;
    };
    name: string;
  };
};

const MedicineCard: React.FC<MedicineCardProps> = ({ medicine }) => {
  const dispatch = useAppDispatch();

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

  const cart = useAppSelector((state) => state.addToCart.items);

  // "General" is the import placeholder for medicines with no known generic.
  const rawGeneric = medicine?.generic?.name?.trim();
  const genericName =
    rawGeneric && rawGeneric.toLowerCase() !== 'general' ? rawGeneric : '';

  return (
    <div className="ui-flat overflow-hidden h-full min-w-0 flex flex-col dark:bg-gray-800 dark:border-gray-700">
      <Link href={`/medicine/${medicine?._id}`}>
        <Image
          width={300}
          height={300}
          className="w-full aspect-square object-contain p-2 bg-gray-400"
          src={
            medicine.image ||
            'https://res.cloudinary.com/dsuiwxwkg/image/upload/v1727873184/medicine_883407_jolgrg.png'
          }
          alt="medicine image"
        />
      </Link>
      <div className="p-3 w-full min-w-0 flex-1 flex flex-col gap-2 bg-white">
        <Link
          href={`/medicine/${medicine?._id}`}
          className="flex-1 min-w-0 flex flex-col gap-2"
        >
          <div className="min-w-0 flex flex-col gap-0.5">
            <h5 className="t-sub truncate text-gray-900 dark:text-white">
              {medicine?.name}
            </h5>

            {genericName && (
              <p
                className="t-cap font-normal truncate text-primary"
                title={genericName}
              >
                {genericName}
              </p>
            )}

            <p className="t-cap font-normal t-muted truncate">
              {' '}
              {medicine?.brand}
            </p>
          </div>
          <p className="mt-auto t-sub t-num">{medicine?.price} Tk</p>
        </Link>

        {cart[medicine._id]?.quantity ? (
          <div className="w-full h-11 flex items-center border border-gray-300 rounded-xl overflow-hidden">
            <button
              type="button"
              aria-label="Decrease"
              onClick={() => handleAddToCart(-1)}
              className="w-11 h-11 shrink-0 flex items-center justify-center text-lg leading-none text-white bg-primary hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              -
            </button>
            <div className="flex-1 min-w-0 text-center text-sm font-medium t-num">
              {cart[medicine?._id as string]?.quantity}
            </div>

            <button
              type="button"
              aria-label="Increase"
              onClick={() => handleAddToCart(1)}
              className="w-11 h-11 shrink-0 flex items-center justify-center text-lg leading-none text-white bg-primary hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              +
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => handleAddToCart(1)}
            className="ui-btn ui-btn-sm w-full text-white bg-primary hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Add
          </button>
        )}
      </div>
    </div>
  );
};
export default MedicineCard;
