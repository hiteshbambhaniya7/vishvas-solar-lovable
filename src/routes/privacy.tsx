import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Vishwas Green Energy Pvt. Ltd." },
      {
        name: "description",
        content:
          "Privacy Policy explaining how Vishwas Green Energy Pvt. Ltd. (Vishwas Solar) collects, uses, and protects your personal information.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="mx-auto max-w-4xl px-6 pb-20 pt-2">
        <Navbar variant="surface" activePath="/privacy" />

        <div className="mt-12">
          <h1 className="font-display text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Vishwas Green Energy Pvt. Ltd. (Vishwas Solar) • vishwasgreenenergy.com
          </p>

          <div className="mt-10 space-y-6 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you submit an inquiry or request a site survey on vishwasgreenenergy.com, we
                collect the contact details you provide, such as your name, phone number, email
                address, and project requirements.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                2. How We Use Your Information
              </h2>
              <p className="mt-2">
                We use your information strictly to respond to your solar inquiries, schedule site
                surveys, prepare quotations, and provide customer support. We do not sell or rent
                your personal data to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                3. Data Security
              </h2>
              <p className="mt-2">
                We implement reasonable administrative and technical safeguards to protect the
                personal information you share with us against unauthorized access or disclosure.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground">
                4. Contact Us
              </h2>
              <p className="mt-2">
                If you have questions about this Privacy Policy or wish to update or delete your
                contact details, please email{" "}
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

