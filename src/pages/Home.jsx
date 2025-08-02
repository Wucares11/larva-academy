import React from "react";
import Header from "../component/Header";
import Container from "../component/Container";
import Marque from "../component/Marque";
import Container1 from "../component/Container1";
import Container3 from "../component/Container3";
import Container5 from "../component/Container5";
import Container6 from "../component/Container6";
import Box from "../component/Box";
import Footer from "../component/Footer";
import BackgroundDecor from "../component/BackgroundDecor"; // Import the new component

const Home = () => {
  return (
    <div className="relative w-full bg-[#F3F3F3] overflow-hidden">
      <BackgroundDecor />

      {/* Main Content */}
      <main className="relative z-10 px-4 sm:px-8 md:px-16 lg:px-24 max-w-screen-xl mx-auto flex flex-col gap-10">
        <Header />
        <Container />

        {/* Frame Divider */}
        <div className="relative mt-[-16]">
          
          <div className="w-full h-1 bg-gradient-to-l from-[#7A5DA8] to-[#F39821]" />
        </div>

        <Marque />
        <Container1 />
        <Container3 />
        <Container5 />
        <Container6 />

        {/* Frame Image and Box */}
        <div className="mt-10 flex justify-center">
          <img src="/Frame 1000008584.png" alt="Highlighted Content" className="w-full max-w-5xl" />
        </div>

        <Box style="mt-10" />
        <Footer style="mt-10" />
      </main>
    </div>
  );
};

export default Home;
