import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FaLeaf, FaWater, FaSun, FaRegCalendarAlt, FaSnowflake
} from 'react-icons/fa';
import axios from 'axios';

const CropDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [crop, setCrop] = useState(null);
  const [seedTypes, setSeedTypes] = useState([]);

  const getAuthToken = () => localStorage.getItem('token');
  const farmerId = localStorage.getItem('farmerId'); // ✅ Get farmerId from localStorage

  // Fetch Crop details
  useEffect(() => {
    const fetchCrop = async () => {
      try {
        const token = getAuthToken();
        const res = await axios.get(`http://localhost:8082/api/crops/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCrop(res.data);
      } catch (err) {
        console.error('Failed to load crop data', err);
      }
    };
    fetchCrop();
  }, [id]);

  // Fetch Seed Types for the Crop
  useEffect(() => {
    const fetchSeedTypes = async () => {
      try {
        const token = getAuthToken();
        const res = await axios.get(`http://localhost:8082/api/seedtypes/byCrop/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSeedTypes(res.data);
      } catch (err) {
        console.error('Failed to load seed types', err);
      }
    };
    if (id) fetchSeedTypes();
  }, [id]);

  if (!crop) return <div className="text-center mt-20 text-lg">Loading crop details...</div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold text-emerald-700 text-center mb-10 drop-shadow">
        🌿 {crop.name} - Crop Details
      </h1>

      {/* Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-10">
        <div className="bg-white border-2 border-green-300 rounded-xl p-6 shadow-lg text-center">
          <FaLeaf className="text-4xl text-green-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-green-700 mb-2">Soil</h2>
          <p>{crop.soil}</p>
        </div>

        <div className="bg-white border-2 border-yellow-300 rounded-xl p-6 shadow-lg text-center">
          <FaWater className="text-4xl text-yellow-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-yellow-700 mb-2">Nutrients</h2>
          <p>{crop.nutrients}</p>
        </div>

        <div className="bg-white border-2 border-blue-300 rounded-xl p-6 shadow-lg text-center">
          <FaRegCalendarAlt className="text-4xl text-blue-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-blue-700 mb-2">Season</h2>
          <p>{crop.season}</p>
        </div>

        <div className="bg-white border-2 border-orange-300 rounded-xl p-6 shadow-lg text-center">
          <FaSun className="text-4xl text-orange-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-orange-700 mb-2">Climate</h2>
          <p>{crop.climate}</p>
        </div>

        <div className="bg-white border-2 border-cyan-300 rounded-xl p-6 shadow-lg text-center">
          <FaSnowflake className="text-4xl text-cyan-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-cyan-700 mb-2">Snowing Season</h2>
          <p>{crop.snowingSeason}</p>
        </div>
      </div>

      {/* Seed Types List */}
      <div className="mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-center">Available Seed Types</h2>
        {seedTypes.length === 0 ? (
          <p className="text-center text-gray-600">No seed types found for this crop.</p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {seedTypes.map(seed => (
              <li key={seed.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
                <h3 className="font-bold text-lg text-emerald-700 mb-1">{seed.name}</h3>
                <p><strong>Type:</strong> {seed.type}</p>
                <p><strong>Seeds Per Acre:</strong> {seed.seedsPerAcre}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="text-center mt-8">
        <button
          onClick={() =>
            navigate(`/seed-calculator`, {
              state: {
                cropId: crop.id,
                cropName: crop.name,
              },
            })
          }
          className="bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-full font-medium text-lg shadow-md transition"
        >
          🌱 Open Seed Calculator
        </button>

        <button
          onClick={() => navigate('/crop/selection')}
          className="ml-6 text-emerald-600 hover:underline font-medium"
        >
          ← Back to Crops
        </button>
      </div>
    </div>
  );
};

export default CropDetails;
