'use client';
import { useRouter } from 'next/navigation';
import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  const router = useRouter();

  // const [orderSuccessful, setOrderSuccessful] = useState<string>('');
  function handleOrderMore() {
    router.push('/');
  }

  return (
    <div className="ui-page pb-24 lg:pb-0">
      {/* <SearchBarSpecific purpose="medicine" /> */}
      <>{children}</>
      <button
        type="button"
        onClick={handleOrderMore}
        className="ui-btn bg-red-900 lg:max-w-[360px] lg:self-end"
      >
        Cancel Order
      </button>
    </div>
  );
}
