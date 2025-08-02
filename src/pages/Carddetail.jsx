import React, { useState } from 'react';
import Header from '../component/Header';
import Footer from '../component/Footer';

const Carddetail = () => {
  const [formData, setFormData] = useState({
    name: '',
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add payment processing logic here
    alert('Payment submitted');
  };

  return (
    <div className="bg-white min-h-screen relative">
      {/* Decorative Background Images */}
      <img className="absolute top-0 right-0 w-32" src="/image 69.png" alt="Decorative" />
      <img className="absolute top-10 right-1/4 w-24" src="/Star 3.png" alt="Decorative" />
      <img className="absolute top-20 left-10 w-20" src="/Ellipse 3.png" alt="Decorative" />
      <img className="absolute top-32 right-1/3 w-20" src="/image 67.png" alt="Decorative" />
      <img className="absolute bottom-0 left-0 w-28" src="/image 70.png" alt="Decorative" />

      <Header />

      {/* Main Form Section */}
      <main className="max-w-screen-xl mx-auto px-4 sm:px-8 py-16 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Image */}
          <div className="flex justify-center lg:w-1/2">
            <img src="/Frame 1000008569.png" alt="Payment Illustration" className="w-full max-w-md" />
          </div>

          {/* Payment Form */}
          <form onSubmit={handleSubmit} className="lg:w-1/2 flex flex-col gap-6">
            <div className="text-4xl font-semibold font-raleway mb-4">
              <span>Payment </span>
              <span className="text-[#F39821]">Details</span>
            </div>
            <p className="text-xl text-[#7e7d7d]">Fill in your card details to continue</p>

            <div>
              <label className="block text-lg text-[#7e7d7d] mb-1">Card Holder Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border-2 rounded-xl h-[60px] px-4"
                type="text"
                required
              />
            </div>

            <div>
              <label className="block text-lg text-[#7e7d7d] mb-1">Card Number</label>
              <input
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                className="w-full border-2 rounded-xl h-[60px] px-4"
                type="text"
                required
              />
            </div>

            <div className="flex gap-4 flex-wrap">
              <div className="flex-1 min-w-[150px]">
                <label className="block text-lg text-[#7e7d7d] mb-1">Expiry Month</label>
                <input
                  name="expiryMonth"
                  value={formData.expiryMonth}
                  onChange={handleChange}
                  placeholder="MM"
                  className="w-full border-2 rounded-xl h-[60px] px-4"
                  type="text"
                  required
                />
              </div>
              <div className="flex-1 min-w-[150px]">
                <label className="block text-lg text-[#7e7d7d] mb-1">Expiry Year</label>
                <input
                  name="expiryYear"
                  value={formData.expiryYear}
                  onChange={handleChange}
                  placeholder="YY"
                  className="w-full border-2 rounded-xl h-[60px] px-4"
                  type="text"
                  required
                />
              </div>
              <div className="flex-1 min-w-[150px]">
                <label className="block text-lg text-[#7e7d7d] mb-1">CVV</label>
                <input
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleChange}
                  className="w-full border-2 rounded-xl h-[60px] px-4"
                  type="password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-14 text-2xl font-medium text-white rounded-xl mt-8 bg-gradient-to-b from-[#7A5DA8] to-[#F39821] hover:from-[#F39821] hover:to-[#F39821] transition"
            >
              Pay Now
            </button>
          </form>
        </div>
      </main>

      <Footer style="mt-20" />
    </div>
  );
};

export default Carddetail;
