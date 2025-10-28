import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaPlus, FaMinus, FaMountain, FaSeedling } from "react-icons/fa";
import { useLocation, useParams } from "react-router-dom";

const SeedCalculator = () => {
  const location = useLocation();
  const { cropId: stateCropId, cropName: stateCropName } = location.state || {};
  const { id: urlCropId } = useParams(); // get cropId from URL
  const cropId = stateCropId || urlCropId; // prefer state, fallback to URL param
  const cropName = stateCropName || "N/A";

  const [landSize, setLandSize] = useState(1);
  const [seedRequired, setSeedRequired] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const calculateSeeds = async () => {
    if (!cropId) {
      setError("Crop ID missing!");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await axios.get(
        "http://localhost:8082/api/seed-calculator/calculate",
        {
          params: { cropId, landSize },
        }
      );

      console.log("API Response:", res.data); // debugging

      const seedValue =
        res.data.seedRequired ?? res.data.result ?? res.data.data ?? res.data ?? null;

      if (seedValue !== null) {
        setSeedRequired(seedValue);
      } else {
        setError("No seed data received from server");
      }
    } catch (err) {
      console.error("Calculation failed:", err);
      setError("Failed to calculate seeds. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    calculateSeeds();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [landSize, cropId]);

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-emerald-700 text-center mb-8">
        🌾 Seed Calculator
      </h1>

      <div className="bg-white rounded-lg shadow-md border p-6 text-center">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Crop: {cropName}
        </h2>

        {/* Land size input */}
        <div className="flex items-center justify-center space-x-4 mt-4 mb-6">
          <button
            onClick={() => setLandSize((prev) => Math.max(1, prev - 1))}
            className="p-2 bg-gray-200 hover:bg-gray-300 rounded-full"
          >
            <FaMinus />
          </button>

          <div className="flex items-center space-x-2">
            <FaMountain className="text-2xl text-emerald-600" />
            <input
              type="number"
              min="1"
              value={landSize}
              onChange={(e) =>
                setLandSize(Math.max(1, Number(e.target.value)))
              }
              className="border-2 border-gray-300 p-2 rounded-md w-24 text-center"
            />
          </div>

          <button
            onClick={() => setLandSize((prev) => prev + 1)}
            className="p-2 bg-gray-200 hover:bg-gray-300 rounded-full"
          >
            <FaPlus />
          </button>
        </div>

        {/* Display result */}
        {loading ? (
          <p className="text-gray-500">Calculating...</p>
        ) : error ? (
          <p className="text-red-500 font-medium">{error}</p>
        ) : seedRequired !== null ? (
          <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-md">
            <p className="text-blue-800 font-medium">
              <FaSeedling className="inline mr-2 text-green-600" />
              You will need approximately{" "}
              <strong>{seedRequired.toFixed(2)} kg</strong> of seeds for{" "}
              <strong>{landSize}</strong> acre(s).
            </p>
          </div>
        ) : (
          <p className="text-gray-500">Enter land size to calculate seeds.</p>
        )}
      </div>
    </div>
  );
};

export default SeedCalculator;
