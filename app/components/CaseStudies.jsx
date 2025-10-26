"use client";

const studies = [
  {
    text: "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
  },
  {
    text: "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
  },
  {
    text: "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
  },
];

export default function CaseStudies() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="flex items-center gap-3 mb-10">
        <h2 className="bg-lime-300 px-3 py-1 text-3xl font-bold rounded-md">
          Case Studies
        </h2>
        <p className="text-gray-600 max-w-2xl">
          Explore Real-Life Examples of Our Proven Digital Marketing <br></br>{" "}
          Success through Our Case Studies
        </p>
      </div>

      {/* Cards */}

      <div className="grid md:grid-cols-3 bg-black text-white rounded-3xl overflow-hidden">
        {studies.map((study, index) => (
          <div
            key={index}
            className={`p-2 flex m-6 flex-col justify-evenly ${
              index < studies.length - 1
                ? " md:border-r md:border-gray-400"
                : ""
            } `}
          >
            <div
              className={`relative text-gray-300  pr-3 mb-6 leading-relaxed `}
            >
              {study.text}
            </div>
            <button className="flex items-center text-xl gap-2 text-lime-300  hover:underline">
              Learn more <span className="font-semibold">↗</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
