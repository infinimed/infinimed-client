import TestBrowser from '@/components/TestBrowser';
import React from 'react';

const page: React.FC = () => {
  return (
    <div className="ui-page gap-4 pb-24 lg:pb-0">
      <TestBrowser></TestBrowser>
    </div>
  );
};
export default page;
