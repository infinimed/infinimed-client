import React from 'react';
import OrderDetails from './(components)/OrderDetails';

type pageProps = object;

const page: React.FC<pageProps> = () => {
  return (
    <div className="ui-page pb-24 lg:pb-0 relative">
      <OrderDetails />
    </div>
  );
};
export default page;
