"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Consultation",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
  },
  {
    id: 2,
    title: "Research and Strategy Development",
    description:
      "We conduct market research and analyze your competitors to develop a solid strategy. This helps us identify opportunities and set clear, measurable goals.",
  },
  {
    id: 3,
    title: "Implementation",
    description:
      "Once the strategy is approved, our team executes the plan, ensuring that all activities align with your brand and objectives.",
  },
  {
    id: 4,
    title: "Monitoring and Optimization",
    description:
      "We continuously monitor results and optimize our strategies to ensure consistent growth and maximum return on investment.",
  },
];

export default function WorkingProcess() {
  const [openStep, setOpenStep] = useState(1);

  const toggleStep = (id) => {
    setOpenStep(openStep === id ? null : id);
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="flex  mb-8 flex-wrap gap-4">
        <h2 className="text-2xl md:text-3xl font-semibold">
          <span className="bg-lime-400 px-2 py-1 rounded-md">
            Our Working Process
          </span>
        </h2>
        <p className="text-sm text-gray-600 leading-tight">
          Step-by-Step Guide to Achieving <br /> Your Business Goals
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-4">
        {steps.map((step) => (
          <div
            key={step.id}
            className={`rounded-2xl border shadow-sm transition-all duration-300 overflow-hidden ${
              openStep === step.id
                ? "bg-lime-300 border-lime-300"
                : "bg-gray-100 border-gray-200"
            }`}
          >
            {/* Step Header */}
            <button
              onClick={() => toggleStep(step.id)}
              className="flex items-center justify-between w-full px-6 py-4 text-left"
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold">
                  {String(step.id).padStart(2, "0")}
                </span>
                <h3 className="text-base md:text-lg font-semibold">
                  {step.title}
                </h3>
              </div>
              <span className="text-sm bg-gray-100 rounded-full border-2 text-black p-2">
                {openStep === step.id ? (
                  <Minus size={15} strokeWidth={5} />
                ) : (
                  <Plus size={20} strokeWidth={5} />
                )}
              </span>
            </button>

            {/* Step Content */}
            {openStep === step.id && (
              <div className="mx-6 pb-5 border-t border-black">
                <p className="text-sm text-gray-700 mt-3 leading-relaxed">
                  {step.description}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
