import React from 'react';
import Button from './Button';

const Container = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between mt-10 px-4 sm:px-8 lg:px-16 gap-10">
      {/* Left Content */}
      <div className="flex flex-col gap-6 max-w-xl">
        <img
          src="/Perfect Place to Begin or Grow Your Tech Career.png"
          alt="Tech Career Heading"
          className="w-full h-auto"
        />
        <img
          src="/Your Gateway to the.png"
          alt="Gateway Heading"
          className="w-full h-auto"
        />

        <div className="flex items-center gap-4">
          <img
            className="w-40 sm:w-52 h-auto"
            src="/Group 1.png"
            alt="Group Logo"
          />
          <img
            className="w-auto h-12 sm:h-16"
            src="/World.png"
            alt="World Text"
          />
        </div>

        <p className="text-[#6D6D6D] font-raleway text-base sm:text-lg leading-relaxed">
          News, reviews, tutorials and more. Elevate your Tech knowledge today.
        </p>

        <Button
          text="Join now"
          style="bg-gradient-to-tl from-[#7A5DA8] to-[#F39821] text-white px-6 py-2 hover:from-[#F39821] hover:to-[#7A5DA8]"
        />
      </div>

      {/* Right Image */}
      <div className="w-full max-w-3xl">
        <img
          className="w-full h-auto object-contain"
          src="/Group 10.png"
          alt="Tech Illustration"
        />
      </div>
    </div>
  );
};

export default Container;
