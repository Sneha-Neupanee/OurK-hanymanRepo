import React, { useState } from "react";
import axios from "axios";

export default function ServiceProvider() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    experience: "",
    skills: [],
    headshot: null,
    citizenshipFront: null,
    citizenshipBack: null,
  });

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const skillsList = [
    "AC Maintenance & Servicing",
    "Electrical Repairs",
    "Plumbing",
    "Painting & Decorating",
    "Carpentry",
    "Flooring & Surface Fixes",
    "Gutter & Roof Cleaning",
    "Pressure Washing",
    "Smart Home & Fixture Installations",
  ];

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFileChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.files[0] });

  const toggleSkill = (skill) => {
    setForm((prev) => {
      const alreadySelected = prev.skills.includes(skill);
      const updatedSkills = alreadySelected
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill];
      return { ...prev, skills: updatedSkills };
    });
  };

  // ✅ Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("fullName", form.fullName);
    formData.append("phone", form.phone);
    formData.append("email", form.email);
    formData.append("experience", form.experience);

    // ✅ Use plain "skills" key instead of "skills[]"
    form.skills.forEach((skill) => formData.append("skills", skill));

    if (form.headshot) formData.append("headshot", form.headshot);
    if (form.citizenshipFront)
      formData.append("citizenshipFront", form.citizenshipFront);
    if (form.citizenshipBack)
      formData.append("citizenshipBack", form.citizenshipBack);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/providers/register",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      alert("✅ Registration submitted successfully!");
      console.log("Server response:", res.data);

      setForm({
        fullName: "",
        phone: "",
        email: "",
        experience: "",
        skills: [],
        headshot: null,
        citizenshipFront: null,
        citizenshipBack: null,
      });
    } catch (err) {
      console.error("❌ Error submitting form:", err);
      alert("Failed to register. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-6 bg-gradient-to-br from-[#031739] via-[#0B2F70] to-[#133F9A]">
      <div className="w-full max-w-3xl bg-white/95 rounded-2xl shadow-2xl p-8 border border-[#C8D6FF] backdrop-blur-sm">
        <h1 className="text-4xl font-extrabold text-center text-[#021138] mb-8">
          Register as a Service Provider
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold text-[#021138] mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
              className="w-full border border-[#C8D6FF] rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#1778F2]"
              placeholder="Enter your full name"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-[#021138] mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              className="w-full border border-[#C8D6FF] rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#1778F2]"
              placeholder="Enter your phone number"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-[#021138] mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-[#C8D6FF] rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#1778F2]"
              placeholder="example@email.com"
            />
          </div>

          {/* Experience */}
          <div>
            <label className="block text-sm font-semibold text-[#021138] mb-1">
              Experience (in years)
            </label>
            <input
              type="number"
              name="experience"
              value={form.experience}
              onChange={handleChange}
              required
              className="w-full border border-[#C8D6FF] rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#1778F2]"
              placeholder="e.g. 3"
              min="0"
            />
          </div>

          {/* Skills Dropdown */}
          <div className="sm:col-span-2 relative">
            <label className="block text-sm font-semibold text-[#021138] mb-1">
              Select Your Skills
            </label>
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-full bg-white border border-[#C8D6FF] rounded-lg px-4 py-2 text-left text-gray-700 font-medium flex justify-between items-center focus:ring-2 focus:ring-[#1778F2]"
            >
              {form.skills.length > 0
                ? form.skills.join(", ")
                : "Choose your skills"}
              <span className="ml-2 text-[#1778F2] font-bold text-lg">▼</span>
            </button>

            {dropdownOpen && (
              <div className="absolute z-10 mt-2 w-full bg-white border border-[#C8D6FF] rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {skillsList.map((skill) => (
                  <label
                    key={skill}
                    className="flex items-center px-4 py-2 hover:bg-[#EAF0FF] cursor-pointer text-[#021138]"
                  >
                    <input
                      type="checkbox"
                      checked={form.skills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                      className="mr-3 accent-[#1778F2]"
                    />
                    {skill}
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Headshot */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-[#021138] mb-1">
              Upload Your Headshot (Face Image)
            </label>
            <input
              type="file"
              name="headshot"
              accept="image/*"
              onChange={handleFileChange}
              required
              className="w-full border border-[#C8D6FF] rounded-lg px-4 py-2 text-sm text-gray-700"
            />
          </div>

          {/* Citizenship Uploads */}
          <div>
            <label className="block text-sm font-semibold text-[#021138] mb-1">
              Citizenship Front (Image)
            </label>
            <input
              type="file"
              name="citizenshipFront"
              accept="image/*"
              onChange={handleFileChange}
              required
              className="w-full border border-[#C8D6FF] rounded-lg px-4 py-2 text-sm text-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#021138] mb-1">
              Citizenship Back (Image)
            </label>
            <input
              type="file"
              name="citizenshipBack"
              accept="image/*"
              onChange={handleFileChange}
              required
              className="w-full border border-[#C8D6FF] rounded-lg px-4 py-2 text-sm text-gray-700"
            />
          </div>

          {/* Submit */}
          <div className="sm:col-span-2 flex justify-center mt-4">
            <button
              type="submit"
              disabled={loading}
              className={`bg-gradient-to-r from-[#021138] via-[#0A2C70] to-[#1778F2]
              hover:from-[#010B2E] hover:via-[#0A2C70] hover:to-[#1C4BF2]
              text-white px-10 py-3 rounded-lg text-lg font-semibold shadow-lg
              hover:shadow-[0_0_15px_rgba(23,120,242,0.6)] transition-all duration-300
              ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {loading ? "Submitting..." : "Register Now"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
