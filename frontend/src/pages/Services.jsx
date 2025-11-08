import ServiceCard from "../components/ServiceCard.jsx";
import acImg from "../assets/images/services/ac-service.png";
import electricalImg from "../assets/images/services/electrical.png";
import plumbingImg from "../assets/images/services/plumbing.png";
import paintingImg from "../assets/images/services/painting.png";
import carpentryImg from "../assets/images/services/carpentry.png";
import flooringImg from "../assets/images/services/flooring.png";
import gutterImg from "../assets/images/services/gutter.png";
import pressureImg from "../assets/images/services/pressure.png";
import smartHomeImg from "../assets/images/services/smart-home.png";
import { useNavigate } from "react-router-dom";

export default function Services() {
  const navigate = useNavigate();

  // ✅ Common button style
  const BookButton = () => (
    <button
      onClick={() => navigate("/book")}
      className="mt-4 bg-gradient-to-r from-[#021138] via-[#0A2C70] to-[#1778F2]
      hover:from-[#010B2E] hover:via-[#0A2C70] hover:to-[#1C4BF2]
      text-white px-6 py-2 rounded-md text-sm font-semibold shadow-md
      hover:shadow-[0_0_10px_rgba(23,120,242,0.5)] transition-all duration-300"
    >
      Book Now
    </button>
  );

  return (
    <section className="bg-gradient-to-b from-white via-[#EAF0FF] to-white py-20 px-6 sm:px-12 lg:px-20">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#021138] mb-4 tracking-wide">
          Our Services
        </h1>
        <p className="text-gray-700 max-w-3xl mx-auto text-lg leading-relaxed">
          We provide reliable, professional, and efficient handyman services in Kathmandu,
          covering everything from maintenance and renovation to complete home solutions.
        </p>
      </div>

      {/* 🧰 Indoor Services */}
      <div className="max-w-7xl mx-auto mb-20">
        <div className="w-full h-[2px] bg-gradient-to-r from-[#021138] via-[#0A2C70] to-[#1778F2] shadow-md mb-10"></div>

        <h2 className="text-3xl font-bold text-[#0A2C70] mb-10 text-center tracking-wide">
          Indoor Services
        </h2>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* AC */}
          <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <ServiceCard
              image={acImg}
              title="AC Maintenance & Servicing"
              desc="Filter cleaning, gas refilling, indoor/outdoor unit checks, and cooling efficiency testing."
            />
            <BookButton />
          </div>

          {/* Electrical */}
          <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <ServiceCard
              image={electricalImg}
              title="Electrical Repairs"
              desc="Switches, sockets, lighting fixtures, ceiling fans, and short-circuit safety checks."
            />
            <BookButton />
          </div>

          {/* Plumbing */}
          <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <ServiceCard
              image={plumbingImg}
              title="Plumbing"
              desc="Leaks, faucet and pipe fixes, shower or toilet repairs, and drain unclogging."
            />
            <BookButton />
          </div>
        </div>
      </div>

      {/* 🏡 Home Improvements */}
      <div className="max-w-7xl mx-auto mb-20">
        <div className="w-full h-[2px] bg-gradient-to-r from-[#021138] via-[#0A2C70] to-[#1778F2] shadow-md mb-10"></div>

        <h2 className="text-3xl font-bold text-[#0A2C70] mb-10 text-center tracking-wide">
          Home Improvements
        </h2>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Painting */}
          <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <ServiceCard
              image={paintingImg}
              title="Painting & Decorating"
              desc="Interior and exterior painting, wall finishing, waterproof coating, and texture work."
            />
            <BookButton />
          </div>

          {/* Carpentry */}
          <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <ServiceCard
              image={carpentryImg}
              title="Carpentry"
              desc="Doors, locks, hinges, shelves, and furniture repair or installation."
            />
            <BookButton />
          </div>

          {/* Flooring */}
          <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <ServiceCard
              image={flooringImg}
              title="Flooring & Surface Fixes"
              desc="Laminate or vinyl repairs, tile re-grouting, polishing, and surface restoration."
            />
            <BookButton />
          </div>
        </div>
      </div>

      {/* 🌳 Outdoor & Add-on Services */}
      <div className="max-w-7xl mx-auto">
        <div className="w-full h-[2px] bg-gradient-to-r from-[#021138] via-[#0A2C70] to-[#1778F2] shadow-md mb-10"></div>

        <h2 className="text-3xl font-bold text-[#0A2C70] mb-10 text-center tracking-wide">
          Outdoor & Add-on Services
        </h2>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Gutter */}
          <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <ServiceCard
              image={gutterImg}
              title="Gutter & Roof Cleaning"
              desc="Debris clearing, leak sealing, and downspout inspection before monsoon or winter."
            />
            <BookButton />
          </div>

          {/* Pressure */}
          <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <ServiceCard
              image={pressureImg}
              title="Pressure Washing"
              desc="Driveways, patios, exterior walls, and tiled areas cleaned with high-pressure wash."
            />
            <BookButton />
          </div>

          {/* Smart Home */}
          <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
            <ServiceCard
              image={smartHomeImg}
              title="Smart Home & Fixture Installations"
              desc="TV wall mounting, CCTV setup, smart switch installation, and minor wiring."
            />
            <BookButton />
          </div>
        </div>
      </div>

      {/* Bottom Book Button */}
      <div className="text-center mt-20">
        <button
          onClick={() => navigate("/book")}
          className="bg-gradient-to-r from-[#021138] via-[#0A2C70] to-[#1778F2]
          hover:from-[#010B2E] hover:via-[#0A2C70] hover:to-[#1C4BF2]
          text-white px-10 py-3 rounded-lg text-lg font-semibold shadow-lg
          hover:shadow-[0_0_15px_rgba(23,120,242,0.6)] transition-all duration-300"
        >
          Book a Service Now
        </button>
      </div>
    </section>
  );
}
