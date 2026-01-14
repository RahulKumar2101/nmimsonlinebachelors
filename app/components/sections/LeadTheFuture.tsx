"use client"; // This marks the component as a Client Component to fix the error

import React from 'react';

const LeadTheFuture = () => {
  const features = [
    {
      title: "Live Interactive & Recorded Lectures",
      description: "24/7 access to all content, including recorded sessions of lectures",
      icon: "fa-solid fa-laptop-file"
    },
    {
      title: "High Focus on Academic Excellence",
      description: "600+ faculty members, including academicians and industry experts Globally curated curriculum",
      icon: "fa-solid fa-user-graduate"
    },
    {
      title: "Dynamic, Application Oriented Assessment",
      description: "Computer-based exams at designated centres all over India",
      icon: "fa-solid fa-file-pen"
    },
    {
      title: "Convenient Payment Option",
      description: "Flexible payment options with loan facility",
      icon: "fa-solid fa-credit-card"
    },
    {
      title: "Latest Tech Based Learning Systems",
      description: "Excellent mobile application based learning platform Facilities like recorded lectures & eBooks",
      icon: "fa-solid fa-mobile-screen-button"
    },
    {
      title: "Best-in-class Student Services",
      description: "Multiple touchpoints; email, toll free no. and live chat Dedicated student support team",
      icon: "fa-solid fa-headset"
    },
    {
      title: "Career Services",
      description: "Unique services offering career development & assistance Right mentoring and guidance",
      icon: "fa-solid fa-briefcase"
    }
  ];

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-[#3b1630]">Lead the Future</h2>
          <div className="w-16 h-1 bg-[#caa84a] mx-auto mt-4 rounded"></div>
        </div>

        {/* Slider Container: 
          Using Tailwind's 'no-scrollbar' logic directly in the class 
          or standard overflow hidden properties.
        */}
        <div 
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scroll-smooth"
          style={{ 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch' 
          }}
        >
          {features.map((feature, index) => (
            <article 
              key={index} 
              className="flex-none w-[85%] sm:w-[45%] lg:w-[23%] h-[300px] rounded-lg overflow-hidden shadow-lg flex flex-col snap-start"
            >
              {/* Card Top (Purple) */}
              <div className="bg-[#34142a] p-5 h-[120px] flex flex-col justify-between relative">
                <h3 className="text-white text-lg font-semibold leading-snug pr-10">
                  {feature.title}
                </h3>
                <div className="absolute right-4 bottom-4 text-3xl text-white/80">
                  <i className={feature.icon}></i>
                </div>
              </div>

              {/* Card Bottom (Gold) */}
              <div className="bg-[#d0aa60] p-6 flex-1">
                <p className="text-[#231815] text-sm font-medium leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadTheFuture;