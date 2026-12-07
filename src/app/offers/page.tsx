import React from 'react';

type pageProps = object;

const page: React.FC<pageProps> = () => {
  return (
    <div className="ui-state pt-40 text-inherit">
      <p className="t-title">No offers yet</p>
    </div>
  );
};
export default page;
