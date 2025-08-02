import React from 'react';
import Header from '../component/Header';
import Button from '../component/Button';
import Footer from '../component/Footer';

const Faq = () => {
  return (
    <div className="flex flex-col w-full bg-[#f3f3f3] min-h-screen">
      {/* Header */}
      <Header />

      {/* Top Decorative Image */}
      <div className="flex justify-center mt-6 opacity-55">
        <img className="w-40 sm:w-64" src="/image 73.png" alt="FAQ Background Decoration" />
      </div>

      {/* FAQ Heading */}
      <div className="text-center mt-8 sm:mt-12 px-4">
        <h2 className="text-3xl sm:text-5xl font-raleway font-bold text-[#3D3D3D]">
          Frequently <span className="text-[#F39821]">Asked Questions?</span>
        </h2>
        <p className="text-base sm:text-xl text-[#3D3D3D] mt-4 max-w-2xl mx-auto">
          Checkout answers for your questions from the listed categories. Please contact us if you are not getting what you are looking for.
        </p>
      </div>

      {/* FAQ Items & Illustration */}
      <div className="flex flex-col lg:flex-row justify-center items-start gap-10 mt-12 px-4 sm:px-8">
        {/* FAQ Items */}
        <div className="flex flex-col gap-5 w-full max-w-md">
          {[
            "Component 35",
            "Component 36",
            "Component 34",
            "Component 39",
            "Component 41",
            "Component 42",
            "Component 44"
          ].map((component, index) => (
            <img
              key={index}
              className="w-full h-auto"
              src={`/${component}.png`}
              alt={`FAQ item ${index + 1}`}
            />
          ))}
        </div>

        {/* Side Image */}
        <div className="flex justify-center items-start w-full max-w-md">
          <img
            className="w-full h-auto"
            src="/Frame 1000008444.png"
            alt="FAQ Illustration Frame"
          />
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="flex justify-center mt-16 px-4 sm:px-8">
        <div className="relative w-full max-w-6xl bg-[#7A5DA8] rounded-2xl p-6 sm:p-12 text-white overflow-hidden">
          {/* Decorative Star Image */}
          <img
            className="absolute top-4 right-4 w-12 sm:w-16"
            src="/Star 3.png"
            alt="Star Decoration"
          />

          {/* Background Frame */}
          <img
            className="absolute bottom-0 left-0 w-full opacity-20"
            src="/Frame.png"
            alt="Background Frame"
          />

          {/* CTA Text & Button */}
          <div className="relative z-10 flex flex-col items-center text-center mt-4 sm:mt-10">
            <h3 className="text-3xl sm:text-5xl font-bold mb-4">Ready to get started?</h3>
            <p className="text-base sm:text-lg mb-2 max-w-2xl">
              Join us at Larva Tech Academy to become a tech expert. Make your tech dreams come true.
            </p>
            <p className="text-base sm:text-lg mb-6">A trial will convince you.</p>
            <Button
              style="bg-white text-black text-lg px-6 py-2 rounded-lg hover:bg-[#F39821] hover:text-white transition"
              text="Apply now"
            />
          </div>
        </div>
      </div>

      {/* Bottom Decorative Image */}
      <div className="flex justify-center mt-10 opacity-60">
        <img className="w-32 sm:w-44" src="/image 647.png" alt="Bottom Decoration" />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Faq;
