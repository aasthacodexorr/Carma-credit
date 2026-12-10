import Image from "next/image";

const TrustPerksBar = () => {
  const cards = [
    {
      number: "1",
      title: "2,500+ Vehicles",
      image: "/images/how-we-do-vehicles.jpg",
      description:
        "Browse thousands of quality vehicles from trusted dealers across the country.",
    },
    {
      number: "2",
      title: "Trusted Lending Partners",
      image: "/images/how-we-do-lenders.jpg",
      description:
        "We work with a wide network of lenders to find financing options that fit your budget.",
    },
    {
      number: "3",
      title: "Across Canada",
      image: "/images/how-we-do-canada.jpg",
      description:
        "Wherever you live in Canada, we help you get approved and into your next ride.",
    },
    {
      number: "4",
      title: "Real People Who Care",
      image: "/images/how-we-do-people.jpg",
      description:
        "Our credit specialists guide you every step of the way with zero judgment.",
    },
  ];

  return (
    <section className="w-full bg-white pt-5 text-[#002D42] sm:pt-7 sm:pb-8">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 xl:px-10">
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.number}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-200 hover:border-slate-300 hover:shadow-md"
            >
              {/* Top White Header */}
              <div className="flex min-h-[60px] items-center justify-between bg-white px-5 py-4">
                <h3 className="text-base font-bold leading-snug text-[#002D42]">
                  {card.number}. {card.title}
                </h3>
              </div>

              {/* Bottom Photo with Dark Overlay & White Text */}
              <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-slate-100">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-left">
                  <p className="text-sm font-medium leading-snug text-white drop-shadow-sm">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustPerksBar;
