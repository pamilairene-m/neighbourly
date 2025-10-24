import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import STT from "../components/STT";
import TTS from "../components/TTS";
import Translate from "../components/Translate";

function Overview() {
  const navigate = useNavigate();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <Card
        title="Speech-to-Text"
        desc="Speak and capture important messages or requests."
        action="Open STT"
        onClick={() => navigate("stt")}
        badge="Communicate"
      />
      <Card
        title="Text-to-Speech"
        desc="Make your phone speak your typed text clearly."
        action="Open TTS"
        onClick={() => navigate("tts")}
        badge="Accessibility"
      />
      <Card
        title="Translate"
        desc="Translate between common languages on the move."
        action="Open Translate"
        onClick={() => navigate("translate")}
        badge="Language"
      />

      <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-5">
        <div className="text-base font-semibold">Latest Notices</div>
        <ul className="mt-3 space-y-3 text-sm">
          <li className="p-3 rounded-xl border border-gray-100">Shelter availability updated for Zone B.</li>
          <li className="p-3 rounded-xl border border-gray-100">Legal clinic open daily 9am–1pm near Gate 3.</li>
          <li className="p-3 rounded-xl border border-gray-100">Food distribution 6pm at Community Center.</li>
        </ul>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <div className="text-base font-semibold">Profile</div>
        <div className="text-sm text-gray-600 mt-2">
          Keep personal info minimal. Share only what’s necessary.
        </div>
        <button className="mt-3 text-sm px-4 py-2 rounded-xl border">Edit basic details</button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4 md:p-6">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="stt" element={<STT />} />
            <Route path="tts" element={<TTS />} />
            <Route path="translate" element={<Translate />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
