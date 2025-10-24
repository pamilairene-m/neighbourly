import React, { useState } from "react";
import axios from "axios";

export default function Translate() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [predictedIntent, setPredictedIntent] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("ar");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle translation request
  const handleTranslate = async () => {
    if (!inputText) return;
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("http://127.0.0.1:5000/translate", {
        text: inputText,
        source: sourceLang,
        target: targetLang,
      });

      console.log("Response:", res.data);

      setTranslatedText(res.data.translatedText);
      setPredictedIntent(res.data.intent);
    } catch (err) {
      console.error(err);
      setError("Translation failed. Check console for details.");
    }
    setLoading(false);
  };

  // Swap source and target languages
  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setTranslatedText("");
    setPredictedIntent("");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🌍 English ↔ Arabic Translator with Intent Detection</h2>

      {/* Language Selector */}
      <div>
        <select value={sourceLang} onChange={(e) => setSourceLang(e.target.value)}>
          <option value="en">English</option>
          <option value="ar">Arabic</option>
        </select>
        <button onClick={swapLanguages} style={{ margin: "0 10px" }}>🔄 Swap</button>
        <select value={targetLang} onChange={(e) => setTargetLang(e.target.value)}>
          <option value="ar">Arabic</option>
          <option value="en">English</option>
        </select>
      </div>

      {/* Input Text */}
      <textarea
        rows="4"
        cols="50"
        placeholder="Enter text..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        style={{ display: "block", margin: "10px 0", width: "100%" }}
      />

      {/* Translate Button */}
      <button onClick={handleTranslate} disabled={loading}>
        {loading ? "Translating..." : "Translate"}
      </button>

      {/* Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Output Translation */}
      <h3>Translation:</h3>
      <textarea
        rows="4"
        cols="50"
        value={translatedText}
        readOnly
        style={{
          width: "100%",
          direction: targetLang === "ar" ? "rtl" : "ltr",
          textAlign: targetLang === "ar" ? "right" : "left",
        }}
      />

      {/* Display Predicted Intent */}
      <h3>Predicted Intent:</h3>
      <input
        type="text"
        value={predictedIntent}
        readOnly
        style={{ width: "100%", marginBottom: "20px" }}
      />
    </div>
  );
}
