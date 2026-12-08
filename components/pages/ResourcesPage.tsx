"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { easeOut } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Footer, Header } from "../layout";

const creditCards = [
  {
    title: "Rebuilding Credit",
    description: "Steps you can take to improve your credit over time.",
    image: "images/a2.png",
    link:"/rebuild-your-credit",
  },
  {
    title: "New to Canada",
    description: "Information and tips for newcomers looking to finance a vehicle.",
    image: "images/what_do_i_need_hero_hd.png",
    link:"/what-do-i-need",
  },
  {
    title: "Limited Credit History",
    description: "See the documents and information required to apply.",
    image: "images/a3.png",
    link:"/rebuild-your-credit",
  },
  {
    title: "Challenged Credit",
    description: "Learn how credit works and what your score means.",
    image: "images/a5.png",
    link:"/rebuild-your-credit",
  },
  {
    title: "Previous Credit Challenges",
    description: "Learn how to protect yourself and your information.",
    image: "images/a6.png",
    link:"/rebuild-your-credit",
  },
  {
    title: "Non-Prime Financing",
    description: "A step-by-step guide to buying a car with confidence.",
    image: "images/a7.png",
    link:"/how-it-works",
  },
  {
    title: "Less-Than-Perfect Credit",
    description: "Tips to help you plan payments, insurance, and ownership costs.",
    image: "images/a8.png",
    link:"/rebuild-your-credit",
  },
  {
    title: "Car Ownership Tips",
    description: "Helpful advice to keep your vehicle running smoothly for the road ahead.",
    image: "images/a9.png",
    link:"/how-it-works",
  },
];

const features = [
  {
    icon: "BookOpen",
    title: "Educational Guides",
    description: "Learn at your own pace",
  },
  {
    icon: "Wrench",
    title: "Helpful Tools",
    description: "Plan and prepare",
  },
  {
    icon: "HelpCircle",
    title: "Common Questions",
    description: "Get clear answers",
  },
  {
    icon: "Users",
    title: "Expert Support",
    description: "We're here to help",
  },
];

export default function ResourcesPage() {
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
    <>
      <Header />
      <div className="bg-white text-slate-900 selection:bg-[#FF6B35] selection:text-white">
        {/* SECTION 1: HERO */}
        <section className="relative w-full overflow-hidden bg-[#FFFFFF] flex flex-col lg:flex-row lg:items-center lg:min-h-[540px] xl:min-h-[500px]">
          {/* MOBILE/TABLET ONLY: Clearly visible standalone image box stacked right below text */}
          <div className="block lg:hidden w-full px-6 pb-12 pt-6 order-2">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/images/a1.png"
                alt="Carma Credit documents checklist on desk with clipboard, car key, pen and coffee cup"
                fill
                className="block w-full h-full"
                priority
                unoptimized
              />
            </div>
          </div>

          {/* DESKTOP ONLY: Large Flat Lay Image with soft mask fade, positioned behind text on the right */}
          <div className="absolute inset-y-0 right-0 w-[60%] xl:w-[58%] overflow-hidden pointer-events-none hidden lg:block">
            <div
              className="relative w-full h-full"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.25) 5%, rgba(0, 0, 0, 0.7) 14%, black 26%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.25) 5%, rgba(0, 0, 0, 0.7) 14%, black 26%)",
              }}
            >
              <Image
                src="/images/a1.png"
                alt="Carma Credit documents checklist on desk with clipboard, car key, pen and coffee cup"
                fill
                className="block w-full h-full object-cover"
                priority
                unoptimized
              />
            </div>

            {/* SOFT HORIZONTAL FADE: Seamless transition into the text side, desktop only */}
            <div
              className="absolute inset-0 pointer-events-none z-10"
              style={{
                background:
                  "linear-gradient(to right, #FFFFFF 0%, rgba(255, 255, 255, 0.9) 5%, rgba(255, 255, 255, 0.55) 12%, rgba(255, 255, 255, 0.18) 22%, transparent 34%)",
              }}
              aria-hidden="true"
            />
          </div>

          {/* TEXT CONTENT — sits cleanly on its own on mobile, overlays the masked image on desktop */}
          <div className="relative z-20 mx-auto w-full max-w-[1480px] px-6 pt-10 sm:px-12 sm:pt-14 xl:px-16 lg:py-0">
            <div className="max-w-xl">
              {/* Small Top Tagline */}
              <motion.div {...enter(0.0, 10)} className="mb-2">
                <span className="text-[15px] font-bold tracking-[0.18em] text-brand uppercase">
                  Resources
                </span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                {...enter(0.05, 20)}
                className="text-3xl font-black tracking-tight text-[#002D42] sm:text-5xl md:text-[52px] leading-[1.08]"
              >
                Helpful Information <br />
                for <span className="text-[#FF6B35]">Your Journey.</span>
              </motion.h1>

              {/* Subtitle / Description */}
              <motion.div {...enter(0.15)} className="mt-4 space-y-3">
                <p className="text-base font-normal text-[#002D42] sm:text-base leading-relaxed max-w-lg">
                  Guides, tools and tips to help you make confident decisions about your auto financing and get the most out of your car ownership experience.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 2: FEATURES BAR */}
        <section className="bg-white lg:border-b border-gray-200 pt-6 px-4 sm:px-6 lg:px-8 lg:pb-6">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:flex lg:flex-row justify-between items-start lg:items-center gap-6 lg:gap-0">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-4 w-full lg:w-auto relative group">
                <div className="w-5 h-5 lg:w-11 lg:h-11 bg-[#FF6B35] text-white rounded-full flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold">{index + 1}</span>
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-gray-900 m-0">
                    {feature.title}
                  </h4>
                  <p className="text-base text-gray-800 m-0">
                    {feature.description}
                  </p>
                </div>
                {index < features.length - 1 && (
                  <div className="hidden lg:block absolute right-[-24px] top-1/2 -translate-y-1/2 h-9 w-[1px] bg-gray-200" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: GUIDES AND TOOLS GRID */}
        <section className="py-12 bg-white">
          <div className="max-w-[1480px] px-6 sm:px-12 xl:px-16 mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-brand font-bold text-md uppercase tracking-widest block mb-2">
                Explore Our Resources
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002D42] tracking-tight mb-3">
                WHO WE HELP
              </h2>
              <p className="text-slate-600 text-base">
                Practical information to help you move forward with confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {creditCards.map((card) => (
                <Link
                  href={card?.link}
                  key={card.title}
                  className="bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group"
                >
                  <div>
                    <div className="h-44 bg-slate-100 relative overflow-hidden">
                      <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-slate-900 text-lg mb-2 group-hover:text-[#FF6B35] transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-slate-600 text-base leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  <div className="p-5 pt-0 flex justify-end">
                    <span className="w-8 h-8 rounded-full bg-[#FFF0E8] text-[#FF6B35] flex items-center justify-center group-hover:bg-[#FF6B35] group-hover:text-white transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: QUICK LINKS */}
        <section className="py-16 bg-[#FFF0E8]/60 border-t border-b border-slate-100">
          <div className="max-w-[1480px] px-6 sm:px-12 xl:px-16 mx-auto">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-brand font-bold text-md uppercase tracking-widest block mb-2">
                Quick Links
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#002D42] tracking-tight">
                Other Helpful Resources
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link href={"/financing"} className="bg-white p-6 rounded-xl border border-slate-200/70 shadow-sm flex flex-col justify-between group hover:border-[#FF6B35]/30 transition-all">
                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-1">Check Your Credit Score</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">View your score with no impact to your credit.</p>
                </div>
                <div className="mt-6 flex justify-end">
                  <span className="w-6 h-6 rounded-full bg-[#FFF0E8] text-[#FF6B35] flex items-center justify-center group-hover:bg-[#FF6B35] group-hover:text-white transition-colors">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>

              <Link href={"/payment-calculator"} className="bg-white p-6 rounded-xl border border-slate-200/70 shadow-sm flex flex-col justify-between group hover:border-[#FF6B35]/30 transition-all">
                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-1">Payment Estimator</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">Get an idea of what your payments could be.</p>
                </div>
                <div className="mt-6 flex justify-end">
                  <span className="w-6 h-6 rounded-full bg-[#FFF0E8] text-[#FF6B35] flex items-center justify-center group-hover:bg-[#FF6B35] group-hover:text-white transition-colors">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>

              <Link href={"/what-do-i-need"} className="bg-white p-6 rounded-xl border border-slate-200/70 shadow-sm flex flex-col justify-between group hover:border-[#FF6B35]/30 transition-all">
                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-1">Glossary of Terms</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">Understand common auto financing terms.</p>
                </div>
                <div className="mt-6 flex justify-end">
                  <span className="w-6 h-6 rounded-full bg-[#FFF0E8] text-[#FF6B35] flex items-center justify-center group-hover:bg-[#FF6B35] group-hover:text-white transition-colors">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>

              <Link href={"/faq"} className="bg-white p-6 rounded-xl border border-slate-200/70 shadow-sm flex flex-col justify-between group hover:border-[#FF6B35]/30 transition-all">
                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-1">FAQs</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">Find quick answers to popular questions.</p>
                </div>
                <div className="mt-6 flex justify-end">
                  <span className="w-6 h-6 rounded-full bg-[#FFF0E8] text-[#FF6B35] flex items-center justify-center group-hover:bg-[#FF6B35] group-hover:text-white transition-colors">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            </div>
            </div>
        </section>

        {/* SECTION 5: SPECIALIST SUPPORT */}
        <section className="relative w-full py-12 sm:py-16 lg:py-0 bg-white lg:my-16">
          <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-12 xl:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
              {/* Left Column: Specialist Photo with Script Overlay */}
              <div className="lg:col-span-6">
                <div className="relative w-full overflow-hidden shadow-md bg-slate-100 rounded-2xl">
                  <Image
                    src="/images/what_do_i_need_specialist_hd.png"
                    alt="Carma Credit auto financing specialist meeting with customer"
                    width={1730}
                    height={909}
                    className="block w-full h-auto rounded-2xl object-cover"
                    priority
                    unoptimized
                  />
                </div>
              </div>

              <div className="lg:col-span-6 bg-slate-50 p-2 sm:p-12 rounded-2xl flex flex-col items-start justify-center">
                <span className="text-brand font-bold text-md uppercase tracking-widest block mb-2">
                  Still Have Questions?
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#002D42] tracking-tight mb-3">
                  We&apos;re Here to Help.
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  Our team is ready to answer your questions and provide the support you need.
                </p>
                <Link
                  href="/financing"
                  className="inline-flex items-center space-x-2 rounded-full bg-[#FF6B35] px-4 text-sm lg:px-7 py-3.5 lg:text-base font-bold text-[#002D42] hover:bg-[#002D42] hover:text-white shadow-lg shadow-[#FF6B35]/20 transition-all duration-300 "
                >
                  <span>Talk to an Auto Financing Specialist</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: READY TO GET STARTED? (Dark Sunset Highway CTA Banner) */}
        <section className="relative w-full overflow-hidden bg-[#002D42] py-10 sm:py-12 lg:py-14">
          {/* Background Image on Right Side */}
          <div className="absolute inset-y-0 right-0 w-full lg:w-[58%] overflow-hidden pointer-events-none opacity-85 lg:opacity-100">
            <Image
              src="/images/what_do_i_need_sunset_hd.png"
              alt="Carma Credit auto financing specialist meeting with customer"
              fill
              className="block w-full h-auto object-cover "
              priority
              unoptimized
            />

            {/* Smooth gradient blend into the dark left side */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#002D42] via-[#002D42]/60 to-transparent"
              aria-hidden="true"
            />

            {/* Overlay Text positioned on the right side image */}
            <div className="absolute right-12 bottom-12 lg:right-20 lg:bottom-16 z-10 hidden sm:block text-right">
              <p className="font-handwriting italic text-white text-2xl lg:text-3xl leading-snug tracking-wide drop-shadow-md">
                Same Roads.<br />
                Brighter<br />
                Tomorrows.
              </p>
              <div className="w-28 lg:w-32 h-[3px] bg-[#FF6B35] mt-2 ml-auto rounded-full" />
            </div>
          </div>

          <div className="max-w-[1480px] px-6 sm:px-12 xl:px-16 mx-auto relative z-10">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-4xl text-white font-extrabold tracking-tight mb-3">
                Start Your Journey Today.
              </h2>
              <p className="text-slate-300 text-lg mb-8">
                It only takes 2 minutes. No judgment. No obligation.
              </p>
              <Link
                href="/financing"
                className="inline-flex items-center space-x-2 rounded-full bg-[#FF6B35] px-7 py-3.5 text-base font-bold text-[#002D42] hover:bg-[#002D42] hover:text-white shadow-lg shadow-[#FF6B35]/20 transition-all duration-300 "
              >
                <span>Start my auto financing quiz</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5]" />
              </Link>
            </div>
          </div>

        </section>
      </div>
      <Footer />
    </>
  );
}