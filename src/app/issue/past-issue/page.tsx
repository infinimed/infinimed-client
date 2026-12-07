import React from 'react';

import PastIssuesList from './components/PastIssues';

type pageProps = object;

const page: React.FC<pageProps> = () => {
  return (
    <div className="ui-page pt-4 lg:pt-0 pb-24 lg:pb-0">
      <PastIssuesList />
    </div>
  );
};
export default page;
