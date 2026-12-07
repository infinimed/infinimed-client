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
        className="relative flex flex-col my-3 mx-2 bg-white shadow-sm border border-slate-200 rounded-lg w-[95vw] sm:w-[33vw] lg:w-[30%] animate-pulse"
      >
        <div className="p-2.5 aspect-video w-full">
          <div className="h-full w-full rounded-md bg-gray-200" />
        </div>
        <div className="p-4 flex items-center justify-between gap-2">
          <div className="h-6 w-2/3 rounded bg-gray-200" />
          {showPrice && <div className="h-6 w-16 rounded bg-gray-200" />}
        </div>
      </div>
    ))}
  </>
);

export default ServiceCardSkeleton;
