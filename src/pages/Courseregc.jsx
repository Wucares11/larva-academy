import React from 'react';
import Header2 from '../component/Header2';
import { Link } from 'react-router-dom';
import Footer from '../component/Footer';

const Courseregc = () => {
  return (
    <div className='bg-white w-full min-h-screen flex flex-col'>
      {/* Hero Section */}
      <div className='relative bg-gradient-to-r from-[#7A5DA8] to-[#F39821]'>
        <img className='w-full h-[430px] object-cover' src="/image 22.png" alt="Course background" />
        <div className='absolute top-0 left-0 w-full'>
          <Header2 />
          <div className='px-6 md:px-20 mt-[-200px]'>
            <h1 className='text-white text-5xl md:text-7xl font-semibold'>Course Cart</h1>
            <p className='text-white text-2xl md:text-3xl font-semibold mt-4'>Course Payment Details</p>
          </div>
        </div>
      </div>

      {/* Payment Details Section */}
      <main className='flex flex-col items-center gap-10 px-4 sm:px-8 md:px-16 py-16'>
        <h2 className='text-2xl font-semibold self-start ml-4 md:ml-12'>Your Order</h2>
        <img src="/Frame 1000008534.png" alt="Order Summary" className='w-full max-w-4xl' />

        {/* Coupon Code Section */}
        <div className='w-full max-w-4xl flex flex-col gap-4'>
          <h3 className='text-2xl md:text-3xl font-semibold'>Coupon Code</h3>
          <div className='flex flex-wrap gap-4'>
            {[1, 2, 3, 4].map((_, idx) => (
              <input
                key={idx}
                className='bg-[#ececec] w-16 h-16 text-2xl text-center rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F39821]'
                type="number"
                maxLength="1"
                aria-label={`Coupon code digit ${idx + 1}`}
              />
            ))}
          </div>
          <p className='text-base text-[#b6afaf] font-semibold mt-2'>
            We've sent your coupon code to your email for verification.
          </p>
        </div>

        {/* Next Button */}
        <div className='flex justify-center mt-10 w-full'>
          <Link
            to='/cardpaymentdeyails'
            className='w-72 sm:w-80 h-14 sm:h-16 text-center leading-[3.5rem] text-lg sm:text-xl font-semibold rounded-xl text-white bg-gradient-to-b from-[#7A5DA8] to-[#F39821] hover:from-[#F39821] hover:to-[#F39821]'
          >
            Next
          </Link>
        </div>
      </main>

      <Footer style='mt-32' />
    </div>
  );
};

export default Courseregc;
