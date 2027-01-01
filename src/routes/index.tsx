import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef } from "react";
import {
  Phone,
  Leaf,
  Recycle,
  Globe2,
  Play,
  Pause,
  Volume2,
  VolumeX,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SavingsCtaSection } from "@/components/SavingsCtaSection";
import { BrandsSection } from "@/components/BrandsSection";

import heroLeft from "@/assets/hero-left.jpg";
import heroRight from "@/assets/solar-rooftop-3.jpeg";
import whySolar from "@/assets/why-solar.jpg";
import videoHouse from "@/assets/video-house.jpg";
import photovoltaic from "@/assets/photovoltaic.jpg";
import thermal from "@/assets/thermal.jpg";
import services from "@/assets/services.jpg";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vishwas Green Energy Pvt. Ltd. — Vishwas Solar" },
      {
        name: "description",
        content:
          "Vishwas Green Energy Pvt. Ltd. (Vishwas Solar) — Clean Energy, Green Future, Better Tomorrow. Trusted solar panel installations for residential and commercial needs.",
      },
      { property: "og:title", content: "Vishwas Green Energy Pvt. Ltd. — Vishwas Solar" },
      {
        property: "og:description",
        content:
          "Powering a sustainable future through trust, innovation and renewable energy. Clean Energy - Green Future - Better Tomorrow.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});


const featureCards = [
  {
    icon: Recycle,
    title: "Clean & Renewable",
    text: "Solar power is endlessly renewable — the sun delivers more energy in an hour than the world uses in a year.",
  },
  {
    icon: Leaf,
    title: "Environment Friendly",
    text: "No emissions, no noise, no fuel. Every installed panel replaces power that would otherwise burn coal or gas.",
  },
  {
    icon: Globe2,
    title: "Sustainable Future",
    text: "Panels last decades with minimal upkeep, giving your home or business a stable and reliable energy future.",
  },
];

const serviceTabs = [
  {
    label: "Solar Panel",
    image: services,
    imageAlt: "Two solar engineers with a tablet in front of a panel field",
    title: "Harnessing Clean Energy:\nA Solar Revolution",
    description:
      "From the first rooftop survey to grid connection, our certified crews handle every step. You get high-efficiency Tier-1 Mono-PERC and TOPCon panels sized to your real consumption with a clear payback plan.",
    bullets: [
      "Free Consultation Services",
      "Friendly Installation Partners",
      "Cost Cutting Financing Options",
    ],
  },
  {
    label: "Commercial",
    image: photovoltaic,
    imageAlt: "Commercial photovoltaic solar array on an industrial facility",
    title: "Powering Factories,\nOffices & Campuses",
    description:
      "Cut daytime operational electricity costs for warehouses, mills, hospitals, and commercial buildings. We engineer high-yield C&I solar plants with rapid ROI and minimal structural disruption.",
    bullets: [
      "40% Accelerated Tax Depreciation Benefits",
      "Custom Tin-Shed, RCC & Carport Structures",
      "Smart String Inverters & Peak-Load Savings",
    ],
  },
  {
    label: "Residential",
    image: heroRight,
    imageAlt: "Residential rooftop solar panel installation on a modern home",
    title: "Smart Rooftop Solar\nFor Your Home",
    description:
      "Turn your terrace into a reliable clean-energy source and slash monthly electricity bills by up to 90%. Our team handles end-to-end DISCOM net-metering and PM Surya Ghar subsidy paperwork.",
    bullets: [
      "Up to ₹78,000 PM Surya Ghar Subsidy Support",
      "Leak-Proof Elevated & Flush Mounting",
      "25-Year Linear Performance Warranty",
    ],
  },
  {
    label: "Maintenance",
    image: thermal,
    imageAlt: "Solar system thermal inspection and preventive maintenance",
    title: "Proactive Care &\n24/7 Plant Monitoring",
    description:
      "Keep your solar plant running at peak efficiency year-round with scheduled preventive audits, deep panel cleaning, and real-time inverter fault diagnostics.",
    bullets: [
      "Thermal Hotspot & IV Curve Diagnostics",
      "Scheduled Pressurized Panel Washing",
      "Rapid On-Site Engineer Dispatch & Telemetry",
    ],
  },
];

const team = [
  { img: team1, name: "Jacob Jones", role: "Lead Installer" },
  { img: team2, name: "Marcus Vale", role: "Site Surveyor" },
  { img: team3, name: "Owen Reyes", role: "Systems Engineer" },
];

const projects = [
  { img: project1, tag: "Wind & Solar", title: "Harnessing Clean Energy: A Solar Revolution" },
  { img: project2, tag: "Inspection", title: "Turbine Field Efficiency Audit" },
  { img: project3, tag: "Utility Scale", title: "Hillside Renewable Power Park" },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-brand-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-brand-deep">
      {children}
    </span>
  );
}

function Index() {
  const [activeServiceTab, setActiveServiceTab] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const showcaseVideoRef = useRef<HTMLVideoElement | null>(null);

  const toggleVideoPlay = () => {
    const vid = showcaseVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsVideoPaused(false);
    } else {
      vid.pause();
      setIsVideoPaused(true);
    }
  };

  const toggleVideoMute = () => {
    const vid = showcaseVideoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsVideoMuted(vid.muted);
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden bg-background">
        {/* Full-bleed background split into left (sky) and right (video) */}
        <div className="absolute inset-0 z-0 flex flex-col lg:flex-row">
          {/* Left sky background image */}
          <div className="relative h-full w-full lg:w-1/2">
            <img
              src={heroLeft}
              alt=""
              className="h-full w-full object-cover object-left-top lg:object-center"
            />
          </div>
          {/* Right house background image (Desktop view) */}
          <div className="hidden lg:block relative h-full w-1/2">
            <img
              src={heroRight}
              alt="Rooftop solar panel installation overlooking a sunlit city skyline"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        {/* Nav */}
        <Navbar variant="surface" activePath="/" ctaText="Contact Us" ctaTo="/contact" />

        <div className="relative z-1 mx-auto max-w-6xl px-6">

          <div className="grid gap-8 pb-12 pt-8 lg:grid-cols-2 lg:pb-32 lg:pt-14">
            {/* Left Content */}
            <div className="max-w-xl">
              <h1 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tight text-navy sm:text-7xl lg:text-8xl">
                Solar
                <br />
                Power
              </h1>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-brand">
                Clean Energy - Green Future - Better Tomorrow
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground font-medium">
                Powering a sustainable future through trust, innovation and renewable energy. We
                design, install and maintain solar systems that unlock the power of the sun for your
                home and business.
              </p>
              <a
                href="tel:+919601063448"
                className="group mt-8 inline-flex items-center gap-4 rounded-full btn-shade-brand p-2 pr-6 sm:w-fit cursor-pointer shadow-lg shadow-brand/25 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-brand/40 active:scale-95"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-xs transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                  <Phone className="h-5 w-5 text-brand-foreground" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[11px] uppercase tracking-wider text-brand-foreground/90 font-medium">
                    Have Questions? Call Us
                  </span>
                  <span className="block text-base font-bold text-brand-foreground tracking-wide">
                    +91 96010 63448
                  </span>
                </span>
              </a>
            </div>

            {/* Mobile Second Image (rendered directly after content on mobile screens) */}
            <div className="block lg:hidden pt-2">
              <div className="overflow-hidden rounded-2xl shadow-lg border border-white/60">
                <img
                  src={heroRight}
                  alt="Rooftop solar panel installation overlooking a sunlit city skyline"
                  className="w-full h-auto max-h-[360px] sm:max-h-[450px] object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Floating Gold Badge */}
          <div className="pointer-events-none absolute bottom-20 left-1/2 hidden h-28 w-28 -translate-x-1/2 items-center justify-center rounded-full bg-gold text-center shadow-xl lg:flex z-20 transition-transform hover:scale-105">
            <span className="font-display text-[10px] font-extrabold uppercase leading-tight tracking-wider text-navy">
              Go Better
              <br />
              Go Solar
            </span>
          </div>
        </div>
      </section>

      {/* Brands Infinite Marquee Loop */}
      <BrandsSection />

      {/* Why Solar */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg bg-surface p-7 shadow-sm">
            <h2 className="font-display text-3xl font-extrabold tracking-tight">
              Why <span className="text-brand">Solar</span>{" "}
              Energy?
            </h2>
            <img
              src={whySolar}
              alt="Rows of solar panels in a green field"
              width={1024}
              height={640}
              loading="lazy"
              className="mt-6 h-48 w-full object-cover rounded-md"
            />
          </div>
          <div className="rounded-lg bg-secondary p-7">
            <p className="text-sm leading-relaxed text-muted-foreground">
              At Vishwas Green Energy Pvt. Ltd. (Vishwas Solar), we help homes and businesses
              harness the limitless power of the sun with reliable, high-efficiency solar
              solutions. From your first site survey and subsidy guidance to certified installation,
              net-metering, and long-term after-sales support, we deliver clean energy built on
              trust.
            </p>
            <Link
              to="/contact"
              className="group mt-7 inline-flex items-center gap-2 rounded-full btn-shade-navy px-6 py-3 text-[11px] font-bold uppercase tracking-wider text-brand-foreground transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-md hover:shadow-lg hover:shadow-navy/30"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-white/90 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {featureCards.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-lg bg-surface p-7 shadow-sm">
              <Icon className="h-8 w-8 text-brand" strokeWidth={1.6} />
              <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>

        <div className="relative mt-6 overflow-hidden rounded-lg bg-black">
          {isVideoPlaying ? (
            <>
              <video
                ref={showcaseVideoRef}
                src="/vishwas-solar.mp4"
                poster={videoHouse}
                autoPlay
                playsInline
                onClick={toggleVideoPlay}
                onEnded={() => setIsVideoPaused(true)}
                className="h-[420px] sm:h-[540px] lg:h-[600px] w-full object-cover cursor-pointer"
              />
              {/* Compact floating controls */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-md px-3 py-1.5 text-white border border-white/15 shadow-lg">
                <button
                  type="button"
                  onClick={toggleVideoPlay}
                  aria-label={isVideoPaused ? "Play video" : "Pause video"}
                  className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/20 transition-colors cursor-pointer"
                >
                  {isVideoPaused ? (
                    <Play className="h-3.5 w-3.5 fill-current" />
                  ) : (
                    <Pause className="h-3.5 w-3.5 fill-current" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={toggleVideoMute}
                  aria-label={isVideoMuted ? "Unmute video" : "Mute video"}
                  className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/20 transition-colors cursor-pointer"
                >
                  {isVideoMuted ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </>
          ) : (
            <>
              <img
                src={videoHouse}
                alt="Vishwas Solar project showcase"
                width={1280}
                height={720}
                loading="lazy"
                className="h-[420px] sm:h-[540px] lg:h-[600px] w-full object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setIsVideoPlaying(true);
                  setIsVideoPaused(false);
                }}
                className="group absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface/95 backdrop-blur-md shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-white active:scale-95 cursor-pointer ring-4 ring-white/30"
                aria-label="Play Vishwas Solar video"
              >
                <Play className="h-6 w-6 fill-brand-deep text-brand-deep transition-transform duration-300 group-hover:scale-110" />
              </button>
            </>
          )}
        </div>
      </section>

      {/* How Solar Works */}
      <section className="mx-auto max-w-6xl px-6 pb-20 text-center">
        <SectionLabel>Solar System</SectionLabel>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight">
          How <span className="text-brand">Solar</span>{" "}
          Works
        </h2>
        <div className="mt-10 grid gap-6 text-left md:grid-cols-2">
          <article className="relative overflow-hidden rounded-lg bg-gradient-to-r from-navy-dark via-navy to-green-dark p-6 text-white shadow-xl border border-white/10">
            <span className="inline-flex rounded-full bg-white/15 border border-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
              Industrial Solution
            </span>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              Photovoltaic Technology
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              Solar panels use photovoltaic cells to convert sunlight directly into electricity that
              powers your building and feeds surplus back to the grid.
            </p>
            <img
              src={photovoltaic}
              alt="Technician inspecting a photovoltaic panel array"
              width={768}
              height={768}
              loading="lazy"
              className="mt-6 h-56 w-full object-cover rounded-md"
            />
          </article>
          <article className="overflow-hidden rounded-lg bg-surface p-6 shadow-sm">
            <span className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-brand-deep">
              Renewable Energy
            </span>
            <h3 className="mt-4 font-display text-xl font-bold">Solar Thermal Systems</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Thermal collectors capture the sun's heat to warm water and interiors, cutting heating
              costs across the whole year with almost no maintenance.
            </p>
            <img
              src={thermal}
              alt="Solar thermal collectors on a rooftop"
              width={768}
              height={768}
              loading="lazy"
              className="mt-6 h-56 w-full object-cover rounded-md"
            />
          </article>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <SectionLabel>What We Do</SectionLabel>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight">
            Our <span className="text-brand">Solar</span>{" "}
            Services
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {serviceTabs.map((tab, i) => {
              const isActive = activeServiceTab === i;
              return (
                <button
                  key={tab.label}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveServiceTab(i)}
                  className={
                    isActive
                      ? "rounded-full bg-brand px-5 py-2 text-xs font-semibold text-brand-foreground shadow-sm transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                      : "rounded-full bg-secondary px-5 py-2 text-xs font-semibold text-secondary-foreground transition-all duration-200 hover:bg-brand-soft hover:text-brand hover:scale-105 active:scale-95 cursor-pointer"
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {(() => {
            const currentService = serviceTabs[activeServiceTab] ?? serviceTabs[0];
            if (!currentService) return null;
            return (
              <div className="mt-12 grid items-center gap-10 text-left lg:grid-cols-2">
                <img
                  src={currentService.image}
                  alt={currentService.imageAlt}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="h-80 w-full object-cover rounded-md"
                />
                <div>
                  <h3 className="font-display text-2xl font-extrabold leading-snug tracking-tight whitespace-pre-line">
                    {currentService.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {currentService.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {currentService.bullets.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm font-medium">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-brand" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <SectionLabel>Our Team</SectionLabel>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight">
          Experienced{" "}
          <span className="text-brand">Members</span>
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {team.map(({ img, name, role }) => (
            <figure key={name} className="relative overflow-hidden rounded-lg bg-surface shadow-sm">
              <img
                src={img}
                alt={`${name}, ${role} at Vishwas Solar`}
                width={640}
                height={768}
                loading="lazy"
                className="h-72 w-full object-cover rounded-t-lg"
              />
              <figcaption className="absolute inset-x-4 bottom-4 rounded-md bg-surface/95 px-4 py-3 text-left">
                <span className="block font-display text-sm font-bold">{name}</span>
                <span className="block text-xs text-muted-foreground">{role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <SectionLabel>Latest Work</SectionLabel>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight">
            Our Awesome{" "}
            <span className="text-brand">Projects</span>
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {projects.map(({ img, tag, title }) => (
              <article key={title} className="group relative overflow-hidden rounded-lg">
                <img
                  src={img}
                  alt={title}
                  width={768}
                  height={896}
                  loading="lazy"
                  className="h-96 w-full object-cover rounded-lg transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-lg bg-gradient-to-r from-navy-dark/95 via-navy/95 to-green-dark/95 backdrop-blur-md border border-white/15 p-4 text-left shadow-xl">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">
                    {tag}
                  </span>
                  <h3 className="mt-1 flex items-start gap-2 font-display text-sm font-bold leading-snug text-white">
                    {title}
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-white/90" />
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / CTA */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="font-display text-3xl font-extrabold tracking-tight">
          Clean Energy. <span className="text-brand">Green Future.</span> Better Tomorrow.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Families, businesses and communities rely on Vishwas Green Energy Pvt. Ltd. (Vishwas
          Solar) for trusted products, transparent dealings and dependable solar services.
        </p>
        <Link
          to="/contact"
          className="group mt-8 inline-flex items-center gap-2 rounded-full btn-shade-brand px-7 py-3.5 text-[11px] font-bold uppercase tracking-wider text-brand-foreground transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-lg hover:shadow-xl hover:shadow-brand/30"
        >
          <span>Get a Free Consultation</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-white/90 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </section>

      {/* Savings CTA */}
      <SavingsCtaSection />

      {/* Footer */}
      <Footer />

    </div>
  );
}
