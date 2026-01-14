"use client";

import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-[#801020] py-4 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* FLOATING ACTION BUTTONS with Spacing & Animation */}
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-5">
          {/* Call Button */}
          <a 
            href="tel:+918336889553" 
            className="bg-blue-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95 animate-bounce"
            title="Call Us"
          >
            <i className="fa-solid fa-phone text-2xl"></i>
          </a>

          {/* WhatsApp Button */}
          <a 
            href="https://wa.me/918336889553" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#25d366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95 animate-bounce"
            title="WhatsApp Us"
          >
            <i className="fa-brands fa-whatsapp text-3xl"></i>
          </a>
        </div>

        {/* SINGLE LINE CENTERED CONTENT */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 text-white text-[10px] md:text-[11px] font-normal text-center">
          
          <span className="whitespace-nowrap">© {currentYear} All Rights Reserved.</span>
          
          <span className="hidden md:inline mx-1">|</span>
          
          <div className="flex items-center gap-1">
            <a 
              href="https://edukyu.com/privacy-policy" 
              target="_blank" 
              className="hover:underline transition-all underline-offset-2"
            >
              Privacy Policy
            </a>
            
            <span className="mx-1">||</span>
            
            <a 
              href="https://edukyu.com/terms-condition" 
              target="_blank" 
              className="hover:underline transition-all underline-offset-2"
            >
              Terms and Conditions
            </a>
          </div>
          
        </div>

      </div>
    </footer>
  );
};

export default Footer;