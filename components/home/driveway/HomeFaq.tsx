"use client";

import { FaqAccordion, Reveal } from "@/components/common";
import { FAQS } from "@/constants/faqs";

const HomeFaq = () => {
  return (
    <section id="faq" className="dw-font w-full bg-[#F4F6F8] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 xl:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:text-left lg:col-span-4">
            <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#002D42] sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#555555] sm:text-base">
              Have questions about financing your car? We&apos;ve got you covered.
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <FaqAccordion faqs={FAQS} variant="minimal" defaultOpen={null} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeFaq;
