import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const { data } = await axios.post("http://localhost:5000/api/admin/login", {
        email,
        password,
      });
      localStorage.setItem("adminToken", data.token);
      navigate("/admin/dashboard");
    } catch (e) {
      alert("Invalid admin credentials.");
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-6 bg-gradient-to-br from-[#041739] via-[#0A2F70] to-[#133E97]">
      <form onSubmit={handleSubmit} className="bg-white/95 rounded-2xl p-8 shadow-2xl w-full max-w-md">
        <h1 className="text-2xl font-bold text-[#021138] mb-6">Admin Login</h1>
        <label className="block text-sm font-semibold mb-1 text-[#021138]">Email</label>
        <input className="w-full border border-[#C8D6FF] rounded-lg px-4 py-2 mb-4" value={email} onChange={e=>setEmail(e.target.value)} />

        <label className="block text-sm font-semibold mb-1 text-[#021138]">Password</label>
        <input type="password" className="w-full border border-[#C8D6FF] rounded-lg px-4 py-2 mb-6" value={password} onChange={e=>setPassword(e.target.value)} />

        <button className="w-full bg-[#0A2C70] text-white px-4 py-2 rounded-lg font-semibold">Login</button>
      </form>
    </section>
  );
}
