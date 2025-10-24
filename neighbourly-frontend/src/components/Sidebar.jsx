import React from "react";
import { NavLink } from "react-router-dom";

const linkClass =
  "flex items-center gap-3 px-3 py-2 rounded-xl text-sm hover:bg-white/10 transition";

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:w-64 bg-gray-900 text-white flex-col p-4 gap-2">
      <div className="text-xs uppercase tracking-widest text-gray-400 mb-2">
        Navigation
      </div>
      <NavLink to="/dashboard" end className={({isActive}) => `${linkClass} ${isActive ? "bg-white/10" : ""}`}>Overview</NavLink>
      <NavLink to="/dashboard/stt" className={({isActive}) => `${linkClass} ${isActive ? "bg-white/10" : ""}`}>Speech-to-Text</NavLink>
      <NavLink to="/dashboard/tts" className={({isActive}) => `${linkClass} ${isActive ? "bg-white/10" : ""}`}>Text-to-Speech</NavLink>
      <NavLink to="/dashboard/translate" className={({isActive}) => `${linkClass} ${isActive ? "bg-white/10" : ""}`}>Translate</NavLink>

      <div className="mt-6 text-xs uppercase tracking-widest text-gray-400 mb-2">
        Quick Links
      </div>
      <a className={linkClass} href="#" onClick={(e)=>e.preventDefault()}>Shelter</a>
      <a className={linkClass} href="#" onClick={(e)=>e.preventDefault()}>Legal Aid</a>
      <a className={linkClass} href="#" onClick={(e)=>e.preventDefault()}>Food & Health</a>

      <div className="mt-auto text-[11px] text-gray-400">
        © {new Date().getFullYear()} Neighbourly
      </div>
    </aside>
  );
}
