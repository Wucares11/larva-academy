import React, { useState } from "react";
import Header from "../component/Header";
import Footer from "../component/Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill out all fields.");
      return;
    }

    // Simulate successful submission
    console.log("Form Submitted", formData);
    setSubmitted(true);

    // Reset form
    setFormData({ name: "", email: "", message: "" });

    // Optionally send to backend or email service
  };

  return (
    <div className="flex flex-col w-full bg-white min-h-screen">
      {/* Header and Hero Section */}
      <div className="w-full bg-blue-100 relative">
        <Header />
        {/* <div className="relative">
          <img className="mx-auto opacity-20 w-full max-w-3xl" src="/image 68.png" alt="Decorative" />
          <img className="absolute  top-1/2 left-1/4 transform -translate-x-1/4 -translate-y-1/2 w-full max-w-lg" src="/Frame 1000008456.png" alt="Contact Frame" />
        </div> */}
      </div>

      {/* Decorative Section */}
      <div className="w-full bg-[#f3f3f3] flex justify-center items-center py-20">
        <img className="w-full max-w-4xl" src="/image 84.png" alt="Contact Decoration" />
      </div>

      {/* Contact Form Section */}
      <div className="w-full bg-blue-100 flex flex-col lg:flex-row gap-10 px-4 sm:px-8 md:px-16 py-16 items-center">
        {/* Left Image */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            className="w-full max-w-lg h-auto"
            src="/Frame 1000008442.png"
            alt="Contact Visual"
          />
        </div>

        {/* Form Content */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <div className="flex text-3xl sm:text-4xl font-semibold">
            <p className="text-[#3d3d3d]">Get In</p>
            <p className="ml-2 text-[#F39821]">Touch</p>
          </div>
          <p className="text-lg sm:text-2xl text-[#3d3d3d]">
            Contact our friendly reception staff with any enquiry
          </p>

          {submitted && (
            <div className="bg-green-100 text-green-800 p-4 rounded-lg">
              Your message has been sent successfully!
            </div>
          )}

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-md">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="h-12 sm:h-16 rounded-xl pl-4 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F39821]"
              type="text"
              placeholder="Name"
              aria-label="Name"
              required
            />
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="h-12 sm:h-16 rounded-xl pl-4 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F39821]"
              type="email"
              placeholder="Email address"
              aria-label="Email address"
              required
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="h-32 rounded-xl pl-4 pt-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F39821]"
              placeholder="Message"
              aria-label="Message"
              required
            ></textarea>
            <button
              type="submit"
              className="bg-gradient-to-b from-[#7A5DA8] to-[#F39821] hover:from-[#F39821] hover:to-[#F39821] text-white font-semibold h-12 rounded-xl mt-4"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
