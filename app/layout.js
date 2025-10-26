import './globals.css';
import { Space_Grotesk } from 'next/font/google';

export const metadata = {
  title: 'Positivus | Digital Marketing Agency',
  description:
    'Helping businesses navigate the digital landscape with SEO, PPC, and social media marketing.',
};

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700'], // choose weights you need
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="font-spaceGrotesk  text-gray-900 bg-white">
        {children}
      </body>
    </html>
  );
}
