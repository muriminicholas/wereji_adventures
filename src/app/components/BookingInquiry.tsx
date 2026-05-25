import { Mail, MessageSquare, Phone, Send } from "lucide-react";

export function BookingInquiry() {
  return (
    <section className="py-24 bg-[#1A2410]">
      <div className="mx-auto px-8" style={{ maxWidth: "1440px" }}>
        <div className="grid grid-cols-2 gap-16">
          {/* Left Column - Info */}
          <div>
            <h2
              className="text-[#F5E9D0] mb-6"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "2.5rem",
                fontWeight: 600
              }}
            >
              Ready to Start Your Adventure?
            </h2>
            <p className="text-[#F5E9D0]/70 mb-8" style={{ fontSize: "1.125rem", lineHeight: 1.7 }}>
              Our expert team is here to help you plan the perfect East African expedition. Whether you're seeking wildlife encounters, mountain peaks, or coastal serenity, we'll craft an unforgettable journey.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#2C4A1E] border border-[#F5E9D0]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#8FB96A]" />
                </div>
                <div>
                  <div className="text-[#F5E9D0] mb-1" style={{ fontSize: "1rem", fontWeight: 500 }}>
                    Call Us
                  </div>
                  <div className="text-[#F5E9D0]/70" style={{ fontSize: "0.9375rem" }}>
                    +254 20 123 4567
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#2C4A1E] border border-[#F5E9D0]/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[#8FB96A]" />
                </div>
                <div>
                  <div className="text-[#F5E9D0] mb-1" style={{ fontSize: "1rem", fontWeight: 500 }}>
                    Email Us
                  </div>
                  <div className="text-[#F5E9D0]/70" style={{ fontSize: "0.9375rem" }}>
                    hello@werejiadventures.com
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#2C4A1E] border border-[#F5E9D0]/10 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-[#8FB96A]" />
                </div>
                <div>
                  <div className="text-[#F5E9D0] mb-1" style={{ fontSize: "1rem", fontWeight: 500 }}>
                    Visit Us
                  </div>
                  <div className="text-[#F5E9D0]/70" style={{ fontSize: "0.9375rem" }}>
                    Karen Road, Nairobi, Kenya
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-[#2C4A1E] rounded-2xl p-8 border border-[#F5E9D0]/10">
            <h3
              className="text-[#F5E9D0] mb-6"
              style={{ fontSize: "1.5rem", fontWeight: 600 }}
            >
              Send us a message
            </h3>

            <form className="space-y-6">
              <div>
                <label className="block text-[#F5E9D0]/70 mb-2" style={{ fontSize: "0.875rem" }}>
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-[#1A2410]/50 text-[#F5E9D0] placeholder:text-[#F5E9D0]/40 rounded-lg border border-[#F5E9D0]/10 focus:border-[#8FB96A] focus:outline-none transition-colors duration-200"
                  style={{ fontSize: "0.9375rem" }}
                />
              </div>

              <div>
                <label className="block text-[#F5E9D0]/70 mb-2" style={{ fontSize: "0.875rem" }}>
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 bg-[#1A2410]/50 text-[#F5E9D0] placeholder:text-[#F5E9D0]/40 rounded-lg border border-[#F5E9D0]/10 focus:border-[#8FB96A] focus:outline-none transition-colors duration-200"
                  style={{ fontSize: "0.9375rem" }}
                />
              </div>

              <div>
                <label className="block text-[#F5E9D0]/70 mb-2" style={{ fontSize: "0.875rem" }}>
                  Interested In
                </label>
                <select
                  className="w-full px-4 py-3 bg-[#1A2410]/50 text-[#F5E9D0] rounded-lg border border-[#F5E9D0]/10 focus:border-[#8FB96A] focus:outline-none transition-colors duration-200"
                  style={{ fontSize: "0.9375rem" }}
                >
                  <option value="" className="bg-[#2C4A1E]">Select tour type</option>
                  <option value="safari" className="bg-[#2C4A1E]">Wildlife Safari</option>
                  <option value="mountain" className="bg-[#2C4A1E]">Mountain Expedition</option>
                  <option value="coastal" className="bg-[#2C4A1E]">Coastal Adventure</option>
                  <option value="custom" className="bg-[#2C4A1E]">Custom Package</option>
                </select>
              </div>

              <div>
                <label className="block text-[#F5E9D0]/70 mb-2" style={{ fontSize: "0.875rem" }}>
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your dream adventure..."
                  className="w-full px-4 py-3 bg-[#1A2410]/50 text-[#F5E9D0] placeholder:text-[#F5E9D0]/40 rounded-lg border border-[#F5E9D0]/10 focus:border-[#8FB96A] focus:outline-none transition-colors duration-200 resize-none"
                  style={{ fontSize: "0.9375rem" }}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#C4762A] text-[#F5E9D0] rounded-full transition-all duration-200 hover:bg-[#D68839] focus:outline-none focus:ring-2 focus:ring-[#8FB96A] focus:ring-offset-2 focus:ring-offset-[#2C4A1E] flex items-center justify-center gap-2"
                style={{ fontSize: "1rem", fontWeight: 500 }}
              >
                Send Message
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}