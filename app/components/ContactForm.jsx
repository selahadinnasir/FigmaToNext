'use client';

import React from 'react';
import Image from 'next/image';

export default function ContactForm() {
  return (
    <section className="w-full min-h-screen bg-white flex flex-col items-center justify-center py-12 px-6">
      {/* Top Heading */}
      <div className="w-full max-w-6xl flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-8">
        <h2 className="text-xl sm:text-2xl font-semibold">
          <span className="bg-lime-300 px-3 py-1 rounded-md text-black">
            Contact Us
          </span>
        </h2>
        <p className="text-sm sm:ml-3 text-gray-700 max-w-sm">
          Connect with Us; Let’s Discuss Your <br /> Digital Marketing Needs
        </p>
      </div>

      {/* Form Container */}
      <div className="w-full max-w-6xl flex md:justify-between flex-col  md:flex-row bg-gray-50 rounded-3xl shadow-sm overflow-hidden">
        {/* Left Side - Form */}
        <div className="w-full md:w-2/3 lg:w-1/2 p-8 sm:p-12">
          {/* Radio Options */}
          <div className="flex items-center gap-6 mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="inquiryType"
                defaultChecked
                className="w-4 h-4 accent-lime-400"
              />
              <span className="text-sm font-medium text-gray-800">Say Hi</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="inquiryType"
                className="w-4 h-4 accent-lime-400"
              />
              <span className="text-sm font-medium text-gray-800">
                Get a Quote
              </span>
            </label>
          </div>

          {/* Name */}
          <div className="mb-4">
            <label className="text-sm text-gray-700 block mb-1">Name</label>
            <input
              type="text"
              placeholder="Name"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-lime-400"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="text-sm text-gray-700 block mb-1">
              Email<span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Email"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-lime-400"
            />
          </div>

          {/* Message */}
          <div className="mb-6">
            <label className="text-sm text-gray-700 block mb-1">
              Message<span className="text-red-500">*</span>
            </label>
            <textarea
              placeholder="Message"
              rows={4}
              className="w-full border border-gray-300 rounded-md px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-lime-400"
            ></textarea>
          </div>

          {/* Button */}
          <button className="w-full  bg-gray-900 text-white font-medium px-6 py-2 rounded-md hover:bg-gray-800 transition">
            Send Message
          </button>
        </div>

        {/* Right Side - Image Placeholder */}
        {/* <div className=" w-full md:w-1/3 relative ">
          <div className="absolute top-0 right-0 h-full w-full">
            <Image
              src="/contact-illustration.png"
              alt="Contact Illustration"
              width={300}
              height={200}
              className="md:w-full  md:ml-[46%] h-[75%] mt-[15%]"
            />
          </div>
        </div> */}

        <div className="relative w-full md:h-[500px] md:w-1/3">
          <div className="md:absolute top-2 right-0 h-full w-full sm:flex justify-center items-center ">
            <Image
              src="/contact-illustration.png"
              alt="Contact Illustration"
              width={300}
              height={200}
              className=" md:h-[85%] w-full ml-[10%]
               [@media(min-width:830px)]:ml-[30%] 
               [@media(min-width:930px)]:ml-[40%]
                [@media(min-width:950px)]:ml-[50%]
                [@media(min-width:1030px)]:ml-[50%]
                object-cover object-left"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
