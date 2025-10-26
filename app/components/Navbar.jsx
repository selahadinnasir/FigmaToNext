'use client';
import Link from 'next/link';
import Image from 'next/image';
export default function Navbar() {
  return (
    <header className="w-full border-b border-gray-200">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center flex-wrap justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image
            src="/Logo.png"
            alt="Digital Marketing Illustration"
            width={400}
            height={400}
            className="w-full"
          />
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li>
            <Link href="#">About us</Link>
          </li>
          <li>
            <Link href="#">Services</Link>
          </li>
          <li>
            <Link href="#">Use Cases</Link>
          </li>
          <li>
            <Link href="#">Pricing</Link>
          </li>
          <li>
            <Link href="#">Blog</Link>
          </li>
        </ul>

        {/* Button */}
        <button className="hidden md:mt-3 md:inline-block border border-gray-800 px-5 py-2 rounded-md hover:bg-gray-100 transition">
          Request a quote
        </button>
      </nav>
    </header>
  );
}
