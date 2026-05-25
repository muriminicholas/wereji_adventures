import { TourCard } from "./TourCard";

export function FeaturedTours() {
  const tours = [
    {
      type: "safari",
      category: "Wildlife Safari",
      name: "Masai Mara Wilderness Experience",
      duration: "7 Days",
      rating: 4.9,
      reviews: 128,
      price: 2850,
      gradient: "linear-gradient(135deg, #C4762A 0%, #D68839 100%)",
    },
    {
      type: "mountain",
      category: "Mountain Expedition",
      name: "Mt Kenya Summit Trek",
      duration: "9 Days",
      rating: 4.8,
      reviews: 94,
      price: 3200,
      gradient: "linear-gradient(135deg, #2C8B8B 0%, #3BA5A5 100%)",
    },
    {
      type: "coastal",
      category: "Coastal Adventure",
      name: "Mombasa Island Escape",
      duration: "5 Days",
      rating: 5.0,
      reviews: 156,
      price: 1950,
      gradient: "linear-gradient(135deg, #2A5C9E 0%, #3B7BC9 100%)",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#2C4A1E] to-[#1A2410]">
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
            Featured Expeditions
          </h2>
          <p className="text-[#F5E9D0]/70 max-w-2xl mx-auto" style={{ fontSize: "1.125rem", lineHeight: 1.6 }}>
            Handpicked adventures that showcase the very best of East Africa's natural wonders and cultural heritage.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <TourCard key={index} {...tour} />
          ))}
        </div>
      </div>
    </section>
  );
}