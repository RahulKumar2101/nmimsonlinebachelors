"use client";

import React from "react";

const states = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const Hero = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative w-full bg-[#f3f0ff] lg:min-h-[80vh] flex flex-col lg:flex-row items-center overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center hidden lg:block"
          style={{
            backgroundImage:
              "url('https://edukyu.com/Resources/Images/nmimsonlinemba/banner4.jpg')",
          }}
        />

        <div className="lg:hidden w-full h-[220px] relative shrink-0">
          <img
            src="https://edukyu.com/Resources/Images/nmimsonlinemba/banner4.jpg"
            alt="NMIMS MBA"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-7 w-full flex flex-col lg:flex-row items-center justify-between gap-6 py-6 lg:py-10 relative z-10">
          <div className="w-full lg:w-3/5 text-center lg:text-left">
            <h1 className="text-3xl md:text-5xl lg:text-5xl font-black text-black leading-tight uppercase mb-2">
              NMIMS  <br className="hidden lg:block" />Bachelors
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl font-bold text-[#b90000] mb-2">
              Fees start from ₹18,000/ per sem
            </p>
            <div className="inline-block relative mb-4 lg:mb-0">
              <p className="text-[8px] md:text-sm font-bold text-black tracking-widest uppercase">
                A Strong Foundation, for Unlimited Opportunities
              </p>
              <div className="h-[2px] w-full bg-gradient-to-r from-orange-400 to-red-600 mt-1"></div>
            </div>
          </div>

          <div className="w-full max-w-[390px] bg-white rounded-[10px] shadow-2xl relative border-t-4 border-red-600 self-center">
            <div className="absolute -top-[22px] left-1/2 -translate-x-1/2 bg-red-600 text-white px-5 py-2 rounded-[10px] text-xs font-bold shadow-lg animate-float whitespace-nowrap z-20">
              +91-7065090560
            </div>

            <div className="p-5 lg:p-6 pt-8">
              <div className="text-center mb-4">
                <h2 className="text-2xl font-serif text-gray-800 mb-0.5">
                  Inquire Now
                </h2>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Admissions Open
                </p>
              </div>

              <form className="space-y-3">
                {/* Added placeholder:text-gray-500 and placeholder:opacity-100 for visibility */}
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-red-600 transition-all placeholder:text-gray-500 placeholder:opacity-100 cursor-text"
                />
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-red-600 transition-all placeholder:text-gray-500 placeholder:opacity-100 cursor-text"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-red-600 transition-all placeholder:text-gray-500 placeholder:opacity-100 cursor-text"
                />

                <select className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-500 bg-white focus:outline-none focus:border-red-600 appearance-none cursor-pointer">
                  <option value="">Select State</option>
                  {states.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                <select className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-500 bg-white focus:outline-none focus:border-red-600 appearance-none cursor-pointer">
                  <option value="Help Me Decide">Help Me Decide</option>
                  <option value="MBA">Online BBA</option>
                  <option value="BBA">Online B.com</option>
                  
                  <option value="BBA">Help Me Decide</option>
                </select>
                <p className="text-[9px] text-center text-gray-400  flex items-center justify-center gap-1.5 font-medium">
            <i className="fas fa-lock text-[10px]"></i> Your Personal information is secure with us
          </p>

                <div className="flex items-start gap-2 pt-1">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-3.5 w-3.5 cursor-pointer accent-red-600"
                    id="consent"
                  />
                  <label
                    htmlFor="consent"
                    className="text-[9px] text-gray-500 leading-tight cursor-pointer"
                  >
                    I Agree to Edukyu Terms and Conditions and Privacy Policy
                    and provide consent to be contacted.
                  </label>
                </div>

                <button className="w-full cursor-pointer bg-red-600 text-white font-black py-3 rounded-md transition-all text-xs uppercase tracking-widest shadow-md hover:bg-red-700 active:scale-95">
                  Submit Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* COMPACT ELEVATE YOUR CAREER SECTION */}
      <section className="w-full bg-white lg:-mt-6 relative z-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-14">
          <div className="flex flex-col md:flex-row bg-white shadow-xl rounded-xl overflow-hidden border border-gray-100">
            {/* Image Column */}
            <div className="bg-[#f06b3e] md:w-[30%] p-6 flex items-center justify-center relative">
              <div className="absolute bottom-4 left-4 w-16 h-16 bg-[#7a1b80] rounded-lg hidden md:block opacity-80"></div>

              <div className="relative z-10 w-full max-w-[160px] aspect-[4/5] rounded-lg overflow-hidden shadow-lg border-2 border-white/20">
                <img
                  src="https://edukyu.com/Resources/Images/nmimsonlinemba/bfr_img1.jpg"
                  alt="Elevate"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Content Column */}
            <div className="md:w-[70%] p-6 lg:px-10 flex flex-col justify-center">
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#3d1a33] mb-2">
                Elevate Your Career
              </h2>
              <div className="h-1 w-12 bg-[#3d1a33] mb-4"></div>

              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 leading-tight">
                A Bachelor's program to help you start your career
              </h3>

              <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
               NMIMS CDOE brings to you the top-notch Bachelor of Commerce (B.Com) and Bachelor of Business Administration (BBA) Programmes, right at your doorstep. Delivered through Live Interactive Lectures using state-of-the-art online infrastructure, these programmes will help you build a solid foundation for a career in the corporate world or provide opportunities to pursue higher education in commerce, or management.
              </p>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translate(-50%, 0);
          }
          50% {
            transform: translate(-50%, -6px);
          }
        }
        .animate-float {
          animation: float 2.5s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default Hero;
