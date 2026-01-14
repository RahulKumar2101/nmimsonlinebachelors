"use client";

import React, { useState } from "react";

const ProgramLearnMore = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData = [
    {
      question: "What is the mode of learning?",
      answer: "The program is delivered in a 100% online mode through live interactive classes and recorded lectures accessible 24/7 via the student portal."
    },
    {
      question: "Is the degree recognised?",
      answer: "Yes, the degree is awarded by NMIMS (Deemed-to-be University) and is fully UGC-DEB approved, holding equal value to a regular degree."
    },
    {
      question: "What is the program duration?",
      answer: "The MBA program typically has a duration of 2 years (4 semesters), but students are provided with a flexibility window of up to 4 years to complete it."
    },
    {
      question: "Are exams conducted online?",
      answer: "Exams are computer-based and are conducted at designated centers across India."
    },
    {
      question: "Is placement support available?",
      answer: "Yes, NMIMS provides career services including mentoring, guidance, and access to a job portal to help students transition into managerial roles."
    },
    {
      question: "Are flexible payment options available?",
      answer: "Flexible payment options including semester-wise payments and no-cost EMI facilities are available for students."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Main Title */}
        <h2 className="text-2xl md:text-4xl font-extrabold text-[#2b0a1f] text-center mb-8 md:mb-12">
          Learn More About the Program
        </h2>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* LEFT: VIDEO SECTION */}
          <div className="w-full lg:w-1/2">
            <h3 className="text-lg md:text-xl font-semibold text-[#2b0a1f] mb-4">MBA Overview</h3>
            
            {/* FIXED: Removed specific h-[220px] classes. 
              Using w-full and aspect-video handles mobile perfectly.
            */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg bg-black group">
               <iframe 
                className="absolute top-0 left-0 w-full h-full cursor-pointer"
                src="https://www.youtube.com/embed/1Efm_Sozlj0" 
                title="NMIMS Online MBA Program Overview" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* RIGHT: FAQ SECTION */}
          <div className="w-full lg:w-1/2">
            <h3 className="text-lg md:text-xl font-semibold text-[#2b0a1f] mb-4">FAQs</h3>
            <div className="space-y-3 max-h-[400px] md:max-h-[420px] overflow-y-auto pr-1 custom-scrollbar">
              {faqData.map((faq, index) => (
                <div 
                  key={index} 
                  className="bg-[#e9eaf7] rounded-xl px-4 py-3 md:px-5 md:py-4 cursor-pointer transition-all active:scale-[0.98]"
                  onClick={() => toggleFAQ(index)}
                >
                  <div className="flex justify-between items-center gap-2">
                    <p className="text-xs md:text-sm font-medium text-gray-900 leading-tight">
                      {faq.question}
                    </p>
                    <span className="text-lg font-bold shrink-0">
                      {openIndex === index ? '−' : '+'}
                    </span>
                  </div>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === index ? 'max-h-[200px] mt-3' : 'max-h-0'
                    }`}
                  >
                    <p className="text-[11px] md:text-xs text-gray-700 leading-relaxed pt-2 border-t border-gray-300">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #2b0a1f;
          border-radius: 10px;
        }
      `}</style>
    </section>
  );
};

export default ProgramLearnMore;