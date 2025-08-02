import React from 'react';
import Header from '../component/Header';
import Footer from '../component/Footer';
import { Link } from 'react-router-dom';

// Course data
const courseData = [
  {
    id: 1,
    image: "/Frame 1000008331.png",
    componentImage: "/Frame 1000008332.png",
    extra: "/Frame 1000008341.png",
    link: "/course regristration",
  },
  {
    id: 2,
    image: "/Frame 1000008331 (1).png",
    componentImage: "/Component 55.png",
  },
  {
    id: 3,
    image: "/Frame 1000008331 (2).png",
    componentImage: "/Component 56.png",
  },
  {
    id: 4,
    image: "/Frame 1000008331 (3).png",
    componentImage: "/Component 57.png",
  },
  {
    id: 5,
    image: "/Frame 1000008331 (4).png",
    componentImage: "/Component 58.png",
  },
  {
    id: 6,
    image: "/Frame 1000008331 (5).png",
    componentImage: "/Component 59.png",
  },
  {
    id: 7,
    image: "/Frame 1000008331 (6).png",
    componentImage: "/Component 60.png",
  },
  {
    id: 8,
    image: "/Frame 1000008331 (7).png",
    componentImage: "/Component 61.png",
  },
  {
    id: 9,
    image: "/Frame 1000008331 (8).png",
    componentImage: "/Component 62.png",
  },
];

// Decorative images
const extraGroups = [
  "/Group 23.png",
  "/Group 22.png",
  "/Group 24.png",
  "/Group 22 (1).png",
  "/Group 23 (1).png",
  "/Group 24 (1).png",
];

// Reusable CourseCard Component
const CourseCard = ({ image, componentImage, extra, link }) => (
  <div className="border rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
    <img className="w-full h-60 object-cover" src={image} alt="Course Preview" />
    <div className="p-4 flex flex-col gap-3">
      <img src={componentImage} alt="Course Details" className="w-full object-contain" />
      {extra && (
        <img src={extra} alt="Additional Info" className="w-full object-contain" />
      )}
      {link && (
        <Link to={"/coursecart"}>
          <button className="mt-2 text-[#F39821] font-semibold hover:text-blue-900 transition-colors">
            LEARN MORE
          </button>
        </Link>
      )}
    </div>
  </div>
);

const Allcourses = () => {
  return (
    <div className="bg-[#f3f3f3]">
      <Header />

      {/* Decorative Background Images */}
      <div className="relative w-full h-[400px] overflow-hidden">
        <img className="absolute top-10 left-1/4 w-32" src="/image 71.png" alt="Decorative" />
        <img className="absolute top-20 left-3/4 w-28 rotate-45" src="/Ellipse 3.png" alt="Decorative" />
        <img className="absolute bottom-10 left-10 w-24" src="/image 67.png" alt="Decorative" />
        <img className="absolute bottom-0 right-0 w-24 rotate-180" src="/image 66.png" alt="Decorative" />
      </div>

      {/* Main Content */}
      <main className="max-w-screen-xl mx-auto px-4 sm:px-8 md:px-16 py-10">
        {/* Page Title */}
        <div className="flex flex-col sm:flex-row justify-center items-center text-3xl sm:text-4xl font-raleway font-semibold mb-10">
          <p className="text-[#F39821]">Courses</p>
          <p className="ml-2 text-[#333333]">We Offer</p>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courseData.map((course) => (
            <CourseCard
              key={course.id}
              image={course.image}
              componentImage={course.componentImage}
              extra={course.extra}
              link={course.link}
            />
          ))}
        </div>

        {/* Extra Decorative Image Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-10">
          {extraGroups.map((src, idx) => (
            <img key={idx} src={src} alt={`Group ${idx + 1}`} className="w-full h-auto object-contain" />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Allcourses;
