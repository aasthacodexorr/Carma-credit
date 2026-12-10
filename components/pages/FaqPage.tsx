"use client";

import { PageShell } from "@/components/layout";
import { Reveal } from "@/components/common/motion";
import FaqAccordion from "@/components/common/FaqAccordion";
import { FAQS } from "@/constants/faqs";

export default function FaqPage() {
  return (
    <PageShell>
      <main className="dw-font min-h-screen bg-[#F4F6F8]">
        <section className="w-full py-14 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 xl:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
              <Reveal className="text-left lg:col-span-4">
                <p className="mb-2 text-sm font-bold uppercase tracking-widest text-brand">
                  Help center
                </p>
                <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#002D42] sm:text-4xl">
                  Frequently asked questions
                </h1>
                <p className="mt-3 text-[15px] leading-relaxed text-[#555555] sm:text-base">
                  You&apos;ve got questions? We&apos;ve got answers about financing, credit, and
                  getting approved with Carma Credit.
                </p>
              </Reveal>

              <div className="lg:col-span-8">
                <FaqAccordion faqs={FAQS} variant="minimal" defaultOpen={null} />
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
