"use client";

import React from 'react';
import { useModal } from '../../context/ModalContext'; 

const Specialisations = () => {
  const { openModal } = useModal();

  const specialisations = [
    {
      title: "Finance",
      image: "https://edukyu.com/Resources/Images/nmimsonlinemba/business-management.jfif",
      fees: "₹1,31,000",
      points: [
        "Financial Planning & Analysis",
        "Investment & Risk Management",
        "Corporate & Banking Finance"
      ]
    },
    {
      title: "Marketing",
      image: "https://edukyu.com/Resources/Images/nmimsonlinemba/marketingmanagement.jfif",
      fees: "₹1,31,000",
      points: [
        "Brand & Product Strategy",
        "Digital & Social Marketing",
        "Consumer Behaviour Analysis"
      ]
    },
    {
      title: "Analytics",
      image: "https://edukyu.com/Resources/Images/nmimsonlinemba/hr.jfif",
      fees: "₹1,45,000",
      points: [
        "Business Analysis",
        "Reporting & Visualization",
        "Predictive Decision Making"
      ]
    },
  ];

  return (
    <section className="bg-[#f8fafc] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-[#3d1a33] text-center mb-12">
          Specialisation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {specialisations.map((spec, index) => (
            <div 
              key={index} 
              onClick={openModal}
              className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-2xl cursor-pointer group active:scale-[0.99]"
            >
              {/* Image Section */}
              <div className="h-48 w-full overflow-hidden relative">
                <img 
                  src={spec.image} 
                  alt={spec.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-[#3d1a33] mb-1 group-hover:text-[#b91c1c] transition-colors">
                  {spec.title}
                </h3>

                {/* Fees Section from Image */}
                <p className="text-[#b91c1c] font-bold text-sm mb-4">
                  Fees: {spec.fees}
                </p>
                
                <ul className="space-y-2 mb-8 flex-grow">
                  {spec.points.map((point, idx) => (
                    <li key={idx} className="text-gray-600 text-xs flex items-start">
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-3">
                  <button 
                    onClick={(e) => { e.stopPropagation(); openModal(); }}
                    className="flex-1 cursor-pointer bg-[#b91c1c] text-white py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 text-xs font-semibold hover:bg-red-800 transition-all active:scale-95 shadow-md"
                  >
                    <i className="fas fa-file-download"></i>
                    Brochure
                  </button>
                  
                  <button 
                    onClick={(e) => { e.stopPropagation(); openModal(); }}
                    className="flex-1 cursor-pointer bg-[#f1e7ec] text-[#3d1a33] py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 text-xs font-semibold hover:bg-[#e8d5df] transition-all active:scale-95 shadow-md"
                  >
                    <i className="fas fa-envelope"></i>
                    Enquire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialisations;