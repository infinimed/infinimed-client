'use client';

import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  // const [orderSuccessful, setOrderSuccessful] = useState<string>('');

  return (
    <div className="ui-page pb-24 lg:pb-0">
      {/* <SearchBarSpecific purpose="medicine" /> */}
      <>{children}</>
    </div>
  );
}
