import React from 'react';
import PastNotificationsList from './components/NotificationsList';

type pageProps = object;

const page: React.FC<pageProps> = () => {
  return (
    <div className="ui-page pb-24 lg:pb-0 relative">
      <PastNotificationsList />
    </div>
  );
};
export default page;
