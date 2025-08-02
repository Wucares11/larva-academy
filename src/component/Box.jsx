import React from 'react';
import Button from '../component/Button';

const Box = ({ style }) => {
  return (
    <div className={`flex flex-col items-center w-full ${style}`}>
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6 w-full px-4 sm:px-8 max-w-7xl">
        {/* Decorative Image */}
        <img
          className="w-24 sm:w-40 h-auto opacity-60"
          src="/image 647.png"
          alt="Decorative Icon"
        />

        {/* CTA Box */}
        <div className="relative bg-[#7A5DA8] rounded-2xl w-full max-w-5xl py-12 px-6 sm:px-12 text-white">
          {/* Star Image */}
          <img
            className="absolute top-4 right-4 w-10 sm:w-14"
            src="/Star 3.png"
            alt="Star Decoration"
          />

          

          {/* Text Content */}
          <div className="text-center font-raleway">
            <p className="text-3xl sm:text-5xl font-semibold mb-4">
              Ready to get started?
            </p>
            <p className="text-base sm:text-lg mb-2">
              Join us at Larva Tech Academy to be one of tech experts. Make your tech dreams come true.
            </p>
            <p className="text-base sm:text-lg mb-6">
              A trial will convince you.
            </p>
            <Button
              style="bg-white text-black text-base sm:text-lg px-6 py-2 rounded-lg hover:bg-[#F39821] hover:text-white transition"
              text="Apply now"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Box;
