import React from 'react';
import Button from './Button';

const Container4 = () => {
  return (
    <div className="bg-white w-full py-16 flex flex-col lg:flex-row items-center justify-center relative">
      {/* Background decorative image */}
      <img 
        className="absolute top-0 left-1/2 transform -translate-x-1/2 rotate-180 w-48 opacity-60" 
        src="/image 647.png" 
        alt="Decoration" 
      />

      {/* Left Text Section */}
      <div className="max-w-xl px-4 lg:px-0 text-center lg:text-left z-10 mt-12 lg:mt-0">
        <img 
          src="/Do You Want To Become An Instructor_.png" 
          alt="Become Instructor" 
          className="mx-auto lg:mx-0 mb-8" 
        />
        <p className="text-2xl text-[#6D6D6D] mb-8">We Can Do It Together</p>
        <Button 
          text="Contact Us" 
          style="bg-gradient-to-b from-[#7A5DA8] to-[#F39821] text-white hover:from-[#F39821] hover:to-[#F39821]" 
        />
      </div>

      {/* Right Image Section */}
      <div className="max-w-3xl mt-12 lg:mt-0">
        <img 
          className="w-full h-auto object-contain" 
          src="/Frame 1000008435.png" 
          alt="Instructor Illustration" 
        />
      </div>
    </div>
  );
};

export default Container4;
