'use client';
// import { ICart } from '@/interfaces/ICart';
import Image from 'next/image';
import React from 'react';
import Counter from './Counter';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { IMedicine } from '@/interfaces/IMedicine';
import { IAppointment } from '@/interfaces/IAppointment';
import {
  addToCart,
  AppointmentCartItem,
  CartItem,
  MedicineCartItem,
} from '@/lib/features/cart/addToCart';
import { TEST_FALLBACK_IMAGE } from '@/interfaces/ITest';
import { to12h } from '@/lib/utils/chamberAvailability';

type OrderItemListProps = {
  children?: string;
};

const ROW = 'flex justify-between items-baseline gap-3';
const CARD =
  'ui-card p-3 lg:p-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4';

/** The cart's item cards. */
export const OrderItems: React.FC = () => {
  const cart = useAppSelector((state) => state.addToCart.items) as Record<
    string,
    CartItem
  >;
  const dispatch = useAppDispatch();

  return (
    <div className="w-full flex flex-col gap-3">
      {Object.values(cart).map((item: CartItem) => {
        if (item.type === 'medicine') {
          return (
            <div className={CARD} key={item.cartKey ?? item.id}>
              <div className="flex-1 min-w-0 flex items-start gap-3">
                <Image
                  src={
                    (item as IMedicine).image ||
                    'https://res.cloudinary.com/dsuiwxwkg/image/upload/v1727873184/medicine_883407_jolgrg.png'
                  }
                  width={56}
                  height={56}
                  alt="cart-item"
                  className="ui-thumb"
                  style={{ objectFit: 'contain' }}
                ></Image>
                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <p className="t-cap t-muted">
                    {(item as IMedicine).generic.name}
                  </p>
                  <p className="t-sub">
                    {(item as IMedicine).name},{(item as IMedicine).brand}
                  </p>
                  <p className="t-cap font-normal t-muted t-num">
                    Unit price: {Number(item.price).toFixed(2)}Tk
                  </p>
                </div>
              </div>
              <div className="flex justify-end shrink-0">
                <Counter
                  quantity={item.quantity}
                  increment={() =>
                    dispatch(
                      addToCart({
                        ...item,
                        id: item.id,
                        quantity: 1,
                        type: 'medicine',
                      } as MedicineCartItem),
                    )
                  }
                  decrement={() =>
                    dispatch(
                      addToCart({
                        ...item,
                        id: item.id,
                        quantity: -1,
                        type: 'medicine',
                      } as MedicineCartItem),
                    )
                  }
                />
              </div>
            </div>
          );
        }
        if (item.type === 'test') {
          return (
            <div className={CARD} key={item.cartKey ?? item.id}>
              <div className="flex-1 min-w-0 flex items-start gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image || TEST_FALLBACK_IMAGE}
                  width={56}
                  height={56}
                  alt={item.name}
                  className="ui-thumb"
                  style={{ objectFit: 'cover' }}
                />
                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <p className="t-cap t-muted">Tests at Home</p>
                  <p className="t-sub">{item.name}</p>
                  <p className="t-cap font-normal t-muted t-num">
                    Price: {Number(item.price).toFixed(2)}Tk
                  </p>
                </div>
              </div>
              <div className="flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => dispatch(addToCart({ ...item, quantity: -1 }))}
                  className="ui-btn ui-btn-sm ui-btn-outline text-primary border-primary"
                >
                  Remove
                </button>
              </div>
            </div>
          );
        }
        if (item.type === 'appointment') {
          return (
            <div className={CARD} key={item.cartKey ?? item.id}>
              <div className="flex-1 min-w-0 flex items-start gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    (item as IAppointment).image ||
                    'https://res.cloudinary.com/dsuiwxwkg/image/upload/v1740306044/appointment_qrpcom.png'
                  }
                  width={72}
                  height={72}
                  alt={(item as IAppointment).service_name || 'service'}
                  className="w-[72px] h-[72px] rounded-xl shrink-0"
                  style={{ objectFit: 'cover' }}
                />
                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <p className="t-sub">
                    {(item as IAppointment).category_name || 'Category'}
                  </p>
                  <p className="t-body text-gray-700">
                    {(item as IAppointment).sub_category_name || 'Sub Category'}
                  </p>
                  <p className="t-body text-gray-700">
                    {(item as IAppointment).service_name}
                  </p>
                  <p className="t-body text-gray-700 t-num">
                    {(item as IAppointment).time_frame.date}
                  </p>
                  <p className="t-body text-gray-700 t-num">
                    {(item as IAppointment).booking_type === 'chamber' ? (
                      <>
                        Chamber visit at{' '}
                        {to12h((item as IAppointment).time_frame.start_time)}
                      </>
                    ) : (
                      <>
                        between {(item as IAppointment).time_frame.start_time}-
                        {(item as IAppointment).time_frame.end_time}
                      </>
                    )}
                  </p>
                  <p className="t-cap font-normal t-muted t-num">
                    Unit price: {Number(item.price).toFixed(2)}Tk
                  </p>
                </div>
              </div>
              <div className="flex justify-end shrink-0">
                {(item as IAppointment).booking_type === 'chamber' ? (
                  <button
                    type="button"
                    className="t-sub text-red-600 px-2"
                    onClick={() =>
                      dispatch(
                        addToCart({
                          ...(item as AppointmentCartItem),
                          cartKey: item.cartKey,
                          quantity: -item.quantity,
                          type: 'appointment',
                        } as AppointmentCartItem),
                      )
                    }
                  >
                    Remove
                  </button>
                ) : (
                  <Counter
                    quantity={item.quantity}
                    valuePrefix="days"
                    increment={() =>
                      dispatch(
                        addToCart({
                          ...(item as AppointmentCartItem),
                          id: item.id,
                          cartKey: item.cartKey,
                          quantity: 1,
                          type: 'appointment',
                        } as AppointmentCartItem),
                      )
                    }
                    decrement={() =>
                      dispatch(
                        addToCart({
                          ...(item as AppointmentCartItem),
                          id: item.id,
                          cartKey: item.cartKey,
                          quantity: -1,
                          type: 'appointment',
                        } as AppointmentCartItem),
                      )
                    }
                  />
                )}
              </div>
            </div>
          );
        }
      })}
    </div>
  );
};

/** Summary, fees, VAT and total for the cart. */
export const OrderTotals: React.FC = () => {
  const cart = useAppSelector((state) => state.addToCart.items) as Record<
    string,
    CartItem
  >;

  return (
    <div className="ui-flat bg-gray-50 p-4 lg:p-5 flex flex-col gap-3">
      <div className={ROW}>
        {' '}
        <p className="t-body t-muted">Summary</p>
        <p className="t-body font-medium t-num">
          {Object.values(cart)
            .reduce((acc, curr) => acc + curr.quantity * curr.price, 0)
            .toFixed(2)}
          Tk
        </p>
      </div>
      {/* <Flex
          justify={'between'}
          className="border-b-2 border-black border-dotted pb-5"
        >
          {' '}
          <p className="font-poppins font-bold text-gray-400">Delivery Fee</p>
          <p className="font-poppins font-bold">{(30).toFixed(2)}Tk</p>
        </Flex> */}
      <div className={ROW}>
        {' '}
        <p className="t-body t-muted">Platform fee</p>
        <p className="t-body font-medium t-num">{30}Tk</p>
      </div>
      <div className={ROW}>
        {' '}
        <p className="t-body t-muted">Vat (15%)</p>
        <p className="t-body font-medium t-num">
          {(
            Object.values(cart).reduce(
              (acc, curr) => acc + curr.quantity * curr.price,
              0,
            ) * 0.15
          ).toFixed(2)}
          Tk
        </p>
      </div>
      <hr className="border-0 border-t border-dashed border-gray-400" />
      <div className={ROW}>
        {' '}
        <p className="t-sub">Total</p>
        <p className="t-title t-num">
          {(
            Object.values(cart).reduce(
              (acc, curr) => acc + curr.quantity * curr.price,
              0,
            ) *
              1.15 +
            30
          ).toFixed(2)}{' '}
          Tk
        </p>
      </div>
    </div>
  );
};

const OrderItemList: React.FC<OrderItemListProps> = () => {
  return (
    <div className="w-full flex flex-col gap-3">
      <OrderItems></OrderItems>
      <OrderTotals></OrderTotals>
    </div>
  );
};
export default OrderItemList;
