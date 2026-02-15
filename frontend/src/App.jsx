import { useState } from "react";
import axios from "axios";

function App() {
  const [location, setLocation] = useState("");
  const [cropResult, setCropResult] = useState(null);
  const [diseaseResult, setDiseaseResult] = useState(null);

  const suggestCrop = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:5000/suggest-crop", {
        location: location,
      });
      setCropResult(res.data);
    } catch (error) {
      alert("Backend not connected. Make sure Flask is running.");
    }
  };

  const detectDisease = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:5000/detect-disease");
      setDiseaseResult(res.data);
    } catch (error) {
      alert("Backend not connected.");
    }
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>🌾 AI Crop Advisor</h1>

      <h2>Crop Suggestion</h2>
      <input
        type="text"
        placeholder="Enter Location (Tamil Nadu / Punjab)"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button onClick={suggestCrop} style={{ padding: "8px" }}>
        Suggest Crop
      </button>

      {cropResult && (
        <div style={{ marginTop: "15px" }}>
          <h3>Suggested Crop: {cropResult.suggested_crop}</h3>
          <p>Yield: {cropResult.expected_yield}</p>
        </div>
      )}

      <hr style={{ margin: "30px 0" }} />

      <h2>Disease Detection</h2>
      <button onClick={detectDisease} style={{ padding: "8px" }}>
        Detect Disease
      </button>

      {diseaseResult && (
        <div style={{ marginTop: "15px" }}>
          <h3>Disease: {diseaseResult.disease}</h3>
          <p>Solution: {diseaseResult.solution}</p>
        </div>
      )}
    </div>
  );
}

export default App;