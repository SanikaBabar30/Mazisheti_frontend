import React from "react";
import { useNavigate } from "react-router-dom";

const Crops = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-emerald-700 mb-6">🌾 View Crop Information</h1>

      {/* Profile Section */}
      <section className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">👤 Farmer Profile</h2>
        <p className="text-gray-600">Complete your profile to get personalized crop recommendations.</p>
        <button
          onClick={() => navigate("/crop/complete-profile")}
          className="mt-4 bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
        >
          Complete Profile
        </button>
      </section>

      {/* Choose Crop Section */}
      <section className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">🌱 Choose a Crop</h2>
        <p className="text-gray-600 mb-2">Select the crop you are interested in:</p>
        <button
          onClick={() => navigate("/crop/selection")}
          className="mt-4 bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
        >
          Go to Crop Selection
        </button>
      </section>

      {/* Crop Medicines Section (NEW) */}
      <section className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">💊 Crop Medicines</h2>
        <button
          onClick={() => navigate("/crop/medicines")}
          className="mt-4 bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
        >
          View Crop Medicines
        </button>
      </section>

      {/* Go to Sell Markets Page */}
      <section className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">🏪 Crop Selling Markets</h2>
        <button
          onClick={() => navigate("/sell-markets")}
          className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
        >
          View Market Sell
        </button>
      </section>
    </div>
  );
};

export default Crops;
