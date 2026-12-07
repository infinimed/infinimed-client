import React from 'react';
import PastOrdersList from './components/PastOrdersList';
import PastTestOrdersList from './components/PastTestOrdersList';
import PastAppointmentsList from './components/PastAppointments';

type pageProps = object;

const page: React.FC<pageProps> = () => {
  return (
    <div className="p-[2vw] lg:p-0 relative w-full lg:flex pb-[9vh]">
      <div className="lg:w-1/2 lg:p-2">
        <PastOrdersList></PastOrdersList>
        <PastTestOrdersList></PastTestOrdersList>
      </div>
      <div className="lg:w-1/2 lg:p-2">
        <PastAppointmentsList />
      </div>
    </div>
  );
};
export default page;
