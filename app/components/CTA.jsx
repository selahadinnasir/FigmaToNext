"use client";
import Image from "next/image";

export default function CTA() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="bg-gray-100 rounded-3xl flex flex-col md:flex-row justify-between items-center px-8 md:px-16 py-12 relative overflow-hidden">
        {/* Left content */}
        <div className="flex-1 z-10">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Let’s make things happen
          </h2>
          <p className="text-gray-700 mb-6 max-w-md">
            Contact us today to learn more about how our digital marketing
            services can help your business grow and succeed online.
          </p>
          <button className="bg-black text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition">
            Get your free proposal
          </button>
        </div>

        {/* Right Illustration */}
        <div className="flex-1 flex justify-end items-center mt-10 md:mt-0">
          <Image
            src="/Illustration.png" // replace with actual image from Figma
            alt="Illustration"
            width={220}
            height={220}
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
