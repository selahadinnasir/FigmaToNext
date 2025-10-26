"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-12">
      {/* Left Content */}
      <div className="flex-1">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-gray-900">
          Navigating the <br /> digital landscape <br /> for success
        </h1>
        <p className="text-gray-600 mb-8 max-w-md">
          Our digital marketing agency helps businesses grow and succeed online
          through a range of services including SEO, PPC, social media
          marketing, and content creation.
        </p>
        <button className="bg-black text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition">
          Book a consultation
        </button>
      </div>

      {/* Right Image */}
      <div className="flex-1 flex justify-center">
        <Image
          src="/Illustration.png" 
          alt="Digital Marketing Illustration"
          width={400}
          height={400}
          className="object-contain"
        />
      </div>
    </section>
  );
}
