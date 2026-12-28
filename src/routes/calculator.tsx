import { createFileRoute } from "@tanstack/react-router";
import { useState, useId } from "react";
import {
  Zap,
  TrendingDown,
  Phone,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionLabel } from "@/components/SectionLabel";

export const Route = createFileRoute("/calculator")({
  head: () => ({
    meta: [
      { title: "Solar Savings & Subsidy Calculator — Vishwas Solar" },
      {
        name: "description",
        content:
          "Estimate your approximate rooftop solar system size, monthly electricity bill savings, PM Surya Ghar government subsidies, and payback period.",
      },
      { property: "og:title", content: "Solar Savings & Subsidy Calculator — Vishwas Solar" },
      {
        property: "og:description",
        content:
          "Approximate solar estimation tool. Check system size, cost, subsidy, and payback period.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CalculatorPage,
});

const SYSTEM_TIERS_620W = [2.18, 3.24, 3.72, 4.25, 4.96, 5.45];

function snapToSystemTier(rawKw: number): number {
  if (rawKw <= 5.8) {
    return SYSTEM_TIERS_620W.reduce((prev, curr) =>
      Math.abs(curr - rawKw) < Math.abs(prev - rawKw) ? curr : prev
    );
  }
  return Math.max(1, Math.round(rawKw * 10) / 10);
}

function CalculatorPage() {
  // State
  const [consumerType, setConsumerType] = useState<"residential" | "commercial">("residential");
  const [monthlyBill, setMonthlyBill] = useState<number>(3500);

  const billInputId = useId();

  // Mathematical Parameters
  const isResidential = consumerType === "residential";
  const tariff = isResidential ? 8.0 : 9.5; // ₹ per unit (kWh)
  const costPerKw = isResidential ? 55000 : 48000; // Benchmark cost per kW

  // Consumption
  const monthlyConsumptionUnits = Math.round(monthlyBill / tariff);

  // System Sizing (620W module tiers up to 5.45 kW; ~130 units/kW/month so 3.24 kW ≈ 420 units)
  const consumptionBasedSize = monthlyConsumptionUnits / 130;
  const recommendedSize = snapToSystemTier(consumptionBasedSize);

  // Generation
  const monthlyGeneration = Math.round(recommendedSize * 129.63);

  // Financials
  const monthlySavings = Math.round(Math.min(monthlyConsumptionUnits, monthlyGeneration) * tariff);
  const annualSavings = monthlySavings * 12;

  const grossSystemCost = Math.round(recommendedSize * costPerKw);

  // Subsidy Calculation (PM Surya Ghar for residential)
  let subsidy = 0;
  if (isResidential) {
    if (recommendedSize <= 2) {
      subsidy = Math.round(recommendedSize * 30000);
    } else {
      // 2kW * 30,000 + 18,000, capped at 78,000
      subsidy = 78000;
    }
  }

  const netCost = Math.max(0, grossSystemCost - subsidy);
  const paybackYears = annualSavings > 0 ? (netCost / annualSavings).toFixed(1) : "0.0";

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-background pb-20 pt-2 text-foreground">
        <div className="mx-auto max-w-6xl px-6">
          <Navbar variant="surface" activePath="/calculator" />

          <div className="mt-12 max-w-3xl">
            <h1 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Solar Savings<br />
              Calculator
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Estimate your approximate solar power plant capacity, monthly electricity bill
              savings, PM Surya Ghar subsidy eligibility, and payback period.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Interactive Section */}
      <section className="mx-auto max-w-6xl px-6 py-16 -mt-10">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Controls Column (Left) */}
          <div className="rounded-lg border border-border bg-surface p-6 shadow-md sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between pb-6 border-b border-border">
              <div>
                <h2 className="font-display text-xl font-bold">1. Select Property Type</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Different tariffs and government subsidy structures apply.
                </p>
              </div>
            </div>

            {/* Category Toggle */}
            <div className="mt-6 grid grid-cols-2 gap-3 rounded-full bg-secondary p-1.5">
              <button
                type="button"
                onClick={() => setConsumerType("residential")}
                className={`flex items-center justify-center gap-2 rounded-full py-3 text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isResidential
                    ? "bg-brand text-brand-foreground shadow-sm scale-[1.01]"
                    : "text-muted-foreground hover:text-foreground hover:bg-slate-200/60 active:scale-95"
                }`}
              >
                <span>Residential</span>
                <span className="rounded-full bg-brand-deep/30 px-2 py-0.5 text-[10px] text-white">
                  Subsidy
                </span>
              </button>
              <button
                type="button"
                onClick={() => setConsumerType("commercial")}
                className={`flex items-center justify-center gap-2 rounded-full py-3 text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  !isResidential
                    ? "bg-brand text-brand-foreground shadow-sm scale-[1.01]"
                    : "text-muted-foreground hover:text-foreground hover:bg-slate-200/60 active:scale-95"
                }`}
              >
                <span>Commercial / Industrial</span>
              </button>
            </div>

            {/* Monthly Bill Slider */}
            <div className="mt-8">
              <div className="flex items-center justify-between">
                <label
                  htmlFor={billInputId}
                  className="font-display text-sm font-bold text-foreground"
                >
                  Monthly Electricity Bill (₹)
                </label>
                <div className="flex items-center rounded-lg border border-border bg-background px-3 py-1 text-sm font-bold text-brand">
                  <span>₹</span>
                  <input
                    id={billInputId}
                    type="number"
                    min={1000}
                    max={150000}
                    step={500}
                    value={monthlyBill}
                    onChange={(e) => setMonthlyBill(Number(e.target.value) || 0)}
                    className="w-24 bg-transparent text-right font-display text-sm font-bold outline-none"
                  />
                </div>
              </div>

              <input
                type="range"
                min={1500}
                max={100000}
                step={500}
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-secondary accent-brand"
                aria-label="Monthly electricity bill in rupees"
              />

              <div className="mt-2 flex justify-between text-[11px] font-semibold text-muted-foreground">
                <span>₹1,500</span>
                <span>₹50,000</span>
                <span>₹1,00,000+</span>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Approx. monthly consumption: <strong>~{monthlyConsumptionUnits} units/month</strong>
              </p>
            </div>

            {/* Quick Benefits Note */}
            <div className="mt-8 rounded-lg bg-secondary/80 p-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 font-bold text-foreground mb-1">
                <ShieldCheck className="h-4 w-4 text-brand" />
                <span>Approximate Estimate Notice</span>
              </div>
              All values shown are approximate estimates based on 620W solar module tiers. Call our
              team for an exact site-specific quotation.
            </div>
          </div>

          {/* Results Summary Column (Right) */}
          <div className="space-y-6 lg:col-span-6">
            {/* Primary Recommendation Card */}
            <div className="relative overflow-hidden rounded-lg border border-white/10 bg-gradient-to-r from-navy-dark via-navy to-green-dark p-6 text-white shadow-xl sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-white/80">
                  Approx. Recommended Capacity
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white border border-white/20 backdrop-blur-sm">
                  620W Panel Tier
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-5xl font-black text-white sm:text-6xl">
                  ~{recommendedSize}
                </span>
                <span className="font-display text-2xl font-extrabold text-brand-soft">kW System</span>
              </div>

              <div className="mt-6 border-t border-white/15 pt-5 text-left">
                <div className="text-[11px] uppercase tracking-wider text-white/75">
                  Approx. Monthly Generation
                </div>
                <div className="mt-1 font-display text-xl font-bold text-white">
                  ~{monthlyGeneration} <span className="text-xs font-normal text-white/80">units</span>
                </div>
              </div>
            </div>

            {/* Financial Overview Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-surface p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Approx. Monthly Savings
                  </span>
                  <TrendingDown className="h-4 w-4 text-brand" />
                </div>
                <div className="mt-3 font-display text-2xl font-black text-foreground">
                  ~₹{monthlySavings.toLocaleString("en-IN")}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Approx. Annual: <strong>₹{annualSavings.toLocaleString("en-IN")} / year</strong>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-surface p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Approx. Payback Period
                  </span>
                  <Zap className="h-4 w-4 text-brand" />
                </div>
                <div className="mt-3 font-display text-2xl font-black text-foreground">
                  ~{paybackYears} <span className="text-sm font-normal text-muted-foreground">Years</span>
                </div>
                <div className="mt-1 text-xs text-brand font-semibold">
                  Clean energy for decades
                </div>
              </div>
            </div>

            {/* Investment & Subsidy Breakdown Table */}
            <div className="rounded-lg border border-border bg-surface p-6 shadow-sm">
              <h3 className="font-display text-base font-bold pb-3 border-b border-border">
                Approx. Financial Breakdown
              </h3>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Approx. Gross System Cost:</span>
                  <span className="font-semibold text-foreground">
                    ~₹{grossSystemCost.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex items-center justify-between text-brand font-medium">
                  <span className="flex items-center gap-1.5">
                    <span>Approx. Govt. Subsidy (PM Surya Ghar):</span>
                    <HelpCircle className="h-3.5 w-3.5" />
                  </span>
                  <span>- ₹{subsidy.toLocaleString("en-IN")}</span>
                </div>

                <div className="border-t border-border pt-3 flex items-center justify-between text-base font-bold">
                  <span>Approx. Net Investment:</span>
                  <span className="font-display text-xl font-black text-brand">
                    ~₹{netCost.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Call CTA */}
            <a
              href="tel:+919601063448"
              className="group flex w-full items-center justify-center gap-2 rounded-full btn-shade-brand py-4 text-xs font-bold uppercase tracking-wider text-brand-foreground shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-brand/30 active:scale-95 cursor-pointer"
            >
              <Phone className="h-4 w-4" />
              <span>Call now for exact price</span>
            </a>
            <p className="text-center text-[11px] text-muted-foreground">
              Speak directly with our solar team on +91 96010 63448 for an exact quotation.
            </p>
          </div>
        </div>
      </section>

      {/* Subsidy Policy Explanation */}
      <section className="bg-surface py-16 border-t border-border">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <SectionLabel>Government Subsidies</SectionLabel>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight">
              Understanding <span className="text-brand">PM Surya Ghar</span> Benefits
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
              The Government of India provides direct DBT subsidies to residential homeowners
              installing grid-connected solar power systems.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-background p-6">
              <div className="font-display text-2xl font-black text-brand">₹30,000</div>
              <h4 className="mt-2 font-display text-sm font-bold">1 kW Residential System</h4>
              <p className="mt-1 text-xs text-muted-foreground">
                Ideal for small 1-2 BHK apartments or homes with monthly bills below ₹2,000.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-background p-6">
              <div className="font-display text-2xl font-black text-brand">₹60,000</div>
              <h4 className="mt-2 font-display text-sm font-bold">2 kW Residential System</h4>
              <p className="mt-1 text-xs text-muted-foreground">
                Great for 2-3 BHK homes with multiple fans, lighting, and moderate refrigerator usage.
              </p>
            </div>
            <div className="rounded-lg border border-brand bg-brand-soft/40 p-6">
              <div className="font-display text-2xl font-black text-brand-deep">₹78,000</div>
              <h4 className="mt-2 font-display text-sm font-bold text-brand-deep">3 kW+ System (Maximum)</h4>
              <p className="mt-1 text-xs text-brand-deep/80">
                Highest subsidy tier for residences with ACs and high daytime consumption.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
