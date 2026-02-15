from flask import Flask, request, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

crop_data = {
    "Tamil Nadu": ["Rice", "Sugarcane", "Banana"],
    "Karnataka": ["Ragi", "Maize", "Cotton"],
    "Punjab": ["Wheat", "Rice", "Mustard"]
}

disease_solutions = {
    "Leaf Spot": "Use Mancozeb fungicide spray.",
    "Powdery Mildew": "Apply Sulfur-based fungicide.",
    "Healthy": "No disease detected."
}

@app.route("/suggest-crop", methods=["POST"])
def suggest_crop():
    data = request.json
    location = data.get("location")

    crops = crop_data.get(location, ["Rice"])
    high_yield_crop = random.choice(crops)

    return jsonify({
        "suggested_crop": high_yield_crop,
        "expected_yield": "High Yield"
    })

@app.route("/detect-disease", methods=["POST"])
def detect_disease():
    disease = random.choice(list(disease_solutions.keys()))
    solution = disease_solutions[disease]

    return jsonify({
        "disease": disease,
        "solution": solution
    })

if __name__ == "__main__":
    app.run(debug=True)