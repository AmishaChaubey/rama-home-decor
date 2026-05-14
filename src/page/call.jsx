import React from 'react';
import { FiPhone } from 'react-icons/fi';

const CallIcon = () => {
  const handleCallClick = () => {
    const phoneNumber = '+919667091675';
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <div className="fixed bottom-5 left-5 z-[9999]">
      <div className="relative group">
        <button
          onClick={handleCallClick}
          className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 ease-in-out active:scale-95 relative z-10 cursor-pointer"
          aria-label="Call us"
        >
          <FiPhone className="w-8 h-8 text-white" />
        </button>

        <div className="absolute inset-0 w-14 h-14 bg-red-400 rounded-full animate-ping opacity-20 pointer-events-none"></div>

        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-red-600 text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          Call us
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-red-600"></div>
        </div>
      </div>
    </div>
  );
};

export default CallIcon;