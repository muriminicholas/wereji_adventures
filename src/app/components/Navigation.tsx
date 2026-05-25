export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1A2410]/95 backdrop-blur-sm border-b border-[#F5E9D0]/10">
      <div className="mx-auto px-8 py-4" style={{ maxWidth: "1440px" }}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-[#F5E9D0] m-0 p-0" style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 600 }}>
              Wereji Adventures
            </h1>
          </div>

          {/* Center Navigation */}
          <div className="flex items-center gap-8">
            <a
              href="#destinations"
              className="text-[#F5E9D0]/80 hover:text-[#F5E9D0] transition-colors duration-200"
              style={{ fontSize: "0.9375rem" }}
            >
              Destinations
            </a>
            <a
              href="#tours"
              className="text-[#F5E9D0]/80 hover:text-[#F5E9D0] transition-colors duration-200"
              style={{ fontSize: "0.9375rem" }}
            >
              Tours
            </a>
            <a
              href="#about"
              className="text-[#F5E9D0]/80 hover:text-[#F5E9D0] transition-colors duration-200"
              style={{ fontSize: "0.9375rem" }}
            >
              About
            </a>
            <a
              href="#contact"
              className="text-[#F5E9D0]/80 hover:text-[#F5E9D0] transition-colors duration-200"
              style={{ fontSize: "0.9375rem" }}
            >
              Contact
            </a>
          </div>

          {/* CTA Button */}
          <button
            className="px-6 py-2.5 bg-[#C4762A] text-[#F5E9D0] rounded-full transition-all duration-200 hover:bg-[#D68839] focus:outline-none focus:ring-2 focus:ring-[#8FB96A] focus:ring-offset-2 focus:ring-offset-[#1A2410]"
            style={{ fontSize: "0.9375rem" }}
          >
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
}