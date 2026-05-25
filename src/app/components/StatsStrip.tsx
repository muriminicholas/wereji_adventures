export function StatsStrip() {
  const stats = [
    { number: "500+", label: "Adventures Completed" },
    { number: "12", label: "Countries Explored" },
    { number: "98%", label: "Satisfaction Rate" },
    { number: "15", label: "Years Experience" },
  ];

  return (
    <section className="bg-[#2C4A1E] py-16 border-y border-[#F5E9D0]/10">
      <div className="mx-auto px-8" style={{ maxWidth: "1440px" }}>
        <div className="grid grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div
                className="text-[#8FB96A] mb-2"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "3rem",
                  fontWeight: 700,
                  lineHeight: 1
                }}
              >
                {stat.number}
              </div>
              <div className="text-[#F5E9D0]/70" style={{ fontSize: "0.9375rem" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}