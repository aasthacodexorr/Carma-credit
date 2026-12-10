"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { easeOut } from "./motion";
import { ArrowRight, Check } from "lucide-react";

const DrivewayHero = () => {
  const reduce = useReducedMotion();

  const enter = (delay = 0, y = 24, x = 0) =>
    reduce
      ? undefined
      : {
        initial: { opacity: 0, y, x },
        animate: { opacity: 1, y: 0, x: 0 },
        transition: { duration: 0.65, delay, ease: easeOut },
      };

  return (
    <section className="w-full bg-white">
      <div className="relative mx-auto flex min-h-[480px] flex-col pb-10 items-center justify-end overflow-hidden text-center sm:min-h-[540px] lg:min-h-[600px]">
        {/* Background Lifestyle Image */}
        <Image
          src="/images/hero-family.jpg"
          alt="Family enjoying a scenic road trip inside their vehicle"
          fill
          className="object-cover object-center"
          priority
          unoptimized
        />

        {/* Subtle Dark Overlay for Text Readability */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#002D42]/80 via-[#002D42]/35 to-[#002D42]/15"
          aria-hidden="true"
        />

        {/* Centered Hero Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-4 sm:px-6 xl:px-10">
          <motion.h1
            {...enter(0.05, 20)}
            className="text-3xl font-black tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-[40px] leading-[1.08]"
          >
            Everyone Deserves <br className="sm:hidden" />
            a <span className="">Second Chance.</span>
          </motion.h1>

          {/* Call to Action Button */}
          <motion.div {...enter(0.2)} className="mt-5">
            <Link
              href="/financing"
              className="inline-flex items-center space-x-2 rounded-full bg-[#FF6B35] px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:bg-[#002D42] hover:text-white"
            >
              <span>Start My 2-Minute Quiz</span>
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </Link>
          </motion.div>

          {/* Trust Check Items */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm font-medium text-white/95 sm:text-base">
            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF6B35] text-[#002D42]">
                <Check className="h-3 w-3 stroke-[3]" />
              </div>
              <span>No judgment.</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF6B35] text-[#002D42]">
                <Check className="h-3 w-3 stroke-[3]" />
              </div>
              <span>No obligation.</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF6B35] text-[#002D42]">
                <Check className="h-3 w-3 stroke-[3]" />
              </div>
              <span>Automotive financing only</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DrivewayHero;