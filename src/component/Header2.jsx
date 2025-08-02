import React from 'react';
import Navlink from '../component/Navlink';
import Button from './Button';

const Header2 = () => {
  return (
    <div className="w-full bg-opacity-40 bg-transparent">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <img src="/Vector.png" alt="Larva logo" className="w-[120px] h-auto" />

        {/* Navigation Links */}
        <Navlink style="text-[#eee6e6] flex gap-6" />

        {/* CTA Button */}
        <Button 
          text="Join now" 
          style="bg-gradient-to-b from-[#7A5DA8] to-[#F39821] hover:from-[#F39821] hover:to-[#F39821] text-white px-4 py-2 rounded-md" 
        />
      </div>
    </div>
  );
};

export default Header2;
