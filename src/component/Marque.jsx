import React from "react";

const Marque = () => {
  return (
    <div className="w-12/12 bg-white py-4 overflow-hidden mt-20">
      <h1 className="text-3xl font-semibold text-neutral-700 ml-10 mb-4">
        Our Partner
      </h1>
      <div className="relative w-full overflow-hidden">
        <div className="flex flex-row gap-10 w-max">
          <marquee behavior="scroll" direction="left">
            <div className="flex">
              <img
                src="/Property 1=Component 3.png"
                alt="Partner 1"
                className="h-10"
              />
              <img
                src="/Property 1=Component 46.png"
                alt="Partner 2"
                className="h-10"
              />
            </div>

            {/* Duplicate images to make seamless loop */}
            {/* <img
              src="/Property 1=Component 3.png"
              alt="Partner 1 Duplicate"
              className="h-10"
            />
            <img
              src="/Property 1=Component 46.png"
              alt="Partner 2 Duplicate"
              className="h-10"
            /> */}
          </marquee>
        </div>
      </div>
    </div>
  );
};

export default Marque;
