import Link from "next/link";
import { ArrowRight } from "lucide-react";

const HowItWorksSteps = () => {
  const steps = [
    {
      stepNum: "01",
      title: "Take the 2-Minute Quiz",
      description:
        "Tell us a little about yourself and your current situation.",
    },
    {
      stepNum: "02",
      title: "Talk to a Credit Specialist",
      description:
        "We'll understand your situation and walk you through your financing options.",
    },
    {
      stepNum: "03",
      title: "We Work With Our Lenders",
      description:
        "We'll explore financing options that fit your budget and financial situation.",
    },
    {
      stepNum: "04",
      title: "Find Your Car",
      description:
        "Choose your dream vehicle from our extensive inventory network.",
    },
  ];

  return (
    <section className="w-full bg-white pt-0 pb-6 text-[#002D42] sm:py-0">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 xl:px-10">
        {/* Section Header */}
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#002D42] sm:text-4xl">
          How it works
        </h2>

        {/* Numbered Steps Band */}
        <div className="mt-8 border-y border-slate-200 py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            {steps.map((item) => (
              <div
                key={item.stepNum}
                className="flex flex-col items-center text-center lg:items-start lg:text-left"
              >
                <span className="text-xs font-bold tracking-wider text-[#FF6B35]">
                  {item.stepNum}
                </span>

                <h3 className="mt-3 text-lg font-bold leading-snug text-[#002D42]">
                  {item.title}
                </h3>

                <p className="mt-2.5 max-w-xs text-sm font-normal leading-relaxed text-[#555555] sm:text-[15px] lg:max-w-none">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/financing"
            className="inline-flex items-center space-x-2 rounded-full bg-[#FF6B35] px-8 py-3.5 text-base font-bold text-white shadow-md shadow-[#FF6B35]/20 transition-all duration-200 hover:bg-[#002D42] hover:text-white"
          >
            <span>Start My 2-Minute Quiz</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSteps;