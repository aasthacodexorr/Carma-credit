import Image from "next/image";
import Link from "next/link";
import { CarFront, ArrowRight } from "lucide-react";

const HowItWorksSteps = () => {
  const steps = [
    {
      stepNum: "1",
      icon: "/images/icon_1.png",
      title: "Take the 2-Minute Quiz",
      description:
        "Tell us a little about yourself and your current situation.",
    },
    {
      stepNum: "2",
      icon: "/images/icon_2.png",
      title: "Talk to a Credit Specialist",
      description:
        "We'll understand your situation and walk you through your financing options.",
    },
    {
      stepNum: "3",
      icon: "/images/icon_3.png",
      title: "We Work With Our Lenders",
      description:
        "We'll explore financing options that fit your budget and financial situation.",
    },
    {
      stepNum: "4",
      icon: null,
      title: "Find Your Car",
      description:
        "Choose your dream vehicle from our extensive inventory network.",
    },
  ];

  return (
    <section className="w-full bg-white pt-0 pb-6 text-[#002D42] sm:py-0">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 xl:px-10">
        {/* Section Header */}
        <h2 className="text-left lg:text-center text-3xl font-extrabold tracking-tight text-[#002D42] sm:text-4xl">
          How it works
        </h2>

        {/* Steps Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <div
              key={item.stepNum}
              className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-6 text-left shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 hover:border-slate-300 hover:shadow-sm sm:p-7"
            >
              {/* Icon */}
              <div className="flex h-12 w-12">
                {item.icon ? (
                  <Image
                    src={item.icon}
                    alt=""
                    width={32}
                    height={32}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <CarFront className="h-full w-full text-[#FF6B35]" strokeWidth={1.75} />
                )}
              </div>

              {/* Title */}
              <h3 className="mt-5 text-lg font-bold leading-snug text-[#002D42]">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm font-normal leading-relaxed text-[#555555] sm:text-[15px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-8 flex justify-start lg:justify-center">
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