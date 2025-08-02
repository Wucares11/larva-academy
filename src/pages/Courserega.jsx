import React from 'react';
import Header2 from '../component/Header2';
import Footer from '../component/Footer';
import { Link } from 'react-router-dom';

const Courserega = () => {
  return (
    <div className='bg-white w-full min-h-screen flex flex-col'>
      {/* Hero Section */}
      <div className='relative bg-gradient-to-r from-[#7A5DA8] to-[#F39821]'>
        <img className='w-full h-[430px] object-cover' src="/image 22.png" alt="Course banner" />
        <div className='absolute top-0 left-0 w-full'>
          <Header2 />
          <div className='px-6 md:px-20 mt-[-200px]'>
            <h1 className='text-white text-5xl md:text-7xl font-semibold'>Course Cart</h1>
            <p className='text-white text-2xl md:text-3xl font-semibold mt-4'>Course Price Details</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className='flex flex-col items-center gap-20 px-6 md:px-0 mt-32'>
        <img
          className='w-full max-w-6xl'
          src="/Frame 1000008513.png"
          alt="Cart details"
        />
        <img
          className='w-full max-w-xl'
          src="/Frame 1000008517 (1).png"
          alt="Price summary"
        />
        <Link
          to="/coursepayment"
          className='w-72 sm:w-80 h-14 sm:h-16 text-center leading-[3.5rem] text-lg sm:text-xl font-semibold rounded-xl text-white bg-gradient-to-b from-[#7A5DA8] to-[#F39821] hover:from-[#F39821] hover:to-[#F39821]'
        >
          Proceed to Payment
        </Link>
      </main>

      <Footer style='mt-32' />
    </div>
  );
};

export default Courserega;
