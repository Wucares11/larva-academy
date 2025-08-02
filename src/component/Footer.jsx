import React from 'react';

const Footer = ({ style }) => {
  return (
    <footer className={`bg-[#6D6D6D] w-full py-16 px-10 flex flex-col lg:flex-row gap-12 lg:gap-36 ${style}`}>
      {/* Logo + Contact Info */}
      <div className="flex flex-col gap-6">
        <img src="/Vector.png" alt="Larva Logo" className="w-[150px]" />
        <img src="/Frame 1000008398.png" alt="Contact Info" className="w-[200px]" />
      </div>

      {/* Company Section */}
      <div className="flex flex-col gap-3 text-white">
        <h2 className="text-xl font-semibold font-[raleway] hover:text-[#F39821]">Company</h2>
        {['About Larva Coding Academy', 'News', 'Certification', 'Our Partners'].map((item, i) => (
          <p key={i} className="hover:text-[#F39821] cursor-pointer">{item}</p>
        ))}
      </div>

      {/* Courses Section */}
      <div className="flex flex-col gap-3 text-white">
        <h2 className="text-xl font-semibold font-[raleway] hover:text-[#F39821]">Courses</h2>
        {[
          'Full Stack Development',
          'Front End Development',
          'Back End Development',
          'UI/UX Design',
          'Cyber Security',
          'See more...'
        ].map((course, i) => (
          <p key={i} className="hover:text-[#F39821] cursor-pointer">{course}</p>
        ))}
      </div>

      {/* Support Section */}
      <div className="flex flex-col gap-3 text-white">
        <h2 className="text-xl font-semibold font-[raleway] hover:text-[#F39821]">Support</h2>
        {['Privacy Policy', 'Terms of use', 'FAQ', 'Contact us'].map((item, i) => (
          <p key={i} className="hover:text-[#F39821] cursor-pointer">{item}</p>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
