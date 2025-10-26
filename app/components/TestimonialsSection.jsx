// ask gpt with chat vertacal line fix, it didn't show anything
// {/* Slider Container */}
// <div className="relative bg-gray-800 text-white rounded-3xl py-12 px-6 md:px-12 h-80 overflow-hidden">
//   {/* Testimonial Content - horizontal flex row */}
//   <div
//     // the wrapper that moves left/right
//     className="flex transition-transform duration-700 ease-in-out h-full"
//     style={{
//       // NEW FORMULA: -(current * 50%) + 25% offset for centering
//       transform: `translateX(${-current * 50 + 25}%)`,
//     }}
//   >
//     {/* Map twice to create the visual circular/infinite loop effect for peeking */}
//     {testimonials.concat(testimonials).map((item, index) => (
//       <div
//         // key is unique across the doubled array
//         key={index}
//         // NEW SLIDE SIZING: w-1/2 (50%) - removed mx-[3%]
//         // px-4/8 adjusted to be more contained since w is 50%
//         className={`flex-shrink-0 w-1/2 flex flex-col justify-center items-center text-center px-4 md:px-8 transition-all duration-700 ease-in-out`}
//       >
//         {/* ---- Slide internals ---- */}
//         {/* ---- Keep your slide internals exactly as they were ---- */}
'use client';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { PiStarFourFill } from 'react-icons/pi';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { IoIosArrowRoundBack } from 'react-icons/io';
import { IoIosArrowRoundForward } from 'react-icons/io';

const testimonials = [
  {
    quote:
      'The professionalism and dedication of the Positivus team helped us reach new audiences and significantly boost our conversions. Their creativity and results-driven approach make them stand out.',
    name: 'John Smith',
    role: 'Marketing Director at XYZ Corp',
  },
  {
    quote:
      'Working with Positivus was a game-changer for our brand. Their SEO strategy and campaign management drove measurable results, and their communication made everything smooth and transparent.',
    name: 'Jane Doe',
    role: 'CEO at GrowthPoint',
  },
  {
    quote:
      'The professionalism and dedication of the Positivus team helped us reach new audiences and significantly boost our conversions. Their creativity and results-driven approach make them stand out.',
    name: 'Michael Brown',
    role: 'Digital Strategy Lead at InnovateX',
  },
  {
    quote:
      'The professionalism and dedication of the Positivus team helped us reach new audiences and significantly boost our conversions. Their creativity and results-driven approach make them stand out.',
    name: 'Michael Brown',
    role: 'Digital Strategy Lead at InnovateX',
  },
];

const extendedTestimonials = [
  testimonials[testimonials.length - 1], // clone last
  ...testimonials,
  testimonials[0], // clone first
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  const nextSlide = () =>
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));

  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      {/* Header */}
      <div className="flex items-start  flex-wrap gap-4 mb-12">
        <h2 className="text-2xl md:text-3xl font-semibold">
          <span className="bg-lime-400 px-2 py-1 rounded-md">Testimonials</span>
        </h2>
        <p className="text-sm text-gray-600 max-w-sm">
          Hear from our satisfied clients: Read our testimonials to learn more
          about our digital marketing services
        </p>
      </div>

      {/* Slider Container */}
      <div className="relative bg-gray-800 text-white rounded-3xl py-12 px-6 md:px-12 h-fit overflow-hidden">
        {/* Testimonial Content - horizontal flex row */}
        <div
          // the wrapper that moves left/right
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(calc(25% - ${(current + 1) * 50}%))`,
          }}
        >
          {extendedTestimonials.map((item, index) => (
            <div
              // key is unique across the doubled array
              key={index}
              // NEW SLIDE SIZING: w-1/2 (50%) - removed mx-[3%]
              // px-4/8 adjusted to be more contained since w is 50%
              className={`flex flex-shrink-0 w-1/2 flex-col justify-center items-center text-center px-4 md:px-8 transition-all duration-700 ease-in-out`}
            >
              {/* ---- Slide internals ---- */}
              {/* ---- Keep your slide internals exactly as they were ---- */}
              <div className="relative bg-[#1c1c1c]  border border-lime-300 rounded-4xl py-4 px-6 md:px-12 w-full">
                <p className="text-gray-200 text-sm md:text-base leading-relaxed mb-6">
                  “{item.quote}”
                </p>
                {/* speech-tip etc.  */}
                <div className="absolute bottom-0 left-10 translate-y-[11px] w-5 h-5 bg-[#1c1c1c] border-b border-r border-lime-300 rotate-45"></div>
                <div className="absolute  -bottom-14 left-12  flex flex-col mt-6   items-start">
                  <div className="text-lime-400 font-semibold text-sm md:text-base">
                    {item.name}
                  </div>
                  <div className="text-gray-400 text-xs md:text-sm">
                    {item.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <div className="mt-[15%] w-1/2 mx-20">
          {/* Arrows positioned below border */}

          <div className="flex justify-between ">
            <button onClick={prevSlide} className=" transition">
              <IoIosArrowRoundBack
                size={25}
                className={`cursor-pointer transition ${
                  current === 0
                    ? 'text-gray-600'
                    : 'text-white hover:text-lime-300'
                }`}
              />
            </button>
            {/* stars atcenter */}
            <div className="flex  justify-center items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`transition-all`}
                >
                  <PiStarFourFill
                    size={10}
                    className={`w-3 h-3 rotate-45 ${
                      current === index ? 'text-lime-400' : 'text-white'
                    }`}
                  />
                </button>
              ))}
            </div>
            <button onClick={nextSlide} className="transition">
              <IoIosArrowRoundForward
                size={25}
                className={`transition ${
                  current === testimonials.length - 1
                    ? 'text-gray-600 '
                    : 'text-white hover:text-lime-300'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
