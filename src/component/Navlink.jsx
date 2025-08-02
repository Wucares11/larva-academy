import React from 'react';
import { Link } from 'react-router-dom';

const Navlink = ({ style }) => {
  return (
    <div className={`hidden md:flex gap-8 items-center ${style}`}>
      <Link
        className="text-[19px] font-[raleway] text-neutral-700 hover:text-[#F39821] transition-colors"
        to="/"
      >
        Home
      </Link>
      <Link
        className="text-[19px] font-[raleway] text-neutral-700 hover:text-[#F39821] transition-colors"
        to="/about us"
      >
        About Us
      </Link>
      <Link
        className="text-[19px] font-[raleway] text-neutral-700 hover:text-[#F39821] transition-colors"
        to="/courses"
      >
        Courses
      </Link>
      <Link
        className="text-[19px] font-[raleway] text-neutral-700 hover:text-[#F39821] transition-colors"
        to="/faq"
      >
        FAQ
      </Link>
      <Link
        className="text-[19px] font-[raleway] text-neutral-700 hover:text-[#F39821] transition-colors"
        to="/contact us"
      >
        Contact Us
      </Link>
    </div>
  );
};

export default Navlink;
