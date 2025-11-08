import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function AdminDashboard() {
  const [status, setStatus] = useState("pending");
  const [providers, setProviders] = useState([]);

  const token = localStorage.getItem("adminToken");
  const headers = { Authorization: `Bearer ${token}` };

  async function load() {
    try {
      const { data } = await axios.get(`${API}/api/admin/providers?status=${status}`, { headers });
      setProviders(data);
    } catch (e) {
      if (e.response?.status === 401) alert("Please login again as admin.");
    }
  }

  useEffect(() => {
    load();
  }, [status]);

  async function verify(id) {
    await axios.patch(`${API}/api/admin/providers/${id}/verify`, {}, { headers });
    load();
  }

  async function reject(id) {
    await axios.patch(`${API}/api/admin/providers/${id}/reject`, {}, { headers });
    load();
  }

  return (
    <section className="min-h-screen py-10 px-6 bg-[#F7FAFF]">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-[#021138] mb-6">
          Admin • Providers
        </h1>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {["pending", "verified", "rejected"].map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`px-4 py-2 rounded-lg border font-medium transition-all duration-200 ${
                status === s
                  ? "bg-[#0A2C70] text-white"
                  : "bg-white text-[#0A2C70] border-[#0A2C70]"
              }`}
            >
              {s[0].toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {providers.map((p) => (
            <div
              key={p._id}
              className="bg-white rounded-2xl shadow-md border border-gray-200 p-5 flex flex-col"
            >
              {/* Top: Headshot + Name */}
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={`${API}/${p.headshot}`}
                  alt="Headshot"
                  onError={(e) => {
                    e.currentTarget.src = "https://via.placeholder.com/64";
                  }}
                  className="w-16 h-16 object-cover rounded-full border border-gray-300"
                />
                <div>
                  <h2 className="text-lg font-bold text-gray-900 leading-tight">
                    {p.fullName || "Unnamed"}
                  </h2>
                  <p className="text-sm text-gray-600">
                    📧 {p.email || "No email"}
                  </p>
                  <p className="text-sm text-gray-600">
                    📞 {p.phone || "No phone"}
                  </p>
                </div>
              </div>

              {/* Info */}
              <div className="text-sm text-gray-800 mb-2">
                <strong>Experience:</strong> {p.experience || 0} yrs
              </div>
              <div className="text-sm text-gray-800 mb-3">
                <strong>Skills:</strong>{" "}
                {p.skills?.length ? p.skills.join(", ") : "Not specified"}
              </div>

              {/* Citizenship Images */}
              <div className="flex justify-between gap-2 mb-4">
                {p.citizenshipFront && (
                  <img
                    src={`${API}/${p.citizenshipFront}`}
                    alt="Front"
                    className="w-1/2 h-28 object-cover rounded-lg border border-gray-300"
                  />
                )}
                {p.citizenshipBack && (
                  <img
                    src={`${API}/${p.citizenshipBack}`}
                    alt="Back"
                    className="w-1/2 h-28 object-cover rounded-lg border border-gray-300"
                  />
                )}
              </div>

              {/* Action Buttons */}
              {status === "pending" ? (
                <div className="flex gap-3 mt-auto">
                  <button
                    onClick={() => verify(p._id)}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg shadow transition"
                  >
                    Verify
                  </button>
                  <button
                    onClick={() => reject(p._id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg shadow transition"
                  >
                    Reject
                  </button>
                </div>
              ) : (
                <div className="text-xs text-gray-500 mt-2">
                  Status: {p.status}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
