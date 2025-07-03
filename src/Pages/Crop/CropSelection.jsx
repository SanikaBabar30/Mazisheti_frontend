import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const categoryImages = {
  Fruits: "/Images/Fruits.jpg",
  Grains: "/Images/Granis.jpg",
  // Add more categories if needed
};

const CropSelection = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [crops, setCrops] = useState([]);
  const navigate = useNavigate();

  // Get the token from localStorage (adjust according to your auth logic)
  const token = localStorage.getItem("token");

  // ✅ Fetch categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:8082/api/categories", {
          headers: {
            Authorization: `Bearer ${token}`, // Attach token if available
          },
        });
        setCategories(res.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
        // Handle Unauthorized Access (403) or other errors
        if (err.response && err.response.status === 403) {
          alert("You are not authorized to view this content.");
        }
      }
    };
    fetchCategories();
  }, [token]);

  // ✅ Fetch crops for selected category
  const handleCategorySelect = async (category) => {
    setSelectedCategory(category);
    try {
      const res = await axios.get(
        `http://localhost:8082/api/crops/FethchCropsByCategoryId/${category.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`, // Attach token if available
          },
        }
      );
      setCrops(res.data);
    } catch (err) {
      console.error("Error fetching crops:", err);
      if (err.response && err.response.status === 403) {
        alert("You are not authorized to view crops for this category.");
      }
    }
  };

  // ✅ Navigate to crop details
  const handleCropSelect = (crop) => {
    navigate(`/crop/${crop.id}`); // Navigate to the selected crop's details page
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-center text-emerald-600 mb-12 drop-shadow">
        🌱 Choose Your Crop
      </h1>

      {/* Category Selection */}
      {!selectedCategory && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleCategorySelect(category)}
              className="cursor-pointer group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <img
                src={categoryImages[category.name] || "/Images/default.jpg"}
                alt={category.name}
                className="w-full h-64 object-cover rounded-2xl brightness-90 group-hover:brightness-100"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <h2 className="text-2xl font-semibold text-white text-center">
                  {category.name}
                </h2>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Crop Selection */}
      {selectedCategory && (
        <>
          <h2 className="text-3xl font-semibold text-center text-emerald-700 mt-10 mb-8">
            Select a {selectedCategory.name}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
            {crops.map((crop) => (
              <div
                key={crop.id}
                onClick={() => handleCropSelect(crop)}
                className="cursor-pointer bg-white shadow-md hover:shadow-xl transition-shadow rounded-xl overflow-hidden transform hover:scale-105 duration-300"
              >
                <img
                  src={crop.imageUrl}
                  alt={crop.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold text-emerald-700">
                    {crop.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={() => setSelectedCategory(null)} // Reset the selected category to go back
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-6 rounded-full shadow-md transition"
            >
              🔙 Back to Categories
            </button>
            {/* Optionally add a "Go Back" button */}
            <button
              onClick={() => navigate(-1)} // Go back to the previous page in the browser history
              className="ml-4 bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-6 rounded-full shadow-md transition"
            >
              🔙 Go Back
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CropSelection;
