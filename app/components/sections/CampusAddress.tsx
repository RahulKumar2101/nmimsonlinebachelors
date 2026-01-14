"use client";

import React from "react";

const CampusAddress = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          
          {/* LEFT: ADDRESS CONTENT */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#2b0a1f] leading-tight mb-4">
              NMIMS Mumbai Campus <br /> Address:
            </h2>
            <div className="h-1 w-20 bg-[#2b0a1f] mx-auto lg:mx-0 mb-8 rounded"></div>
            
            <p className="text-gray-800 text-base md:text-lg leading-relaxed max-w-md mx-auto lg:mx-0 font-medium">
              NMIMS CDOE, 2nd Floor, NMIMS Building, V. L., Pherozeshah Mehta Rd, 
              Vile Parle West, Mumbai, Maharashtra 400056
            </p>
          </div>

          {/* RIGHT: IMAGE SECTION */}
          <div className="w-full lg:w-1/2">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
              <img 
                src="https://edukyu.com/Resources/Images/nmimsonlinemba/nmims_ofc.png" 
                alt="NMIMS Mumbai Campus Office" 
                className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* BOTTOM: DISCLAIMER SECTION */}
        <div className="mt-20 border-t border-gray-300 pt-8">
          <p className="text-[11px] md:text-xs text-gray-600 text-center leading-relaxed font-medium">
            <span className="font-bold text-gray-900">Disclaimer:</span> As an Affiliate Enquiry Partner (AEP) of NMIMS CDOE, we display and showcase program information of NMIMS CDOE. 
            Counselling, Admission, Program delivery and examination is solely managed by NMIMS CDOE and as an AEP, we have no role to play in it.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CampusAddress;