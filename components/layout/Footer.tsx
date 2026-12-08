/* =========================
   Footer Component (Layout)
   Driveway-matched UI with Carma Credit links:
   - Brand + tagline
   - Link columns (Resources, Company, Contact)
   - Legal bar
========================= */

"use client";

import Link from "next/link";
import Image from "next/image";
import zlogo from "@/assets/brand/zlogo.png";
import { useAppConfig } from "@/app/providers";
import { usePathname } from "next/navigation";
import { fallbackValue, defaultAppConfig } from "@/lib/appConfig";
import { Phone } from "lucide-react";

const LINK = "text-[14px] font-medium leading-[22px] text-white/90 transition-colors hover:text-[#FF6B35]";
const PHONE_DISPLAY = "1-(855)-647-8500";
const PHONE_HREF = "tel:+1-(855)-647-8500";

const Footer = () => {
  const appConfig = useAppConfig();
  const defaultD = defaultAppConfig.dealership;
  const d = appConfig.dealership;

  const safeD = {
    dealership_name: fallbackValue(d.dealership_name, defaultD.dealership_name),
  };

  const columns = [
    {
      title: "Company",
      links: [
        { label: "Get Pre-Approved", href: "/financing" },
        // { label: "Sell my Car", href: "/trade-in-my-car" },
        { label: "About Us", href: "/about-us" },
        { label: "Contact Us", href: "/contact-us" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Resources", href: "/resources" },
        { label: "How It Works", href: "/how-it-works" },
        { label: "Rebuild Your Credit", href: "/rebuild-your-credit" },
        { label: "Preventing Auto Loan fraud", href: "/understanding-auto-financing" },
        { label: "FAQ", href: "/faq" },
        { label: "What do you need to finance a vehicle?", href: "/what-do-i-need" },
        { label: "Payment Calculator", href: "/payment-calculator" },
      ],
    },
  ];

  const pathname = usePathname();

  return (
    <footer className="dw-font w-full bg-[#002D42]">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-14 sm:px-8 lg:px-[55px] lg:pb-12 lg:pt-16">
        {/* Top Row: Brand on left, 2 clean link columns on right */}
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-start">
          <div className="max-w-[340px]">
            <Link href="/" aria-label="Carma Credit home" className="inline-block">
              <Image
                src="/carma-logo-footer.png"
                alt="Carma"
                width={120}
                height={32}
                className="!h-7 !w-auto !max-w-[118px] object-contain object-left brightness-0 invert sm:!h-8 sm:!max-w-[128px]"
                sizes="128px"
                unoptimized
                style={{ height: 28, width: "auto", maxWidth: 128 }}
              />
            </Link>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70">
              The convenient way to get pre-approved or sell your car, wherever you are.
            </p>
          </div>

          <div className="flex flex-col gap-y-10 sm:flex-row sm:gap-x-14 lg:gap-x-16">
            <nav aria-label="Company and Contact">
              <ul className="flex flex-col gap-3.5">
                {columns[0].links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={LINK}
                      onClick={(e) => {
                        if (
                          pathname === "/inventory" &&
                          link.href.startsWith("/inventory")
                        ) {
                          e.preventDefault();
                          window.location.href = link.href;
                        }
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                </li>
              </ul>
            </nav>

            <nav aria-label="Resources">
              <ul className="flex flex-col gap-3.5">
                {columns[1].links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={LINK}
                      onClick={(e) => {
                        if (
                          pathname === "/inventory" &&
                          link.href.startsWith("/inventory")
                        ) {
                          e.preventDefault();
                          window.location.href = link.href;
                        }
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom Left-Aligned Block: Copyright + Legal Links */}
        <div className="mt-16 flex flex-col items-start gap-4 lg:mt-20">
          <p className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-white/60">
            © {new Date().getFullYear()} {safeD.dealership_name}. Powered by
            <a
              href="https://www.zopdealer.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex opacity-80 transition-opacity hover:opacity-100"
            >
              <Image
                src={zlogo}
                alt="Zop Dealer"
                width={20}
                height={20}
              />
            </a>
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <Link href="/privacy-policy" className="text-[13px] font-semibold text-white transition-colors hover:text-[#FF6B35]">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="text-[13px] font-semibold text-white transition-colors hover:text-[#FF6B35]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
