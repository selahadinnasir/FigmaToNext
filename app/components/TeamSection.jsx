import { FaLinkedin } from 'react-icons/fa';
import Image from 'next/image';

const teamMembers = [
  {
    name: 'John Smith',
    role: 'CEO and Founder',
    experience:
      '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy',
    image: '/team/john.png',
  },
  {
    name: 'Jane Doe',
    role: 'Director of Operations',
    experience:
      '7+ years of experience in project management and team leadership. Strong organizational and communication skills',
    image: '/team/jane.png',
  },
  {
    name: 'Michael Brown',
    role: 'Senior SEO Specialist',
    experience:
      '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization',
    image: '/team/michael.png',
  },
  {
    name: 'Emily Johnson',
    role: 'PPC Manager',
    experience:
      '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis',
    image: '/team/emily.png',
  },
  {
    name: 'Brian Williams',
    role: 'Social Media Specialist',
    experience:
      '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement',
    image: '/team/brian.png',
  },
  {
    name: 'Sarah Kim',
    role: 'Content Creator',
    experience:
      '2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries',
    image: '/team/sarah.png',
  },
];

export default function TeamSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="flex items-start flex-wrap gap-4 mb-12">
        <h2 className="text-2xl md:text-3xl font-semibold">
          <span className="bg-lime-400 px-2 py-1 rounded-md">Team</span>
        </h2>
        <p className="text-sm text-gray-600 max-w-sm">
          Meet the skilled and experienced team behind our successful digital
          marketing strategies
        </p>
      </div>

      {/* Team Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="relative bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 p-6 flex flex-col justify-between text-center"
          >
            {/* Image Section */}
            <div className="flex h-[64] mb-4 relative">
              <div className="absolute top-0 right-0 ">
                <Image
                  src="/logos/linkedin.svg"
                  alt={member.icon}
                  width={24}
                  height={24}
                />
              </div>
              <div className="absolute  top-0 left-0 ">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={64}
                  height={64}
                />
                {/* {w-full, w-44, ml-12} */}
              </div>
              <div className="flex  mx-auto items-end w-[75%] mb-0 ">
                <div className="flex flex-col ml-9 w-44 items-start">
                  <h3 className="font-semibold text-sm">{member.name}</h3>
                  <p className="text-gray-700  text-sm ">{member.role}</p>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div className="text-gray-600 text-sm border-t border-black/20 pt-3 mt-2">
              {member.experience}
            </div>
          </div>
        ))}
      </div>

      {/* See all team button */}
      <div className="flex justify-end mt-10">
        <button className="bg-gray-800 text-gray-200 px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition-all">
          See all team
        </button>
      </div>
    </section>
  );
}
