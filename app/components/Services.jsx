"use client";
import Image from "next/image";

const services = [
  {
    title1: "Search engine",
    title2: "optimization",
    img: "/services/seo.png",
    icon: "/icons/icon.png",
    bg: "bg-[#F3F3F3]",
    text: "text-black",
    textbg: "bg-lime-300",
  },
  {
    title1: "Pay-per-click",
    title2: "advertising",
    icon: "/icons/icon.png",
    img: "/services/ppc.png",
    bg: "bg-lime-300",
    text: "text-black",
    textbg: "bg-white",
  },
  {
    title1: "Social Media",
    title2: "Marketing",
    img: "/services/social.png",
    icon: "/icons/icon-wh.png",
    bg: "bg-black",
    text: "text-black",
    textbg: "bg-white",
  },
  {
    title1: "Email",
    title2: "Marketing",
    img: "/services/email.png",
    icon: "/icons/icon.png",
    bg: "bg-white",
    text: "text-black",
    textbg: "bg-lime-300",
  },
  {
    title1: "Content",
    title2: "Creation",
    img: "/services/content.png",
    icon: "/icons/icon.png",
    bg: "bg-lime-300",
    text: "text-black",
    textbg: "bg-white",
  },
  {
    title1: "Analytics and",
    title2: "Tracking",
    img: "/services/analytics.png",
    icon: "/icons/icon-wh.png",
    bg: "bg-black",
    text: "text-black",
    textbg: "bg-lime-300",
  },
];

export default function Services() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="flex items-center gap-3 mb-10">
        <h2 className="bg-lime-300 px-3 py-1 text-lg font-semibold rounded-md">
          Services
        </h2>
        <p className="text-gray-600 max-w-xl">
          At our digital marketing agency, we offer a range of services to help
          businesses grow and succeed online. These services include:
        </p>
      </div>

      {/* Service Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((service) => (
          <div
            key={service.title1}
            className={`rounded-2xl p-8 flex flex-col justify-between border border-gray-300 ${service.bg} ${service.text} transition hover:-translate-y-1 hover:shadow-lg duration-300`}
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`text-xl  font-semibold  `}>
                <p className={`${service.textbg} rounded-md `}>
                  {" "}
                  {service.title1}{" "}
                </p>
                <p className={`${service.textbg} rounded-md w-fit`}>
                  {" "}
                  {service.title2}{" "}
                </p>
              </div>
              <Image
                src={service.img}
                alt={service.title1}
                width={200}
                height={200}
                className="object-contain"
              />
            </div>
            <button className="flex items-center gap-2">
              <Image
                src={service.icon}
                alt="icon"
                width={80}
                height={80}
                className="inline-flex w-7 h-7 "
              />
              <span className="underline  text-sm font-medium">Learn more</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
