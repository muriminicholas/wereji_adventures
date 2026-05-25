import { Calendar, MapPin, Search, Users } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden" style={{ minHeight: "85vh" }}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A2410] via-[#1A2410] to-[#2C4A1E]/50" />

      {/* Content */}
      <div className="relative mx-auto px-8 flex flex-col items-center justify-center" style={{ maxWidth: "1440px", minHeight: "70vh" }}>
        <div className="text-center mb-16">
          <h1
            className="text-[#F5E9D0] mb-6 leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "5rem",
              fontStyle: "italic",
              fontWeight: 700,
              maxWidth: "900px",
              margin: "0 auto 1.5rem"
            }}
          >
            Go Beyond the Ordinary
          </h1>
          <p className="text-[#F5E9D0]/70 max-w-2xl mx-auto" style={{ fontSize: "1.125rem", lineHeight: 1.7 }}>
            Discover the untamed beauty of East Africa through expertly curated expeditions that connect you with nature, culture, and adventure.
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full max-w-4xl bg-[#2C4A1E]/60 backdrop-blur-sm rounded-2xl p-6 border border-[#F5E9D0]/10">
          <div className="grid grid-cols-4 gap-4">
            {/* Destination */}
            <div className="flex flex-col gap-2">
              <label className="text-[#F5E9D0]/60 flex items-center gap-2" style={{ fontSize: "0.875rem" }}>
                <MapPin className="w-4 h-4" />
                Destination
              </label>
              <input
                type="text"
                placeholder="Where to?"
                className="bg-transparent text-[#F5E9D0] placeholder:text-[#F5E9D0]/40 border-0 border-b border-[#F5E9D0]/20 focus:border-[#8FB96A] focus:outline-none py-2 transition-colors duration-200"
                style={{ fontSize: "0.9375rem" }}
              />
            </div>

            {/* Tour Type */}
            <div className="flex flex-col gap-2">
              <label className="text-[#F5E9D0]/60 flex items-center gap-2" style={{ fontSize: "0.875rem" }}>
                <Search className="w-4 h-4" />
                Tour Type
              </label>
              <select
                className="bg-transparent text-[#F5E9D0] border-0 border-b border-[#F5E9D0]/20 focus:border-[#8FB96A] focus:outline-none py-2 transition-colors duration-200"
                style={{ fontSize: "0.9375rem" }}
              >
                <option value="" className="bg-[#2C4A1E] text-[#F5E9D0]">All Tours</option>
                <option value="safari" className="bg-[#2C4A1E] text-[#F5E9D0]">Safari</option>
                <option value="mountain" className="bg-[#2C4A1E] text-[#F5E9D0]">Mountain</option>
                <option value="coastal" className="bg-[#2C4A1E] text-[#F5E9D0]">Coastal</option>
              </select>
            </div>

            {/* Dates */}
            <div className="flex flex-col gap-2">
              <label className="text-[#F5E9D0]/60 flex items-center gap-2" style={{ fontSize: "0.875rem" }}>
                <Calendar className="w-4 h-4" />
                Dates
              </label>
              <input
                type="text"
                placeholder="Select dates"
                className="bg-transparent text-[#F5E9D0] placeholder:text-[#F5E9D0]/40 border-0 border-b border-[#F5E9D0]/20 focus:border-[#8FB96A] focus:outline-none py-2 transition-colors duration-200"
                style={{ fontSize: "0.9375rem" }}
              />
            </div>

            {/* Guests */}
            <div className="flex flex-col gap-2">
              <label className="text-[#F5E9D0]/60 flex items-center gap-2" style={{ fontSize: "0.875rem" }}>
                <Users className="w-4 h-4" />
                Guests
              </label>
              <input
                type="number"
                placeholder="2"
                min="1"
                className="bg-transparent text-[#F5E9D0] placeholder:text-[#F5E9D0]/40 border-0 border-b border-[#F5E9D0]/20 focus:border-[#8FB96A] focus:outline-none py-2 transition-colors duration-200"
                style={{ fontSize: "0.9375rem" }}
              />
            </div>
          </div>

          <button
            className="mt-6 w-full py-3 bg-[#C4762A] text-[#F5E9D0] rounded-full transition-all duration-200 hover:bg-[#D68839] focus:outline-none focus:ring-2 focus:ring-[#8FB96A] focus:ring-offset-2 focus:ring-offset-[#2C4A1E]"
            style={{ fontSize: "1rem", fontWeight: 500 }}
          >
            Search Adventures
          </button>
        </div>
      </div>

      {/* Stylized terrain SVG silhouette */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
          style={{ height: "200px" }}
        >
          <path
            d="M0 100 Q 240 20, 360 60 T 720 80 Q 960 100, 1080 50 T 1440 90 L 1440 200 L 0 200 Z"
            fill="#2C4A1E"
            opacity="0.6"
          />
          <path
            d="M0 120 Q 180 80, 360 100 T 720 110 Q 900 120, 1080 80 T 1440 100 L 1440 200 L 0 200 Z"
            fill="#2C4A1E"
            opacity="0.8"
          />
          <path
            d="M0 140 Q 240 110, 480 130 T 960 145 Q 1200 150, 1440 120 L 1440 200 L 0 200 Z"
            fill="#2C4A1E"
          />
        </svg>
      </div>
    </section>
  );
}