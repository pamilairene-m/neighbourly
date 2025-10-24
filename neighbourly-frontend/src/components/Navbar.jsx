import React from "react";
import { useAuth } from "../auth";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="w-full bg-white border-b border-gray-200 px-4 md:px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-3">
       <div className="absolute bottom-0 right-0 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
  <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" className="w-4 h-4">
    <path d="M22.54 10.67l-2.54 2.54-3.12-3.12-1.41 1.41 3.12 3.12-2.54 2.54c-.39.39-1.02.39-1.41 0l-5.12-5.12a.996.996 0 011.41-1.41L14.12 14l2.54-2.54c.39-.39 1.02-.39 1.41 0l2.54 2.54 1.41-1.41-2.54-2.54a3.978 3.978 0 00-5.65 0l-1.12 1.12-2.12-2.12a5.978 5.978 0 018.48 0l2.54 2.54z" />
  </svg>
</div>

        <div className="text-lg font-semibold">Neighbourly</div>
      </div>

      <div className="flex items-center gap-3">
        <input
          className="hidden md:block w-56 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Search resources..."
        />
        {user && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">Hi, {user.name}</span>
            <button
              onClick={() => { logout(); navigate("/"); }}
              className="text-sm bg-gray-900 text-white px-3 py-2 rounded-xl hover:opacity-90"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
