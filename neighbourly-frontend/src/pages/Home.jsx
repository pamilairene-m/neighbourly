import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <nav className="h-16 px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="absolute bottom-0 right-0 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
  <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" className="w-4 h-4">
    <path d="M22.54 10.67l-2.54 2.54-3.12-3.12-1.41 1.41 3.12 3.12-2.54 2.54c-.39.39-1.02.39-1.41 0l-5.12-5.12a.996.996 0 011.41-1.41L14.12 14l2.54-2.54c.39-.39 1.02-.39 1.41 0l2.54 2.54 1.41-1.41-2.54-2.54a3.978 3.978 0 00-5.65 0l-1.12 1.12-2.12-2.12a5.978 5.978 0 018.48 0l2.54 2.54z" />
  </svg>
</div>

          <div className="font-semibold">Neighbourly</div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm px-4 py-2 rounded-xl border">Login</Link>
          <Link to="/signup" className="text-sm px-4 py-2 rounded-xl bg-gray-900 text-white">Sign up</Link>
        </div>
      </nav>

      <div className="px-4 md:px-8 py-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Support & communication tools for people on the move.
          </h1>
          <p className="mt-4 text-gray-600">
            Neighbourly helps displaced people find assistance and communicate fast:
            voice-to-text, text-to-voice, and instant translation—plus a simple dashboard to
            access resources.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Link to="/signup" className="px-5 py-3 rounded-xl bg-blue-600 text-white text-sm">Get Started</Link>
            <Link to="/login" className="px-5 py-3 rounded-xl border text-sm">I already have an account</Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="text-sm text-gray-500 mb-3">Preview</div>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-blue-50 rounded-xl p-4">
              <div className="font-semibold">STT</div>
              <div className="text-xs text-blue-700 mt-1">Speak to record</div>
            </div>
            <div className="bg-green-50 rounded-xl p-4">
              <div className="font-semibold">TTS</div>
              <div className="text-xs text-green-700 mt-1">Play your text</div>
            </div>
            <div className="bg-purple-50 rounded-xl p-4">
              <div className="font-semibold">Translate</div>
              <div className="text-xs text-purple-700 mt-1">Bridge languages</div>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-500">
            Designed with dignity, privacy, and simplicity.
          </div>
        </div>
      </div>
    </div>
  );
}
