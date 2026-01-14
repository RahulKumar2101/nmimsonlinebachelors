"use client";

import React from "react";

const states = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", 
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", 
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", 
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", 
  "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InquiryModal = ({ isOpen, onClose }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Smooth Backdrop */}
      <div 
        className="absolute inset-0 bg-black/75 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Container: Matches Hero Form Styling */}
      <div className="relative w-full max-w-[390px] bg-white rounded-t-[20px] rounded-b-[10px] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 border-t-4 border-red-600">
        
        {/* Dark Purple Header Section */}
        <div className=" py-4 px-4 text-center relative">
          <h2 className="text-black text-2xl font-serif">Inquire Now</h2>
          <p className="text-black text-[10px] font-bold uppercase tracking-[0.2em] ">
            Admissions Open 2026
          </p>
          
          {/* Close Button on Header */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-Black cursor-pointer hover:black hover:scale-110 transition-all duration-200"
          >
            <i className="fa-solid fa-circle-xmark text-2xl"></i>
          </button>
        </div>

        {/* Form Body - Exact Copy of Hero Form Inputs */}
        <div className="p-5 lg:p-6 pt-6">
          <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="text" 
              placeholder="Full Name" 
              className="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-red-600 transition-all placeholder:text-gray-400" 
            />
            
            <input 
              type="tel" 
              placeholder="Mobile Number" 
              className="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-red-600 transition-all placeholder:text-gray-400" 
            />

            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-red-600 transition-all placeholder:text-gray-400" 
            />
            
            <select className="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm text-gray-500 bg-white focus:outline-none focus:border-red-600 appearance-none cursor-pointer">
              <option value="">Select State</option>
              {states.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <select className="w-full border border-gray-200 rounded-md px-3 py-2.5 text-sm text-gray-500 bg-white focus:outline-none focus:border-red-600 appearance-none cursor-pointer">
              <option value="Help Me Decide">Help Me Decide</option>
              <option value="MBA">MBA</option>
              <option value="BBA">BBA</option>
            </select>
             <p className="text-[9px] text-center text-gray-400 mt-5 flex items-center justify-center gap-1.5 font-medium">
            <i className="fas fa-lock text-[10px]"></i> Your Personal information is secure with us
          </p>

            <div className="flex items-start gap-2 pt-1">
              <input type="checkbox" className="mt-0.5 h-3.5 w-3.5 accent-red-600" id="modal-consent" />
              <label htmlFor="modal-consent" className="text-[9px] text-gray-500 leading-tight">
                I Agree to Edukyu Terms and Conditions and Privacy Policy and provide consent to be contacted.
              </label>
            </div>
            
            {/* Red Submit Button from Hero */}
            <button className="w-full cursor-pointer bg-red-600 text-white font-black py-3.5 rounded-md transition-all text-xs uppercase tracking-widest shadow-md hover:bg-red-700 active:scale-95 mt-2">
              Submit Now
            </button>
          </form>

          {/* Secure Trust Badge */}
         
        </div>
      </div>
    </div>
  );
};

export default InquiryModal;