import React from 'react';
import Header from '../component/Header';
import Container4 from '../component/Container4';
import Footer from '../component/Footer';

const About = () => {
  return (
    <div className="bg-[#f3f3f3] w-full min-h-screen">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-screen-xl mx-auto px-4 sm:px-8 md:px-16 py-10 flex flex-col items-center gap-10">
        
        {/* Images Section */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 mt-10">
          <img 
            className="w-full max-w-md lg:max-w-lg h-auto object-cover" 
            src="/Group 28.png" 
            alt="Larva Tech Team Group Photo" 
          />
          <img 
            className="w-full max-w-md lg:max-w-lg h-auto object-cover" 
            src="/Frame 1000008425.png" 
            alt="Tech Training Session" 
          />
        </div>

        {/* Become Instructor Section */}
        <Container4 />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default About;
