'use client';
import Image from 'next/image';
import Link from 'next/link';
import { FaLinkedinIn, FaFacebookF, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <footer className="bg-[#191A23]  text-white px-3 md:px-10 py-6 rounded-t-3xl">
        {/* Top Row — Logo + Nav + Socials */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8  pb-3">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image
              src="/logos/logo.svg"
              alt="Positivus Logo"
              width={100}
              height={100}
              className="object-contain"
            />
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm underline underline-offset-4">
            {['About us', 'Services', 'Use Cases', 'Pricing', 'Blog'].map(
              (item, i) => (
                <Link
                  key={i}
                  href="#"
                  className="text-gray-200 hover:text-[#C1FF72] transition-colors"
                >
                  {item}
                </Link>
              )
            )}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-4  text-sm">
            <Link
              href="#"
              className="hover:text-[#C1FF72] bg-white text-[#191A23] rounded-full p-[3px]  transition-colors"
            >
              <FaLinkedinIn />
            </Link>
            <Link
              href="#"
              className="hover:text-[#C1FF72] bg-white text-[#191A23] rounded-full p-[3px] transition-colors"
            >
              <FaFacebookF />
            </Link>
            <Link
              href="#"
              className="hover:text-[#C1FF72] bg-white text-[#191A23] rounded-full p-[3px] transition-colors"
            >
              <FaTwitter />
            </Link>
          </div>
        </div>

        {/* Middle Row — Contact & Subscribe */}
        <div className="flex flex-col  md:flex-row justify-between gap-10 md:gap-16 mt-10 border-b border-gray-700 pb-6">
          {/* Contact Info */}
          <div className="text-sm leading-6 md:w-1/2">
            <p className="bg-[#C1FF72] rounded-lg  pl-1 pr-1 w-fit text-black font-semibold mb-2">
              Contact us:
            </p>
            <p>Email: info@positivus.com</p>
            <p>Phone: 555-567-8901</p>
            <p>Address: 1234 Main St</p>
            <p>Moonstone City, Stardust State 12345</p>
          </div>

          {/* Subscribe Form */}
          <div className="bg-[#292A32] h-[120px] flex justify-center items-center rounded-xl w-full md:w-[600px]">
            <form className="flex flex-col sm:flex-row gap-2 md:gap-4">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 text-sm w-[50%] bg-transparent border border-gray-400 rounded-md px-2 py-0.5 text-white placeholder-gray-400 focus:outline-none focus:border-[#C1FF72]"
              />
              <button
                type="submit"
                className="bg-[#C1FF72] w-[50%] text-sm text-black font-medium px-2 py-2 rounded-md hover:opacity-90 transition-all"
              >
                Subscribe to news
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Row — Copyright & Privacy */}
        <div className="flex flex-col  md:flex-row items-start mt-10 text-xs text-gray-400 gap-2">
          <p>© 2023 Positivus. All Rights Reserved.</p>
          <Link
            href="#"
            className="hover:text-[#C1FF72] transition-colors ml-2"
          >
            Privacy Policy
          </Link>
        </div>
      </footer>
    </section>
  );
}
