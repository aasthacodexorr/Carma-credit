import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function CreditScoreBanner() {
  return (
    <section className="w-full bg-white pt-12 px-6 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-[1480px] px-0 sm:px-12 xl:px-16 mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">

        {/* Left Content Area */}
        <div className="flex-1 max-w-xl text-left">
          {/* Main Headline */}
          <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-extrabold text-[#002D42] leading-[1.15] mb-6 tracking-tight">
            Check Your Credit Score{' '}<br/>
            <span className=" block sm:inline mt-1 sm:mt-0 text-[#FF6B35]">(No Impact to Your Credit)</span>
          </h1>

          {/* CTA Button */}
          <div className="mb-8 flex justify-start">
            <Link 
              href="/financing" 
              className="inline-flex items-center justify-center bg-[#FF6B35] hover:bg-[#002D42] text-[#002D42] hover:text-white font-bold py-3.5 px-8 rounded-full shadow-md transition-all duration-200 transform hover:-translate-y-0.5 text-base"
            >
              Check My Credit Score <ArrowRight className="ml-2 w-5 h-5" />
            </Link> 
          </div>

          {/* Feature Checkmarks List */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-start gap-6 text-[#555555] font-semibold text-base">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[#FF6B35] flex items-center justify-center text-[#002D42]">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <span>Soft Pull</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[#FF6B35] flex items-center justify-center text-[#002D42]">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <span>No Impact</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[#FF6B35] flex items-center justify-center text-[#002D42]">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <span>Instant Results</span>
            </div>
          </div>
        </div>

        {/* Right Visual Area (Phone + Side Text) */}
        <div className="relative flex flex-col  sm:flex-row items-center lg:items-end justify-center lg:justify-start gap-8 w-full lg:w-auto mt-8 lg:mt-0">

          {/* Background subtle soft peach circle effect behind phone */}
          <div className="absolute -bottom-10 w-72 h-72 bg-[#FFF0E8] rounded-full blur-3xl -z-10 opacity-90" />

          {/* Phone Mockup Container */}
          <div className="relative w-full max-w-[280px]  sm:max-w-[320px] flex justify-center">
            <div className="relative w-full overflow-hidden">
              <Image
                src="/images/h1.png"
                alt="Carma Credit score preview on phone mockup"
                width={800}
                height={1000}
                className="block w-full h-auto"
                priority
                unoptimized
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}