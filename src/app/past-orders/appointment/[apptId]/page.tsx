import React from 'react';
import AppointmentDetails from './(components)/ApppointmentDetails';

type pageProps = object;

const page: React.FC<pageProps> = () => {
  return (
    <div className="ui-page pb-24 lg:pb-0 relative">
      <AppointmentDetails />
    </div>
  );
};
export default page;
