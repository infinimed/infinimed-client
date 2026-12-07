import React from 'react';
import { FiPhone } from 'react-icons/fi';

interface FloatingCallButtonProps {
  phoneNumber: string;
}

const FloatingCallButton: React.FC<FloatingCallButtonProps> = ({
  phoneNumber,
}) => {
  const handleCallClick = () => {
    window.open(`tel:${phoneNumber}`);
  };

  return (
    <button
      onClick={handleCallClick}
      aria-label="Call IM Health"
      className="fixed bottom-[88px] lg:bottom-6 right-4 lg:right-6 z-40 w-[52px] h-[52px] bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition duration-200 flex items-center justify-center"
    >
      <FiPhone className="text-[22px]" />
    </button>
  );
};

export default FloatingCallButton;
