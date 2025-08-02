import React from 'react';
import Navlink from '../component/Navlink';
import Button from './Button';

const Header = () => {
  return (
    <header className="w-full bg-white  shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <img src="/Vector.png" alt="Larva Logo" className="w-[120px] h-auto" />

        {/* Navigation Links */}
        <Navlink style="text-zinc-500 hidden md:flex gap-6" />

        {/* CTA Button */}
        <Button 
          text="Join now"  
          style="bg-gradient-to-b from-[#7A5DA8] to-[#F39821] hover:from-[#F39821] hover:to-[#F39821] text-white ml-4 px-4 py-2"
        />
      </div>
    </header>
  );
};

export default Header;
