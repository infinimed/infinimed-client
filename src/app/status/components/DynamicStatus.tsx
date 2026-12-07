'use client';
import React from 'react';
import LottieAnimation from '@/app/status/components/LottieAnimation';
import waiting from '@/../public/lottiefiles/waiting.json';

const DynamicStatus: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 min-h-screen px-4 py-6">
      <h1 className="t-display">Waiting for call</h1>
      <LottieAnimation
        animationData={waiting}
        loop={true}
        autoplay={true}
        className="max-w-sm w-full h-auto"
      />
      <p className="t-body text-center text-gray-700">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </p>
    </div>
  );
};

export default DynamicStatus;
