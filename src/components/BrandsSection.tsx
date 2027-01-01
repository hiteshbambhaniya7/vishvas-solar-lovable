import React from "react";

interface Brand {
  id: string;
  name: string;
  subtitle?: string;
  logoSrc: string;
  logoAlt: string;
}

const brands: Brand[] = [
  {
    id: "waaree",
    name: "WAAREE",
    subtitle: "One With The Sun",
    logoSrc: "/brands/waaree.webp",
    logoAlt: "Waaree Solar — One with the Sun",
  },
  {
    id: "adani-solar",
    name: "ADANI SOLAR",
    subtitle: "Tier-1 PV Modules",
    logoSrc: "/brands/adani-solar.png",
    logoAlt: "Adani Solar",
  },
  {
    id: "polycab-wire",
    name: "POLYCAB",
    subtitle: "Solar Cables & Gear",
    logoSrc: "/brands/polycab.png",
    logoAlt: "Polycab",
  },
  {
    id: "xwatt-inverter",
    name: "XWATT",
    subtitle: "Solar Inverters",
    logoSrc: "/brands/xwatt.svg",
    logoAlt: "Xwatt Energy Solar Inverters",
  },
];

export function BrandsSection() {
  // Repeat array to achieve seamless infinite marquee loop across wide screens
  const marqueeBrands = [...brands, ...brands, ...brands, ...brands];

  return (
    <section 
      aria-label="Authorized Brand Partners"
      className="relative overflow-hidden border-y border-border/60 bg-white dark:bg-navy-dark py-8 sm:py-10 backdrop-blur-xs transition-colors duration-300"
    >
      {/* Left and Right Fade Gradient Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 sm:w-36 bg-gradient-to-r from-white via-white/80 to-transparent dark:from-navy-dark dark:via-navy-dark/80" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 sm:w-36 bg-gradient-to-l from-white via-white/80 to-transparent dark:from-navy-dark dark:via-navy-dark/80" />

      {/* Marquee Track Container */}
      <div className="group relative flex overflow-hidden select-none">
        <div className="flex shrink-0 min-w-full items-center justify-around gap-12 sm:gap-16 lg:gap-24 animate-marquee py-2">
          {marqueeBrands.map((brand, idx) => (
            <div
              key={`${brand.id}-${idx}`}
              className="flex items-center gap-3 grayscale opacity-80 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:scale-105 cursor-pointer"
              title={brand.name}
            >
              <div className="flex h-12 sm:h-14 items-center justify-center">
                <img
                  src={brand.logoSrc}
                  alt={brand.logoAlt}
                  loading="lazy"
                  className="h-9 sm:h-11 w-auto max-w-[160px] object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
