import React, { useState } from "react";
import logo from "../assets/images/logo.png";
import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";

export default function Footer() {
  const [active, setActive] = useState(null);

  const info = {
    "Privacy Policy":
      "We value your privacy and ensure that all personal data you provide is securely handled and never shared with unauthorized parties.",
    "Terms of Service":
      "By using our services, you agree to follow our terms ensuring safe, respectful, and professional interactions between clients and providers.",
    Disclaimer:
      "K-Handyman is a platform connecting clients and workers. We are not responsible for damages caused by individual service providers.",
  };

  return (
    <footer className="relative text-gray-200 pt-14 pb-8 bg-gradient-to-br from-[#010B2E] via-[#0B2F70] to-[#133F9A] shadow-[0_-2px_20px_rgba(23,120,242,0.4)] overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_30%_120%,rgba(23,120,242,0.25),transparent_60%)]"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-10">
        {/* About */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-2 flex items-center justify-center shadow-md">
              <img
                src={logo}
                alt="K-Handyman Logo"
                className="h-10 w-auto object-contain"
              />
            </div>
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-[#69A6FF]">
              K-Handyman
            </h3>
          </div>

          <p className="text-sm leading-relaxed text-gray-300">
            Based in Kathmandu, K-Handyman provides reliable home and office
            repair services, AC maintenance, electrical fixes, painting,
            flooring, and smart installations delivered with trust and
            professionalism.
          </p>

          <div className="mt-5 text-sm space-y-1">
            <p className="flex items-center gap-2 hover:text-[#7DB9FF] transition">
              <Mail size={16} /> info@khandyman.com
            </p>
            <p className="flex items-center gap-2 hover:text-[#7DB9FF] transition">
              <Phone size={16} /> +977 9816128160
            </p>
          </div>
        </div>

        {/* Browse More */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3 border-b border-white/20 pb-1">
            Browse More
          </h4>
          <ul className="space-y-2">
            {Object.keys(info).map((key) => (
              <li
                key={key}
                onMouseEnter={() => setActive(key)}
                onMouseLeave={() => setActive(null)}
                className="group relative"
              >
                <span className="text-gray-300 text-sm cursor-pointer hover:text-[#A3C9FF] transition">
                  {key}
                </span>
                {active === key && (
                  <div className="mt-2 text-xs text-gray-300 bg-[#0C2261]/90 border border-[#1A3D9C]/50 rounded-md p-2 backdrop-blur-md">
                    {info[key]}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <Link
              to="/admin"
              className="inline-block text-center w-full bg-gradient-to-r from-[#1778F2] to-[#0A2C70] hover:from-[#1C4BF2] hover:to-[#031739] text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-[0_0_12px_rgba(23,120,242,0.5)] hover:shadow-[0_0_18px_rgba(23,120,242,0.8)] transition-all duration-300"
            >
              Login as Admin
            </Link>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3 border-b border-white/20 pb-1">
            Our Services
          </h4>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-300">
            {[
              "AC Maintenance",
              "Electrical Repairs",
              "Plumbing",
              "Painting & Decorating",
              "Carpentry",
              "Flooring Fixes",
              "Gutter Cleaning",
              "Pressure Washing",
              "Smart Installations",
            ].map((service) => (
              <li
                key={service}
                className="relative pl-3 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1 before:h-1 before:bg-[#69A6FF] before:rounded-full hover:text-[#A3C9FF] transition-all"
              >
                {service}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 mt-12 border-t border-white/10 pt-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()}{" "}
        <span className="text-[#7DB9FF] font-semibold">K-Handyman</span>. All
        rights reserved.
      </div>
    </footer>
  );
}
