"use client";

import { FaqAccordion, Reveal } from "@/components/common";
import { FAQS } from "@/constants/faqs";

const HomeFaq = () => {
  return (
    <section id="faq" className="dw-font mb-10 w-full py-2 md:py-0 lg:mb-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 xl:px-10">
        <Reveal className="mb-8 text-center md:mb-10">
          <h2 className="text-[clamp(1.75rem,3.8vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.03em] text-[#002D42]">
            Frequently asked questions
          </h2>
        </Reveal>

        <FaqAccordion faqs={FAQS} />
      </div>
    </section>
  );
};

export default HomeFaq;
