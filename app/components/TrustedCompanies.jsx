'use client';
import Image from 'next/image';

const companies = [
  { name: 'Amazon', src: '/logos/amazon.svg' },
  { name: 'Dribbble', src: '/logos/dribble.svg' },
  { name: 'HubSpot', src: '/logos/hubspot.svg' },
  { name: 'Notion', src: '/logos/notion.svg' },
  { name: 'Netflix', src: '/logos/netflix.svg' },
  { name: 'Zoom', src: '/logos/zoom.svg' },
];

export default function TrustedCompanies() {
  return (
    <section className="max-w-6xl mx-auto border-t border-gray-100 px-6 py-10">
      <div className="flex flex-wrap  items-center justify-start gap-20 ">
        {companies.map((company) => (
          <Image
            key={company.name}
            src={company.src}
            alt={company.name}
            width={100}
            height={40}
            className="object-contain"
          />
        ))}
      </div>
    </section>
  );
}
