import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    // mock create then login
    login({ name: name || "User", email });
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center px-4">
      <form onSubmit={submit} className="w-full max-w-md bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <div className="absolute bottom-0 right-0 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
  <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" className="w-4 h-4">
    <path d="M22.54 10.67l-2.54 2.54-3.12-3.12-1.41 1.41 3.12 3.12-2.54 2.54c-.39.39-1.02.39-1.41 0l-5.12-5.12a.996.996 0 011.41-1.41L14.12 14l2.54-2.54c.39-.39 1.02-.39 1.41 0l2.54 2.54 1.41-1.41-2.54-2.54a3.978 3.978 0 00-5.65 0l-1.12 1.12-2.12-2.12a5.978 5.978 0 018.48 0l2.54 2.54z" />
  </svg>
</div>

          <div className="font-semibold">Neighbourly</div>
        </div>

        <h2 className="text-xl font-semibold">Create your account</h2>
        <p className="text-sm text-gray-500 mt-1">Join to access language and help tools.</p>

        <div className="mt-5 grid gap-3">
          <input
            value={name}
            onChange={(e)=>setName(e.target.value)}
            placeholder="Full name"
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            placeholder="Email"
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            placeholder="Password"
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button type="submit" className="bg-blue-600 text-white rounded-xl px-4 py-2 text-sm">
            Create account
          </button>
        </div>

        <div className="text-sm mt-4">
          Already have an account? <Link className="text-blue-600" to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
}
