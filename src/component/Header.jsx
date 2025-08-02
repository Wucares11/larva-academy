import React, { useState } from 'react';
import Navlink from '../component/Navlink';
import Button from './Button';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-sm relative">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <img src="/Vector.png" alt="Larva Logo" className="w-[120px] h-auto" />

        {/* Desktop Navlinks */}
        <Navlink style="hidden md:flex gap-8 items-center" />


        {/* CTA Button - desktop only */}
        <div className="hidden md:block">
          <Button 
            text="Join now"  
            style="bg-gradient-to-b from-[#7A5DA8] to-[#F39821] hover:from-[#F39821] hover:to-[#F39821] text-white ml-4 px-4 py-2"
          />
        </div>

        {/* Hamburger Menu Button - mobile only */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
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
        <div className="md:hidden bg-white shadow-md px-4 pb-4 absolute top-full left-0 w-full z-10">
         <Navlink style="flex flex-col gap-4 text-zinc-500" onClick={() => setIsOpen(false)} />

          <Button 
            text="Join now"  
            style="mt-4 w-full bg-gradient-to-b from-[#7A5DA8] to-[#F39821] hover:from-[#F39821] hover:to-[#F39821] text-white px-4 py-2"
          />
        </div>
      )}
    </header>
  );
};

export default Header;
