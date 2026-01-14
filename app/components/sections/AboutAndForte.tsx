"use client";

import React from "react";
import { useModal } from "../../context/ModalContext"; // Path to your Modal Context

const AboutAndForte = () => {
  // Access the global modal trigger
  const { openModal } = useModal();

  const forteData = [
    {
      label: "Hiring Partners",
      value: "500+",
      icon: "fa-solid fa-house-chimney-user",
      bgColor: "bg-[#4a243e]", // Dark Purple
    },
    {
      label: "Alumni across world",
      value: "82,000+",
      icon: "fa-solid fa-user-graduate",
      bgColor: "bg-[#d0aa60]", // Gold/Yellow
    },
    {
      label: "Firms hired our alumni",
      value: "8000+",
      icon: "fa-solid fa-location-dot",
      bgColor: "bg-[#4a243e]", // Dark Purple
    },
  ];

  return (
    <section className="relative w-full py-16 lg:py-24 overflow-hidden">
      {/* Background Image with Fixed/Parallax Effect */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-fixed"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1565502663138-84933158ca50?q=80&w=1932&auto=format&fit=crop')" 
        }}
      >
        <div className="absolute inset-0 bg-black/75 backdrop-blur-[1px]"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* About Section Content */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#d0aa60] mb-4">About</h2>
          <div className="h-0.5 w-12 bg-[#d0aa60] mx-auto mb-8"></div>
          
          <div className="space-y-6 text-white text-xs md:text-sm leading-relaxed max-w-4xl mx-auto font-medium opacity-90">
            <p>
              NMIMS CDOE is the distance and online education centre of NMIMS University. 
              NMIMS CDOE began its ODL & OL journey in 2013 with a state of the art learning 
              management system to provide interactive learning on connected platforms 24/7.
            </p>
            <p>
              NMIMS CDOE is changing the dynamics of higher education delivery in India 
              while empowering students across India and enabling them to fulfil their 
              dreams and aspirations.
            </p>
          </div>
        </div>

        {/* Forte Section Content */}
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#d0aa60] mb-4 uppercase tracking-wide">
            NMIMS CDOE Forte
          </h2>
          <div className="h-0.5 w-16 bg-white mx-auto mb-10"></div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {forteData.map((item, index) => (
              <div 
                key={index} 
                className={`${item.bgColor} rounded-xl p-8 flex flex-col items-center justify-center shadow-2xl transition-transform hover:scale-105`}
              >
                <div className={`text-2xl mb-4 ${item.bgColor === 'bg-[#d0aa60]' ? 'text-gray-800' : 'text-white/80'}`}>
                  <i className={item.icon}></i>
                </div>
                <div className={`text-2xl md:text-3xl font-black mb-1 ${item.bgColor === 'bg-[#d0aa60]' ? 'text-gray-900' : 'text-white'}`}>
                  {item.value}
                </div>
                <div className={`text-[10px] uppercase font-bold tracking-widest ${item.bgColor === 'bg-[#d0aa60]' ? 'text-gray-700' : 'text-white/60'}`}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* Consultation Button triggering Global Modal */}
          <div className="flex justify-center">
            <button 
              onClick={openModal}
              className="bg-white cursor-pointer text-gray-900 px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest flex items-center gap-3 shadow-xl hover:bg-gray-100 transition-all active:scale-95"
            >
              <i className="fa-solid fa-envelope text-sm"></i>
              Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutAndForte;