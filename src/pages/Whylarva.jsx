import React from "react";
import Header from "../component/Header";
import Footer from "../component/Footer";
import Container2 from "../component/Container2";
import Dashdiv from "../component/Dashdiv";

const Whylarva = () => {
  return (
    <div className="flex flex-col min-h-screen w-full bg-white">
      <Header />

      {/* Main Content */}
      <main className="max-w-screen-xl mx-auto px-4 sm:px-8 md:px-16 py-16 flex flex-col gap-16">
        {/* Top Section */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10">
          {/* Text Content */}
          <div className="flex flex-col gap-6 max-w-xl">
            <img
              className="w-48 h-auto"
              src="/Why Larva_.png"
              alt="Why Larva"
            />
            <img
              className="w-full max-w-lg h-auto"
              src="/A place where Tech Experts Meet.png"
              alt="Tech Experts Meet"
            />
            <div className="w-48 h-1 bg-gradient-to-tr from-[#F39821] to-[#8D5813] rounded-full" />
            <p className="text-base sm:text-lg text-[#6D6D6D] font-raleway">
              Larva Coding Academy stands out as one of the best institutions
              for anyone passionate about technology. With an industry-focused
              curriculum and expert instructors.
            </p>
          </div>

          {/* Decorative Image */}
          <img
            className="w-64 h-64 opacity-60"
            src="/image 647.png"
            alt="Decorative"
          />
        </div>

        {/* Expert Tutors Section */}
        <div className="flex flex-col lg:flex-row items-center gap-10">
          <div className="w-full lg:w-1/2 flex flex-col items-center">
            <img
              className="w-full max-w-md h-auto rounded-lg"
              src="/Frame 1000008320.png"
              alt="Expert Tutors"
            />
            <Dashdiv
              head="Expert Tutors"
              note="Our tutors are highly experienced and knowledgeable in their fields."
              style="mt-[-40px]" // Adjusted spacing for better fit
            />
          </div>
          <Container2 />
        </div>

        {/* Collaboration & Certificate */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Team Collaboration */}
          <div className="flex flex-col items-center">
            <img
              className="w-full max-w-md h-auto rounded-lg"
              src="/Frame 1000008320 (3).png"
              alt="Team Collaboration"
            />
            <Dashdiv
              head="Team Collaboration"
              note="We encourage team collaboration among our students."
              style="mt-[-40px]"
            />
          </div>

          {/* Certificate */}
          <div className="flex flex-col items-center">
            <img
              className="w-full max-w-md h-auto rounded-lg"
              src="/Frame 1000008320 (4).png"
              alt="Certificate"
            />
            <Dashdiv
              head="Certificate"
              note="We offer a certificate of completion for every course you finish."
              style="mt-[-40px]"
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Whylarva;
