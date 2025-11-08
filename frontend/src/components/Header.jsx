import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/images/logo.png"; // adjust path if needed

const link = ({ isActive }) =>
  `px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
    isActive
      ? "text-white bg-gradient-to-r from-[#021138] via-[#0A2C70] to-[#1778F2] shadow-md"
      : "text-[#021138] hover:text-white hover:bg-gradient-to-r hover:from-[#021138] hover:via-[#0A2C70] hover:to-[#1778F2] hover:shadow-md"
  }`;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigate("/");
  };

  return (
    <>
      {/* 🌌 TOP BAR */}
      <div className="bg-gradient-to-r from-[#010B2E] via-[#0A2C70] to-[#1778F2] text-white text-sm py-2 w-full shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center flex-wrap gap-2 pl-2 pr-4">
          {/* ✅ CONTACT SECTION */}
          <div className="flex items-center flex-wrap gap-3">
            <div className="flex items-center gap-1.5">
              <button className="px-2 py-1 text-xs rounded-full bg-gradient-to-r from-[#0A2C70] via-[#1447C0] to-[#1778F2] text-white font-medium shadow-md hover:shadow-lg hover:scale-105 transition-all">
                📞
              </button>
              <span className="font-medium">9762569193</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button className="px-2 py-1 text-xs rounded-full bg-gradient-to-r from-[#1778F2] via-[#0A2C70] to-[#021138] text-white font-medium shadow-md hover:shadow-lg hover:scale-105 transition-all">
                ✉️
              </button>
              <a
                href="mailto:handyman@nepal.pro"
                className="underline underline-offset-2 hover:text-blue-300 transition-colors font-medium"
              >
                handyman@nepal.pro
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 🌌 MAIN NAVBAR */}
      <div
        className={`w-full bg-gradient-to-r from-[#F8FAFF] via-white to-[#EAF0FF] border-b shadow-md transition-all duration-500 ${
          scrolled ? "fixed top-0 left-0 z-50" : "relative"
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-4">
          {/* ✅ K-HANDYMAN logo and name */}
          <button
            onClick={handleLogoClick}
            className="flex items-center gap-2 hover:opacity-90 transition-all focus:outline-none"
          >
            <span className="text-2xl font-semibold text-[#021138] tracking-wide">
              K-HANDYMAN
            </span>
            <img
              src={logo}
              alt="K-Handyman Logo"
              className="h-10 w-auto object-contain"
            />
          </button>

          {/* ✅ Navigation */}
          <nav className="flex gap-3">
            <NavLink to="/" className={link}>
              Home
            </NavLink>
            <NavLink to="/about" className={link}>
              About Us
            </NavLink>
            <NavLink to="/services" className={link}>
              Services
            </NavLink>
            <NavLink to="/book" className={link}>
  Book an Appointment
</NavLink>

<NavLink to="/service-provider" className={link}>
  Be a Service Provider
</NavLink>

          
          </nav>
        </div>
      </div>
    </>
  );
}
