import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Vishwas Green Energy Pvt. Ltd." },
      {
        name: "description",
        content:
          "Terms and Conditions governing the use of vishwasgreenenergy.com and solar services provided by Vishwas Green Energy Pvt. Ltd. (Vishwas Solar).",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="mx-auto max-w-4xl px-6 pb-20 pt-2">
        <Navbar variant="surface" activePath="/terms" />

        <div className="mt-12">
          <h1 className="font-display text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Vishwas Green Energy Pvt. Ltd. (Vishwas Solar) • vishwasgreenenergy.com
          </p>

          <div className="mt-10 space-y-6 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                1. Acceptance of Terms
              </h2>
              <p className="mt-2">
                By accessing or using vishwasgreenenergy.com, you agree to be bound by these Terms
                and Conditions. If you do not agree with any part of these terms, please refrain from
                using our website.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                2. Solar Estimates &amp; Calculator Disclaimer
              </h2>
              <p className="mt-2">
                All system sizing, monthly unit generation, subsidy figures, and financial savings
                displayed in our Solar Savings Calculator are approximate estimates for
                informational purposes only. Final pricing, capacity, and generation depend on
                on-site inspection, roof structure, shading, and applicable DISCOM/MNRE guidelines.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                3. Quotations, Installation &amp; Warranties
              </h2>
              <p className="mt-2">
                Formal project execution is governed by the written quotation and agreement signed
                between the customer and Vishwas Green Energy Pvt. Ltd. Equipment warranties are
                subject to the respective manufacturer terms (e.g., Waaree, Adani, Polycab, Exwatt).
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                4. Intellectual Property
              </h2>
              <p className="mt-2">
                All content, logos, graphics, and text on this website are the property of Vishwas
                Green Energy Pvt. Ltd. and may not be reproduced without prior written consent.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                5. Contact Information
              </h2>
              <p className="mt-2">
                For any questions regarding these Terms &amp; Conditions, please contact us at{" "}
                <a
                  href="mailto:vishwasgreensolar@gmail.com"
                  className="font-semibold text-brand hover:underline"
                >
                  vishwasgreensolar@gmail.com
                </a>{" "}
                or call{" "}
                <a
                  href="tel:+919601063448"
                  className="font-semibold text-brand hover:underline"
                >
                  +91 96010 63448
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

