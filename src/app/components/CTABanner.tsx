import { ArrowRight } from "lucide-react";

export function CTABanner() {
  return (
    <section className="py-24 bg-gradient-to-r from-[#1A2410] via-[#2C4A1E] to-[#1A2410] border-y border-[#F5E9D0]/10">
      <div className="mx-auto px-8 text-center" style={{ maxWidth: "1440px" }}>
        <h2
          className="text-[#F5E9D0] mb-6"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "3.5rem",
            fontWeight: 600,
            fontStyle: "italic"
          }}
        >
          Your Adventure Awaits
        </h2>
        <p className="text-[#F5E9D0]/70 max-w-2xl mx-auto mb-10" style={{ fontSize: "1.25rem", lineHeight: 1.6 }}>
          Join hundreds of travelers who've discovered the extraordinary. Let's craft your perfect East African journey.
        </p>
        <button
          className="px-10 py-4 bg-[#C4762A] text-[#F5E9D0] rounded-full transition-all duration-200 hover:bg-[#D68839] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#8FB96A] focus:ring-offset-2 focus:ring-offset-[#2C4A1E] inline-flex items-center gap-2"
          style={{ fontSize: "1.125rem", fontWeight: 500 }}
        >
          Start Planning Today
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}