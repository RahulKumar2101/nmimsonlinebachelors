"use client";

import React from 'react';
import { useModal } from '../../context/ModalContext'; // Ensure this path matches your file structure

const Header = () => {
  // Access the openModal function from your Context API
  const { openModal } = useModal();

  return (
    <header className="w-full bg-[#b90000] py-3 shadow-md sticky top-0 z-[100]">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        
        {/* LEFT: LOGO SECTION */}
        <div className="flex items-center">
          <img 
            src="https://edukyu.com/Resources/Images/nmimsonlinemba/nmims_logo.png" 
            alt="NMIMS Logo" 
            className="h-10 sm:h-16 w-auto object-contain"
          />
        </div>

        {/* RIGHT: DOWNLOAD BUTTON (Triggers Global Modal) */}
        <div>
          <button 
            onClick={openModal} // Trigger the modal here
            className="flex cursor-pointer items-center justify-center gap-2 bg-white text-[#b90000] p-2.5 sm:px-6 sm:py-2.5 rounded-lg font-bold text-sm sm:text-base hover:bg-gray-100 transition-all shadow-md group"
          >
            {/* Icon always visible */}
            <i className="fas fa-file-download text-lg group-hover:scale-110 transition-transform"></i>
            
            {/* Text hidden on mobile, visible on small screens and up */}
            <span className="hidden sm:inline whitespace-nowrap">
              Download Brochure
            </span>
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;