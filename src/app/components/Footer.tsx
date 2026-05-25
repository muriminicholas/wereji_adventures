import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1A2410] pt-16 pb-8 border-t border-[#F5E9D0]/10">
      <div className="mx-auto px-8" style={{ maxWidth: "1440px" }}>
        {/* Main Footer Grid */}
        <div className="grid grid-cols-4 gap-12 mb-12">
          {/* Column 1 - Logo & Social */}
          <div>
            <h3
              className="text-[#F5E9D0] mb-4"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.5rem",
                fontWeight: 600
              }}
            >
              Wereji Adventures
            </h3>
            <p className="text-[#F5E9D0]/60 mb-6" style={{ fontSize: "0.9375rem", lineHeight: 1.6 }}>
              Crafting unforgettable East African expeditions since 2009.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#2C4A1E] border border-[#F5E9D0]/10 flex items-center justify-center text-[#F5E9D0]/60 hover:text-[#8FB96A] hover:border-[#8FB96A]/30 transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#2C4A1E] border border-[#F5E9D0]/10 flex items-center justify-center text-[#F5E9D0]/60 hover:text-[#8FB96A] hover:border-[#8FB96A]/30 transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#2C4A1E] border border-[#F5E9D0]/10 flex items-center justify-center text-[#F5E9D0]/60 hover:text-[#8FB96A] hover:border-[#8FB96A]/30 transition-all duration-200"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2 - Navigation */}
          <div>
            <h4 className="text-[#F5E9D0] mb-4" style={{ fontSize: "1rem", fontWeight: 600 }}>
              Explore
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-[#F5E9D0]/60 hover:text-[#8FB96A] transition-colors duration-200"
                  style={{ fontSize: "0.9375rem" }}
                >
                  Safari Tours
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#F5E9D0]/60 hover:text-[#8FB96A] transition-colors duration-200"
                  style={{ fontSize: "0.9375rem" }}
                >
                  Mountain Treks
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#F5E9D0]/60 hover:text-[#8FB96A] transition-colors duration-200"
                  style={{ fontSize: "0.9375rem" }}
                >
                  Coastal Escapes
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#F5E9D0]/60 hover:text-[#8FB96A] transition-colors duration-200"
                  style={{ fontSize: "0.9375rem" }}
                >
                  Custom Packages
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Company */}
          <div>
            <h4 className="text-[#F5E9D0] mb-4" style={{ fontSize: "1rem", fontWeight: 600 }}>
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-[#F5E9D0]/60 hover:text-[#8FB96A] transition-colors duration-200"
                  style={{ fontSize: "0.9375rem" }}
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#F5E9D0]/60 hover:text-[#8FB96A] transition-colors duration-200"
                  style={{ fontSize: "0.9375rem" }}
                >
                  Our Team
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#F5E9D0]/60 hover:text-[#8FB96A] transition-colors duration-200"
                  style={{ fontSize: "0.9375rem" }}
                >
                  Sustainability
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#F5E9D0]/60 hover:text-[#8FB96A] transition-colors duration-200"
                  style={{ fontSize: "0.9375rem" }}
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h4 className="text-[#F5E9D0] mb-4" style={{ fontSize: "1rem", fontWeight: 600 }}>
              Get in Touch
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#8FB96A] flex-shrink-0 mt-0.5" />
                <span className="text-[#F5E9D0]/60" style={{ fontSize: "0.9375rem" }}>
                  Karen Road, Nairobi<br />Kenya
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#8FB96A] flex-shrink-0" />
                <a
                  href="tel:+254201234567"
                  className="text-[#F5E9D0]/60 hover:text-[#8FB96A] transition-colors duration-200"
                  style={{ fontSize: "0.9375rem" }}
                >
                  +254 20 123 4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#8FB96A] flex-shrink-0" />
                <a
                  href="mailto:hello@werejiadventures.com"
                  className="text-[#F5E9D0]/60 hover:text-[#8FB96A] transition-colors duration-200"
                  style={{ fontSize: "0.9375rem" }}
                >
                  hello@werejiadventures.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#F5E9D0]/10 flex items-center justify-between">
          <p className="text-[#F5E9D0]/50" style={{ fontSize: "0.875rem" }}>
            © 2026 Wereji Adventures. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-[#F5E9D0]/50 hover:text-[#8FB96A] transition-colors duration-200"
              style={{ fontSize: "0.875rem" }}
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-[#F5E9D0]/50 hover:text-[#8FB96A] transition-colors duration-200"
              style={{ fontSize: "0.875rem" }}
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}