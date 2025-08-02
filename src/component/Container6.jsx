import React from 'react';
import { Link } from 'react-router-dom';

const Container6 = () => {
  return (
    <div className="bg-white w-full flex flex-col lg:flex-row items-center justify-center gap-10 py-10 px-4 sm:px-6 lg:px-20">
      <div className="flex-shrink-0">
        <img src="/Group 27.png" alt="Team or workspace illustration" className="max-w-full h-auto" />
      </div>
      <div className="flex flex-col gap-6 text-center lg:text-left">
        <img src="/Frame 1000008407.png" alt="Description or title section" className="max-w-full h-72" />
        <Link to="/about us">
          <button className="w-[130px] h-[50px] rounded-[8px] text-white bg-gradient-to-b from-[#7A5DA8] to-[#F39821] hover:from-[#F39821] hover:to-[#F39821]">
            Read More
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Container6;
