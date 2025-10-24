import React, { useEffect, useState } from "react";

export default function TTS() {
  const [text, setText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [voices, setVoices] = useState([]);
  const [inputLang, setInputLang] = useState("en");
  const [outputLang, setOutputLang] = useState("ar");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadVoices = () => setVoices(window.speechSynthesis.getVoices());
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  const translateText = async () => {
    if (!text.trim()) return alert("Please enter text to translate.");
    setLoading(true);
    setTranslatedText("");

    try {
      const res = await fetch("http://127.0.0.1:5000/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: text,
          source: inputLang,
          target: outputLang,
        }),
      });

      const data = await res.json();
      if (data.translatedText) {
        setTranslatedText(data.translatedText);
        speak(data.translatedText, outputLang);
      } else {
        alert("Translation failed.");
      }
    } catch (err) {
      console.error("Error translating:", err);
      alert("Error connecting to translation service.");
    } finally {
      setLoading(false);
    }
  };

  const speak = (msg, langCode) => {
    if (!msg.trim()) return;
    const utterance = new SpeechSynthesisUtterance(msg);

    const voice =
      voices.find((v) => v.lang.toLowerCase().startsWith(langCode)) ||
      voices.find((v) => /en/i.test(v.lang)) ||
      voices[0];

    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      alert("No suitable voice found for this language.");
      return;
    }

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <div className="text-xl font-semibold">Text-to-Speech (with Translation)</div>
      <p className="text-sm text-gray-500 mt-1">
        Type any message in English or Arabic and hear it spoken in the other language.
      </p>

      {/* Language selection */}
      <div className="mt-3 flex gap-4 items-center">
        <div>
          <label className="text-sm font-medium">From:</label>
          <select
            className="border border-gray-300 rounded-lg px-2 py-1 ml-2 text-sm"
            value={inputLang}
            onChange={(e) => setInputLang(e.target.value)}
          >
            <option value="en">English</option>
            <option value="ar">Arabic</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium">To:</label>
          <select
            className="border border-gray-300 rounded-lg px-2 py-1 ml-2 text-sm"
            value={outputLang}
            onChange={(e) => setOutputLang(e.target.value)}
          >
            <option value="ar">Arabic</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>

      {/* Input text */}
      <textarea
        className="mt-4 w-full border border-gray-200 rounded-xl p-3 text-sm min-h-[100px] focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Type text here…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* Translated output */}
      {translatedText && (
        <textarea
          className="mt-3 w-full border border-gray-200 rounded-xl p-3 text-sm min-h-[100px] bg-gray-50"
          value={translatedText}
          readOnly
        />
      )}

      {/* Buttons */}
      <div className="mt-3 flex items-center gap-3">
        <button
          onClick={translateText}
          disabled={loading}
          className={`px-4 py-2 rounded-xl text-sm text-white ${
            loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Translating..." : "Translate & Speak"}
        </button>

        <button
          onClick={() => window.speechSynthesis.cancel()}
          className="text-sm px-4 py-2 rounded-xl border border-gray-300"
        >
          Stop
        </button>
      </div>
    </div>
  );
}
