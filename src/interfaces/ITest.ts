export type ITest = {
  _id: string;
  name: string;
  price: number;
  discounted_price?: number;
  description?: string;
  image?: string;
  test_category?: {
    _id: string;
    name: string;
  };
};

export type ITestCategory = {
  _id: string;
  name: string;
};

export type ITestOrderStatus =
  | 'Order Placed'
  | 'Collector Assigned'
  | 'Sample Collected'
  | 'Report Ready'
  | 'Report Delivered'
  | 'Cancelled';

export type ITestOrder = {
  _id: string;
  status: ITestOrderStatus;
  cart_id: {
    _id: string;
    cartItems: {
      _id: string;
      name: string;
      price: number;
    }[];
  };
  address: {
    detail: string;
    lat: number;
    long: number;
  };
  createdAt: string;
  updatedAt: string;
};

export const TEST_FALLBACK_IMAGE =
  'https://res.cloudinary.com/dsuiwxwkg/image/upload/v1740306044/appointment_qrpcom.png';

/** What the customer pays for a test: the discounted price when there is one. */
export const testPrice = (test: Pick<ITest, 'price' | 'discounted_price'>) =>
  test.discounted_price ?? test.price;
