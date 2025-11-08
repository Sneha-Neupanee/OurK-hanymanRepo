import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// 🌆 Background images
import nepalImg from "../assets/images/plumber.png";
import acBgImg from "../assets/images/ac.png";
import paintImg from "../assets/images/paint.jpg";

// 🧰 Service images
import acImg from "../assets/images/services/ac-service.png";
import electricalImg from "../assets/images/services/electrical.png";
import plumbingImg from "../assets/images/services/plumbing.png";

// 🧱 Component
import ServiceCard from "../components/ServiceCard.jsx";

const slides = [
  {
    id: 1,
    title: "Hire a Plumber in Kathmandu",
    subtitle: "Professional service marketplace",
    image: nepalImg,
  },
  {
    id: 2,
    title: "AC Maintenance in Kathmandu",
    subtitle: "Repair, Shifting & Cleaning",
    image: acBgImg,
  },
  {
    id: 3,
    title: "Painting Services in Kathmandu",
    subtitle: "Color Therapy",
    image: paintImg,
  },
];

const Home = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* 🌆 HERO BACKGROUND SECTION */}
      <div className="relative w-full h-[85vh] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[2000ms] ease-in-out ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
          ></div>
        ))}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-black/10 to-transparent"></div>

        {/* Text */}
        <div className="absolute top-[6vh] left-1/2 transform -translate-x-1/2 text-center z-10">
          <h1
            className="text-3xl sm:text-5xl font-extrabold text-white mb-2"
            style={{
              WebkitTextStroke: "1.2px black",
              textShadow: "0 3px 6px rgba(0,0,0,0.7)",
            }}
          >
            {slides[current].title}
          </h1>
          <p className="text-base sm:text-lg text-white font-medium">
            {slides[current].subtitle}
          </p>
        </div>

        {/* Arrows + Buttons */}
        <div className="absolute bottom-[6vh] left-0 right-0 flex flex-col items-center justify-center z-10">
          <div className="flex items-center justify-center gap-8 sm:gap-12 mb-4">
            <button
              onClick={() =>
                setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
              }
              className="bg-white/25 hover:bg-white/35 text-white text-3xl sm:text-4xl px-5 py-3 rounded-full transition-all duration-300 shadow-md"
            >
              &#8592;
            </button>

            <button
              className="relative bg-gradient-to-r from-[#021138] via-[#0A2C70] to-[#1778F2]
              hover:from-[#010B2E] hover:via-[#0A2C70] hover:to-[#1C4BF2]
              text-white px-8 py-3 sm:px-10 sm:py-3.5 rounded-md text-sm sm:text-base font-bold shadow-xl
              transition-all duration-300 animate-pulse-soft"
            >
              Book a Service
            </button>

            <button
              onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
              className="bg-white/25 hover:bg-white/35 text-white text-3xl sm:text-4xl px-5 py-3 rounded-full transition-all duration-300 shadow-md"
            >
              &#8594;
            </button>
          </div>

          <button
            className="bg-gradient-to-r from-[#021138] via-[#0A2C70] to-[#1778F2]
            hover:from-[#010B2E] hover:via-[#0A2C70] hover:to-[#1C4BF2]
            text-white px-6 py-1.5 rounded-md text-xs sm:text-sm font-semibold shadow-md
            hover:shadow-[0_0_8px_rgba(23,120,242,0.4)] transition-all duration-300"
          >
            More Services
          </button>
        </div>
      </div>

      {/* 💡 WHAT CAN WE DO SECTION */}
      <section className="bg-white py-20 px-6 sm:px-12 lg:px-20 text-center">
        <h2 className="text-4xl font-extrabold text-[#021138] mb-4">
          What Can We Do?
        </h2>
        <p className="text-gray-700 text-lg mb-12">
          Our top services : quick, professional, and trusted across Kathmandu.
        </p>

        {/* Top 3 Services */}
        <div className="max-w-7xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            image={acImg}
            title="AC Maintenance & Servicing"
            desc="Filter cleaning, gas refilling, indoor/outdoor unit checks, and cooling efficiency testing."
          />
          <ServiceCard
            image={electricalImg}
            title="Electrical Repairs"
            desc="Switches, sockets, lighting fixtures, ceiling fans, and short-circuit safety checks."
          />
          <ServiceCard
            image={plumbingImg}
            title="Plumbing"
            desc="Leaks, faucet and pipe fixes, shower or toilet repairs, and drain unclogging."
          />
        </div>

        {/* View All Services Button */}
        <div className="mt-16">
          <button
            onClick={() => navigate("/services")}
            className="bg-gradient-to-r from-[#021138] via-[#0A2C70] to-[#1778F2]
            hover:from-[#010B2E] hover:via-[#0A2C70] hover:to-[#1C4BF2] text-white 
            px-8 py-3 rounded-lg shadow-lg hover:shadow-[0_0_12px_rgba(23,120,242,0.5)] 
            transition-all duration-300 text-lg font-semibold"
          >
            View All Services
          </button>
        </div>
      </section>

      {/* ✨ Soft Pulse Animation (Blue Glow) */}
      <style>
        {`
          @keyframes pulse-soft {
            0%, 100% { transform: scale(1); box-shadow: 0 0 10px rgba(23,120,242,0.6); }
            50% { transform: scale(1.05); box-shadow: 0 0 20px rgba(23,120,242,0.9); }
          }
          .animate-pulse-soft {
            animation: pulse-soft 2.2s ease-in-out infinite;
          }
        `}
      </style>
    </>
  );
};

export default Home;
