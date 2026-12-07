'use client';
import { useRouter } from 'next/navigation';
import React from 'react';

type TopbarProps = {
  leftIcon?: React.ReactNode;
  title?: string;
  rightIcon?: React.ReactNode;
};

const Topbar = ({ leftIcon, title, rightIcon }: TopbarProps) => {
  const router = useRouter();

  return (
    <div className="w-full flex items-center justify-between h-14 px-2 bg-white border-b border-gray-100 lg:h-auto lg:px-0 lg:pb-6 lg:border-0 lg:justify-start lg:gap-2">
      {/* Left Icon Section */}
      {leftIcon ? (
        <button
          type="button"
          aria-label="Back"
          onClick={() => {
            router.back();
          }}
          className="w-11 h-11 flex items-center justify-center rounded-full lg:-ml-3 hover:bg-gray-100"
        >
          {leftIcon}
        </button>
      ) : (
        <div className="w-11 lg:hidden"></div>
      )}

      <div className="flex-1 min-w-0 flex justify-center lg:justify-start">
        {title && (
          <h1 className="text-[17px] leading-6 font-semibold truncate lg:text-[24px] lg:leading-8 lg:tracking-[-0.01em]">
            {title}
          </h1>
        )}
      </div>

      <div className="min-w-11 shrink-0 flex justify-end pl-1 lg:hidden">
        {rightIcon ? <div>{rightIcon}</div> : <div></div>}
      </div>
    </div>
  );
};

export default Topbar;
