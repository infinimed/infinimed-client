import React from 'react';
import PastOrdersList from './components/PastOrdersList';
import PastTestOrdersList from './components/PastTestOrdersList';
import PastAppointmentsList from './components/PastAppointments';

type pageProps = object;

const page: React.FC<pageProps> = () => {
  return (
    <div className="ui-page pb-24 lg:pb-0 lg:flex lg:flex-row lg:items-start lg:gap-8">
      <div className="flex flex-col gap-6 min-w-0 lg:flex-1">
        <PastOrdersList></PastOrdersList>
        <PastTestOrdersList></PastTestOrdersList>
      </div>
      <div className="min-w-0 lg:flex-1">
        <PastAppointmentsList />
      </div>
    </div>
  );
};
export default page;
