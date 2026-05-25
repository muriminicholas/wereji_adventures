import { Quote, Star } from "lucide-react";

export function Reviews() {
  const reviews = [
    {
      name: "Sarah Mitchell",
      location: "London, UK",
      rating: 5,
      text: "An absolutely transformative experience. The Masai Mara safari exceeded every expectation. Our guide's knowledge was incredible, and the entire journey felt perfectly curated.",
      tour: "Masai Mara Wilderness",
    },
    {
      name: "Michael Chen",
      location: "San Francisco, USA",
      rating: 5,
      text: "Summit day on Mt Kenya was the highlight of my life. The Wereji team's professionalism and care made all the difference. Truly an adventure of a lifetime.",
      tour: "Mt Kenya Summit",
    },
  ];

  return (
    <section className="py-24 bg-[#2C4A1E]">
      <div className="mx-auto px-8" style={{ maxWidth: "1440px" }}>
        <div className="text-center mb-16">
          <h2
            className="text-[#F5E9D0] mb-4"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "3rem",
              fontWeight: 600
            }}
          >
            Traveler Stories
          </h2>
          <p className="text-[#F5E9D0]/70 max-w-2xl mx-auto" style={{ fontSize: "1.125rem", lineHeight: 1.6 }}>
            Hear from adventurers who've experienced the magic of East Africa with us.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-[#1A2410] rounded-2xl p-8 border border-[#F5E9D0]/10 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-8 right-8 opacity-20">
                <Quote className="w-16 h-16 text-[#8FB96A]" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C4762A] text-[#C4762A]" />
                ))}
              </div>

              {/* Review Text */}
              <p
                className="text-[#F5E9D0] mb-6 relative z-10"
                style={{ fontSize: "1.0625rem", lineHeight: 1.7 }}
              >
                "{review.text}"
              </p>

              {/* Author Info */}
              <div className="flex items-center justify-between pt-6 border-t border-[#F5E9D0]/10">
                <div>
                  <div className="text-[#F5E9D0] mb-1" style={{ fontSize: "1rem", fontWeight: 500 }}>
                    {review.name}
                  </div>
                  <div className="text-[#F5E9D0]/60" style={{ fontSize: "0.875rem" }}>
                    {review.location}
                  </div>
                </div>
                <div className="text-[#8FB96A]" style={{ fontSize: "0.875rem", fontWeight: 500 }}>
                  {review.tour}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}