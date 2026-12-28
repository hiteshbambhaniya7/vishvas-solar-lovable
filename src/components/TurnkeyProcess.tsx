import { useState } from "react";

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

const defaultSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Fair decision",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    step: "02",
    title: "Profitable proposition",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    step: "03",
    title: "100% result",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    step: "04",
    title: "Friendly atmosphere",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    step: "05",
    title: "Great experience",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
  },
];

export const solarSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Site Survey",
    description:
      "Comprehensive rooftop evaluation, shadow analysis, and structural load assessment.",
  },
  {
    step: "02",
    title: "Quotation",
    description:
      "Transparent system sizing, subsidy breakdown, and customized financial proposal.",
  },
  {
    step: "03",
    title: "Engineer Visit",
    description:
      "Detailed on-site technical inspection and layout planning by our certified solar engineer.",
  },
  {
    step: "04",
    title: "Structure Finalization",
    description:
      "Precision mounting structure alignment engineered for durability and wind-load safety.",
  },
  {
    step: "05",
    title: "Actual Fitting of Solar Panel",
    description:
      "Certified installation of Tier-1 solar panels with weatherproof hardware and neat finish.",
  },
  {
    step: "06",
    title: "Electrical Supervision",
    description:
      "Supervisor-led electrical wiring, inverter integration, earthing, and final safety testing.",
  },
];

interface TurnkeyProcessProps {
  label?: string;
  title?: string;
  subtitle?: string;
  steps?: ProcessStep[];
  numberFontClass?: string;
  className?: string;
}

/**
 * Render text numbers with top half visible and bottom half hidden (clipped via overflow-hidden).
 * Wide white background design.
 */
function TextNumberHalf({
  step,
  isActive,
  numberFontClass = "font-number-outfit",
}: {
  step: string;
  isActive: boolean;
  numberFontClass?: string;
}) {
  const activeColorClass = "text-brand";
  const inactiveColorClass = "text-neutral-300 dark:text-neutral-700";
  const colorClass = isActive ? activeColorClass : inactiveColorClass;

  return (
    <div className="relative h-10 sm:h-12 lg:h-14 overflow-hidden select-none flex items-start">
      <span
        className={`${numberFontClass} font-black text-6xl sm:text-7xl lg:text-8xl tracking-tighter transition-colors duration-300 ${colorClass}`}
        style={{
          lineHeight: 0.85,
        }}
      >
        {step}
      </span>
    </div>
  );
}

export function TurnkeyProcess({
  label = "Minimal",
  title = "Why",
  subtitle = "choose us",
  steps = defaultSteps,
  numberFontClass = "font-number-outfit",
  className = "",
}: TurnkeyProcessProps) {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(1); // Step 02 active by default

  return (
    <section className={`w-full bg-white dark:bg-neutral-900 py-12 sm:py-16 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header section top-left */}
        <div className="max-w-md text-left">
          <span className="text-xs sm:text-sm font-medium tracking-wide text-neutral-400 dark:text-neutral-500">
            {label}
          </span>
          <div className="mt-2 mb-6 h-[2px] w-7 bg-neutral-300 dark:bg-neutral-700" />
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-[1.1]">
            {title}
            <br />
            {subtitle}
          </h2>
        </div>

        {/* Steps grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {steps.map((step, idx) => {
            const isActive = activeStepIndex === idx;
            return (
              <div
                key={step.step}
                onMouseEnter={() => setActiveStepIndex(idx)}
                className="group cursor-pointer flex flex-col justify-start text-left transition-all duration-200"
              >
                {/* Top half visible number with custom font & theme color */}
                <TextNumberHalf
                  step={step.step}
                  isActive={isActive}
                  numberFontClass={numberFontClass}
                />

                {/* Title */}
                <h3
                  className={`mt-4 text-xs sm:text-sm font-bold leading-snug transition-colors duration-200 ${
                    isActive
                      ? "text-neutral-900 dark:text-white"
                      : "text-neutral-800 dark:text-neutral-200 group-hover:text-neutral-900"
                  }`}
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-[11px] sm:text-xs leading-relaxed text-neutral-400 dark:text-neutral-500">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
