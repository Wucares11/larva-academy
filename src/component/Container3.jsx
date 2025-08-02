import React from 'react';
import { Link } from 'react-router-dom';

const courses = [
  { frame: '/Frame 1000008331.png', content: '/Frame 1000008332.png', button: true },
  { frame: '/Frame 1000008331 (1).png', content: '/Component 55.png' },
  { frame: '/Frame 1000008331 (2).png', content: '/Component 56.png' },
  { frame: '/Frame 1000008331 (3).png', content: '/Component 57.png' },
  { frame: '/Frame 1000008331 (4).png', content: '/Component 58.png' },
  { frame: '/Frame 1000008331 (5).png', content: '/Component 59.png' },
  { frame: '/Frame 1000008331 (6).png', content: '/Component 60.png' },
  { frame: '/Frame 1000008331 (7).png', content: '/Component 61.png' },
  { frame: '/Frame 1000008331 (8).png', content: '/Component 62.png' }
];

const Container3 = () => {
  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Section Title */}
        <div className="flex items-center justify-center text-4xl font-raleway font-semibold mb-16">
          <p className="text-[#F39821]">Courses</p>
          <p className="ml-5 text-[#333333]">We Offer</p>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {courses.map((course, index) => (
            <div key={index} className="border rounded-xl overflow-hidden shadow-sm bg-white">
              <img src={course.frame} alt={`Course ${index + 1}`} className="w-full h-auto" />
              <div className="p-4 bg-white rounded-b-xl flex flex-col items-center">
                <img src={course.content} alt="Course Content" className="w-64 mb-4" />
                {course.button && (
                  <Link to="/course registration">
                    <button className="text-[#F39821] font-semibold hover:text-blue-900">
                      LEARN MORE
                    </button>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* See More Button */}
        <div className="flex justify-center mt-12">
          <Link to="/courses">
            <button className="text-2xl font-raleway underline text-[#F39821] hover:text-blue-900">
              SEE MORE
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Container3;
