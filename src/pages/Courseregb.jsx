import React from 'react';
import Header2 from '../component/Header2';
import { Link } from 'react-router-dom';
import Footer from '../component/Footer';

const Courseregb = () => {
  return (
    <div className='bg-white w-full min-h-screen flex flex-col'>
      {/* Hero Section */}
      <div className='relative bg-gradient-to-r from-[#7A5DA8] to-[#F39821]'>
        <img className='w-full h-[430px] object-cover' src="/image 22.png" alt="Course background" />
        <div className='absolute top-0 left-0 w-full'>
          <Header2 />
          <div className='px-6 md:px-20 mt-[-200px]'>
            <h1 className='text-white text-5xl md:text-7xl font-semibold'>Course Cart</h1>
            <p className='text-white text-2xl md:text-3xl font-semibold mt-4'>Course Price Details</p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <main className='flex flex-col items-center gap-10 px-4 sm:px-8 md:px-16 py-16'>
        <img className='w-20' src="/Frame 1000008583.png" alt="Form step indicator" />
        <h2 className='text-3xl font-semibold self-start ml-4 md:ml-12'>Personal Details</h2>

        {/* Form Fields */}
        <form className='w-full max-w-4xl flex flex-col gap-6'>
          <div>
            <label className='text-xl font-semibold text-[#66666d]' htmlFor='firstName'>First Name</label>
            <input
              id='firstName'
              className='bg-[#ececec] h-16 rounded-xl border-b-2 border-b-[#F39821] w-full px-4 mt-2 focus:outline-none'
              type="text"
              required
            />
          </div>

          <div>
            <label className='text-xl font-semibold text-[#66666d]' htmlFor='lastName'>Last Name</label>
            <input
              id='lastName'
              className='bg-[#ececec] h-16 rounded-xl border-b-2 border-b-[#F39821] w-full px-4 mt-2 focus:outline-none'
              type="text"
              required
            />
          </div>

          <div>
            <label className='text-xl font-semibold text-[#66666d]' htmlFor='email'>Email Address</label>
            <input
              id='email'
              className='bg-[#ececec] h-16 rounded-xl border-b-2 border-b-[#F39821] w-full px-4 mt-2 focus:outline-none'
              type="email"
              required
            />
          </div>

          {/* Checkbox */}
          <div className='flex items-center'>
            <input id="notify" type="checkbox" className='w-5 h-5' />
            <label htmlFor='notify' className='text-[#888888] ml-3'>
              Send notifications to my email concerning school updates and changes
            </label>
          </div>

          {/* Next Button */}
          <div className='flex justify-center mt-10'>
            <Link
              to='/coursepaymentdetail'
              className='w-72 sm:w-80 h-14 sm:h-16 text-center leading-[3.5rem] text-lg sm:text-xl font-semibold rounded-xl text-white bg-gradient-to-b from-[#7A5DA8] to-[#F39821] hover:from-[#F39821] hover:to-[#F39821]'
            >
              Next
            </Link>
          </div>
        </form>
      </main>

      {/* Footer */}
      <Footer style='mt-32' />
    </div>
  );
};

export default Courseregb;
