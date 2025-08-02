import React from "react";
import Dashdiv from "./Dashdiv";
import Container2 from "./Container2";
import { Link } from "react-router-dom";

const Container1 = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-white py-16 px-4 sm:px-8 lg:px-16">
      <div className="flex flex-col lg:flex-row items-center justify-between max-w-screen-xl w-full gap-10">
        {/* Decorative Image */}
        <img
          className="w-40 h-40 sm:w-64 sm:h-64 opacity-60"
          src="/image 647.png"
          alt="Decorative Icon"
        />

        {/* Left Text Content */}
        <div className="flex flex-col m-auto gap-6 max-w-xl">
          <img
            className="w-40 h-auto "
            src="/Why Larva_.png"
            alt="Why Larva Title"
          />
          <img
            className="w-full max-w-md h-auto"
            src="/A place where Tech Experts Meet.png"
            alt="Headline"
          />
          <div className="w-48 h-1 bg-gradient-to-tr from-[#F39821] to-[#8D5813] rounded-full" />
          <p className="text-base sm:text-lg text-[#6D6D6D] font-raleway">
            Larva Coding Academy stands out as one of the best institutions for
            anyone passionate about technology. With an industry-focused
            curriculum and expert instructors.
          </p>
        </div>
      </div>

      {/* Image + Dashdiv + Container2 */}
      <div className="flex flex-col items-center mt-16 gap-8 max-w-screen-xl w-full">
        <img
          className="w-full max-w-md h-auto rounded-lg"
          src="/Frame 1000008320.png"
          alt="Tutors Image"
        />
        <Dashdiv
          head="Expert Tutors"
          note="Our tutors are highly experienced and knowledgeable in their fields."
          style="mt-[-40px]" // Clean spacing
        />
        <Container2 />
        <Link to="/whylarva">
          <button className="text-xl underline text-[#F39821] font-raleway hover:text-[#8D5813] transition">
            SEE MORE
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Container1;
