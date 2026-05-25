import { Clock, Star } from "lucide-react";

interface TourCardProps {
  type: string;
  category: string;
  name: string;
  duration: string;
  rating: number;
  reviews: number;
  price: number;
  gradient: string;
}

export function TourCard({ type, category, name, duration, rating, reviews, price, gradient }: TourCardProps) {
  return (
    <div className="bg-[#2C4A1E] rounded-2xl overflow-hidden border border-[#F5E9D0]/10 transition-all duration-300 hover:border-[#8FB96A]/30 hover:translate-y-[-4px] group">
      {/* Gradient Image Area */}
      <div
        className="w-full relative overflow-hidden"
        style={{
          height: "160px",
          background: gradient
        }}
      >
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category Badge */}
        <div className="inline-block mb-3">
          <span
            className="px-3 py-1 bg-[#1A2410] text-[#8FB96A] rounded-full border border-[#8FB96A]/30"
            style={{ fontSize: "0.75rem", fontWeight: 500 }}
          >
            {category}
          </span>
        </div>

        {/* Tour Name */}
        <h3
          className="text-[#F5E9D0] mb-4 leading-tight"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.5rem",
            fontWeight: 600
          }}
        >
          {name}
        </h3>

        {/* Meta Info */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5 text-[#F5E9D0]/60">
            <Clock className="w-4 h-4" />
            <span style={{ fontSize: "0.875rem" }}>{duration}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#F5E9D0]/60">
            <Star className="w-4 h-4 fill-[#C4762A] text-[#C4762A]" />
            <span style={{ fontSize: "0.875rem" }}>
              {rating} ({reviews})
            </span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-[#F5E9D0]/10">
          <div>
            <div className="text-[#F5E9D0]/60 mb-1" style={{ fontSize: "0.75rem" }}>
              From
            </div>
            <div
              className="text-[#8FB96A]"
              style={{ fontSize: "1.5rem", fontWeight: 600 }}
            >
              ${price.toLocaleString()}
            </div>
          </div>
          <button
            className="px-6 py-2.5 bg-transparent text-[#F5E9D0] rounded-full border border-[#F5E9D0]/30 transition-all duration-200 hover:bg-[#F5E9D0] hover:text-[#1A2410] hover:border-[#F5E9D0] focus:outline-none focus:ring-2 focus:ring-[#8FB96A] focus:ring-offset-2 focus:ring-offset-[#2C4A1E]"
            style={{ fontSize: "0.875rem", fontWeight: 500 }}
          >
            Book now
          </button>
        </div>
      </div>
    </div>
  );
}