import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { StatsStrip } from "./components/StatsStrip";
import { FeaturedTours } from "./components/FeaturedTours";
import { BookingInquiry } from "./components/BookingInquiry";
import { Reviews } from "./components/Reviews";
import { CTABanner } from "./components/CTABanner";
import { Footer } from "./components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#1A2410]">
      <Navigation />
      <Hero />
      <StatsStrip />
      <FeaturedTours />
      <BookingInquiry />
      <Reviews />
      <CTABanner />
      <Footer />
    </div>
  );
}
