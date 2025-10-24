from flask import Flask, request, jsonify, Response
from flask_cors import CORS
import pickle
import json

app = Flask(__name__)
CORS(app)

# -----------------------------
# Load ML Models
# -----------------------------
# Translation models
with open("translation_model_en_to_ar.pkl", "rb") as f:
    model_en_to_ar = pickle.load(f)

with open("translation_model_ar_to_en.pkl", "rb") as f:
    model_ar_to_en = pickle.load(f)

# Intent model (your existing model)
with open("intent_model.pkl", "rb") as f:
    intent_model = pickle.load(f)

# -----------------------------
# API Route
# -----------------------------
@app.route("/translate", methods=["POST"])
def translate():
    data = request.json
    text = data.get("text", "").strip()
    source = data.get("source", "").lower()
    target = data.get("target", "").lower()

    if not text or not source or not target:
        return jsonify({"error": "Missing required fields"}), 400

    # -----------------------------
    # Translation
    # -----------------------------
    translated_text = ""
    try:
        if source == "en" and target == "ar":
            translated_text = model_en_to_ar.predict([text])[0]
        elif source == "ar" and target == "en":
            translated_text = model_ar_to_en.predict([text])[0]
        else:
            translated_text = "Translation model not available"
    except Exception as e:
        translated_text = f"Error during translation: {str(e)}"

    # -----------------------------
    # Intent Prediction
    # -----------------------------
    predicted_intent = ""
    try:
        predicted_intent = intent_model.predict([text])[0]
    except Exception as e:
        predicted_intent = f"Error predicting intent: {str(e)}"

    # -----------------------------
    # Return Response
    # -----------------------------
    response_data = {
        "translatedText": translated_text,
        "intent": predicted_intent
    }

    return Response(
        response=json.dumps(response_data, ensure_ascii=False),
        status=200,
        mimetype="application/json"
    )

# -----------------------------
# Run App
# -----------------------------
if __name__ == "__main__":
    app.run(debug=True)
