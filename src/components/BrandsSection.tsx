import React from "react";

interface Brand {
  id: string;
  name: string;
  subtitle?: string;
  logo: React.ReactNode;
}

const brands: Brand[] = [
  {
    id: "waaree",
    name: "WAAREE",
    subtitle: "One With The Sun",
    logo: (
      <svg className="h-10 sm:h-12 w-auto fill-current" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="20" r="10" stroke="#0B2D5C" strokeWidth="3" fill="none" />
        <path d="M18 10 L18 30 M10 20 L26 20 M12 14 L24 26 M12 26 L24 14" stroke="#F2B705" strokeWidth="2" strokeLinecap="round" />
        <text x="36" y="25" fontFamily="sans-serif" fontWeight="900" fontSize="16" letterSpacing="1.5" fill="currentColor">WAAREE</text>
        <text x="36" y="34" fontFamily="sans-serif" fontWeight="600" fontSize="7" letterSpacing="1" fill="#4A5A6E">SOLAR PANELS</text>
      </svg>
    ),
  },
  {
    id: "adani-solar",
    name: "ADANI",
    subtitle: "Tier-1 PV Modules",
    logo: (
      <svg className="h-10 sm:h-12 w-auto fill-current" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 28 C12 16, 24 10, 36 14 C30 20, 24 24, 12 28 Z" fill="#0B2D5C" />
        <path d="M14 12 C24 8, 38 14, 38 28 C28 26, 20 20, 14 12 Z" fill="#2E8B27" />
        <circle cx="24" cy="18" r="3" fill="#F2B705" />
        <text x="46" y="24" fontFamily="sans-serif" fontWeight="800" fontSize="15" letterSpacing="1" fill="currentColor">ADANI</text>
        <text x="46" y="33" fontFamily="sans-serif" fontWeight="600" fontSize="8" letterSpacing="1.5" fill="#2E8B27">SOLAR</text>
      </svg>
    ),
  },
  {
    id: "polycab-wire",
    name: "POLYCAB WIRE",
    subtitle: "Solar Cables & Gear",
    logo: (
      <svg className="h-10 sm:h-12 w-auto fill-current" viewBox="0 0 170 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="20" r="10" fill="#0B2D5C" />
        <path d="M14 20 L22 20 M18 14 L18 26" stroke="#F2B705" strokeWidth="2.5" strokeLinecap="round" />
        <text x="34" y="24" fontFamily="sans-serif" fontWeight="900" fontSize="15" letterSpacing="1" fill="currentColor">POLYCAB</text>
        <text x="34" y="33" fontFamily="sans-serif" fontWeight="600" fontSize="7.5" letterSpacing="1" fill="#4A5A6E">SOLAR WIRE</text>
      </svg>
    ),
  },
  {
    id: "exwatt-inverter",
    name: "EXWATT INVERTER",
    subtitle: "Solar Inverters",
    logo: (
      <svg className="h-10 sm:h-12 w-auto fill-current" viewBox="0 0 180 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="10" width="20" height="20" rx="4" fill="#2E8B27" />
        <path d="M19 13 L14 21 H19 L17 27 L23 19 H18 Z" fill="#F2B705" />
        <text x="34" y="24" fontFamily="sans-serif" fontWeight="900" fontSize="15" letterSpacing="1" fill="currentColor">EXWATT</text>
        <text x="34" y="33" fontFamily="sans-serif" fontWeight="600" fontSize="7.5" letterSpacing="1.2" fill="#0B2D5C">INVERTER</text>
      </svg>
    ),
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
              className="flex items-center gap-3 grayscale opacity-75 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:scale-105 cursor-pointer text-navy dark:text-cream"
              title={brand.name}
            >
              <div className="flex h-12 sm:h-14 items-center justify-center">
                {brand.logo}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
