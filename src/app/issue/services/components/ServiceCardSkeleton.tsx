import React from 'react';

/** Placeholder grid shaped like the service cards, shown while they load. */
const ServiceCardSkeleton: React.FC<{
  count?: number;
  showPrice?: boolean;
}> = ({ count = 6, showPrice = false }) => (
  <>
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        aria-hidden
        className="ui-flat overflow-hidden flex flex-col min-w-0 animate-pulse"
      >
        <div className="aspect-[16/10] w-full bg-gray-200" />
        <div className="p-3 flex flex-col gap-1">
          <div className="h-[22px] w-2/3 rounded bg-gray-200" />
          {showPrice && <div className="h-[22px] w-16 rounded bg-gray-200" />}
        </div>
      </div>
    ))}
  </>
);

export default ServiceCardSkeleton;
