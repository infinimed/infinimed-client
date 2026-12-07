'use client';
import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="relative w-full">
        <>{children}</>
      </div>
    </>
  );
}
