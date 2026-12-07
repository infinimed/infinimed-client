import React from 'react';
import Skeleton from '@/components/Skeleton';

const loading: React.FC = () => {
  return (
    <div className="ui-page pb-24 lg:pb-0">
      <Skeleton className="h-8 w-3/4" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Skeleton variant="card" className="h-64" />
        <Skeleton variant="card" className="h-64" />
      </div>
      <Skeleton variant="text" lines={3} />
    </div>
  );
};
export default loading;
