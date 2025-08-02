import React, { useState } from 'react';
import Navlink from '../component/Navlink';
import Button from './Button';

const Header2 = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full bg-opacity-40 bg-transparent relative">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <img src="/Vector.png" alt="Larva logo" className="w-[120px] h-auto" />

        {/* Navigation Links - Desktop */}
        <Navlink style="hidden md:flex text-[#eee6e6] gap-6" />

        {/* CTA Button - Desktop */}
        <div className="hidden md:block">
          <Button 
            text="Join now" 
            style="bg-gradient-to-b from-[#7A5DA8] to-[#F39821] hover:from-[#F39821] hover:to-[#F39821] text-white px-4 py-2 rounded-md" 
          />
        </div>

        {/* Hamburger Menu Button - Mobile */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-black bg-opacity-80 px-4 pb-4 absolute top-full left-0 w-full z-10">
          <Navlink style="flex flex-col gap-4 text-[#eee6e6]" />
          <Button 
            text="Join now" 
            style="mt-4 w-full bg-gradient-to-b from-[#7A5DA8] to-[#F39821] hover:from-[#F39821] hover:to-[#F39821] text-white px-4 py-2 rounded-md" 
          />
        </div>
      )}
    </div>
  );
};

export default Header2;
