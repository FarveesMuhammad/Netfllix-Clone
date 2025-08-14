import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await login(email, password);
      navigate("/home");
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div>
      <div className="absolute inset-0 bg-black opacity-60"></div>

      <div className="relative z-10 bg-black bg-opacity-75 p-12 rounded-lg w-full max-w-md text-white">
        <h1 className="text-3xl font-bold mb-6">Sign In</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            className="p-3 bg-[#333] rounded outline-none focus:bg-[#454545] transition"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            className="p-3 bg-[#333] rounded outline-none focus:bg-[#454545] transition"
          />
          <button className="bg-red-600 hover:bg-red-700 transition text-white py-3 rounded font-semibold mt-4">
            Sign In
          </button>
        </form>

        <p className="mt-4 text-gray-500 text-xs leading-tight">
          This page is protected by Google reCAPTCHA to ensure you're not a bot.
        </p>
      </div>
    </div>
  );
}
