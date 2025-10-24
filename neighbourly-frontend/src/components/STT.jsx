import React, { useEffect, useRef, useState } from "react";

export default function STT() {
  const [recording, setRecording] = useState(false);
  const [text, setText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("ar");
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.interimResults = true;
      rec.continuous = true;
      rec.onresult = (e) => {
        let t = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          t += e.results[i][0].transcript;
        }
        setText(t);
      };
      recognitionRef.current = rec;
    }
  }, []);

  const start = () => {
    if (!recognitionRef.current) {
      alert("Speech Recognition not supported in this browser.");
      return;
    }

    recognitionRef.current.lang = sourceLang === "ar" ? "ar-SA" : "en-US";
    recognitionRef.current.start();
    setRecording(true);
    setText("");
    setTranslatedText("");
  };

  const stop = async () => {
    recognitionRef.current && recognitionRef.current.stop();
    setRecording(false);

    if (text.trim()) {
      try {
        const response = await fetch("http://127.0.0.1:5000/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text,
            source: sourceLang,
            target: targetLang,
          }),
        });
        const data = await response.json();
        setTranslatedText(data.translatedText || "Translation unavailable");
      } catch (err) {
        console.error(err);
        setTranslatedText("Error connecting to translation API");
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <div className="text-xl font-semibold">Speech-to-Text Translator</div>
      <p className="text-sm text-gray-500 mt-1">
        Speak in English or Arabic — the app will recognize your speech and translate it.
      </p>

      {/* Language selection */}
      <div className="flex gap-3 mt-3">
        <div>
          <label className="text-sm font-medium">From:</label>
          <select
            className="border rounded-lg px-2 py-1 ml-2"
            value={sourceLang}
            onChange={(e) => setSourceLang(e.target.value)}
          >
            <option value="en">English</option>
            <option value="ar">Arabic</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">To:</label>
          <select
            className="border rounded-lg px-2 py-1 ml-2"
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
          >
            <option value="ar">Arabic</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>

      {/* Recording controls */}
      <div className="mt-4 flex items-center gap-3">
        {!recording ? (
          <button
            onClick={start}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm"
          >
            Start Recording
          </button>
        ) : (
          <button
            onClick={stop}
            className="bg-red-600 text-white px-4 py-2 rounded-xl text-sm"
          >
            Stop
          </button>
        )}
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            recording ? "bg-red-50 text-red-700" : "bg-gray-100 text-gray-600"
          }`}
        >
          {recording ? "Recording…" : "Idle"}
        </span>
      </div>

      {/* Transcription */}
      <textarea
        className="mt-4 w-full border border-gray-200 rounded-xl p-3 text-sm min-h-[120px] focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={text}
        placeholder="Your speech will appear here..."
        onChange={(e) => setText(e.target.value)}
      />

      {/* Translation */}
      <textarea
        className="mt-3 w-full border border-gray-200 rounded-xl p-3 text-sm min-h-[120px] bg-gray-50 focus:outline-none"
        value={translatedText}
        placeholder="Translated text will appear here..."
        readOnly
      />
    </div>
  );
}
