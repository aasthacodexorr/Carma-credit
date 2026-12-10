import React from "react";

const TrustPerksBar = () => {
  const perks = [
    {
      icon: "/images/car.png",
      title: "2,500+ Vehicles",
      description:
        "Browse thousands of quality vehicles from trusted dealers across the country.",
    },
    {
      icon: "/images/people.png",
      title: "Trusted Lending Partners",
      description:
        "We work with a wide network of lenders to find financing options that fit your budget.",
    },
    {
      icon: "/images/deal.png",
      title: "Across Canada",
      description:
        "Wherever you live in Canada, we help you get approved and into your next ride.",
    },
    {
      icon: "/images/verified.png",
      title: "Real People Who Care",
      description:
        "Our credit specialists guide you every step of the way with zero judgment.",
    },
  ];

  return (
    <section className="w-full bg-white py-12 text-[#002D42] sm:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 xl:px-10">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#002D42] sm:text-4xl">
          Why buy from Carma?
        </h2>

        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {perks.map((perk, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-6 text-center sm:p-7 lg:items-start lg:text-left"
              >
                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center">
                  <div
                    className="h-16 w-16 bg-[#FF6B35]"
                    style={{
                      maskImage: `url(${perk.icon})`,
                      WebkitMaskImage: `url(${perk.icon})`,
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      maskPosition: "center",
                      WebkitMaskPosition: "center",
                      maskSize: "70%",
                      WebkitMaskSize: "70%",
                    }}
                  />
                </div>

                {/* Title */}
                <h3 className="mt-4 text-lg font-bold leading-snug text-[#002D42]">
                  {perk.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                  {perk.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustPerksBar;
