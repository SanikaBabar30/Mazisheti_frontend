import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// ✅ Hardcoded images for categories (Fruits & Grains only)
const categoryImages = {
  Fruits: "/Images/Fruits.jpg",
  Grains: "/Images/Granis.jpg", 
};

const DEFAULT_IMG = "/Images/default.jpg";

const CropSelection = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [crops, setCrops] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // ✅ Fetch categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:8082/api/crop-categories", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCategories(res.data || []);
      } catch (err) {
        console.error("Error fetching categories:", err);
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
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCrops(res.data || []);
    } catch (err) {
      console.error("Error fetching crops:", err);
      if (err.response && err.response.status === 403) {
        alert("You are not authorized to view crops for this category.");
      }
    }
  };

  // ✅ Navigate to crop details
  const handleCropSelect = (crop) => {
    navigate(`/crop/${crop.id}`);
  };

  
  const getCategoryImage = (category) => {
    
    if (category.name === "Fruits" || category.name === "Grains") {
      return categoryImages[category.name] || DEFAULT_IMG;
    }
    
    if (category.imageUrl && category.imageUrl.trim() !== "") {
      if (category.imageUrl.startsWith("http")) return category.imageUrl;
      return `http://localhost:8082${category.imageUrl}`;
    }
    return DEFAULT_IMG;
  };

  
  const getCropImage = (crop) => {
    if (crop.imageUrl && crop.imageUrl.trim() !== "") {
      if (crop.imageUrl.startsWith("http")) return crop.imageUrl;
      return `http://localhost:8082${crop.imageUrl}`;
    }
    return DEFAULT_IMG;
  };

  
  const handleImgError = (e) => {
    e.currentTarget.src = DEFAULT_IMG;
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
              className="relative cursor-pointer overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
              // set a fixed height for uniform cards
              style={{ height: "190px" }}
            >
              {/* FULL BOX IMAGE */}
              <img
                src={getCategoryImage(category)}
                alt={category.name}
                onError={handleImgError}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Gradient overlay + label */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end justify-center p-4">
                <h2 className="text-2xl font-semibold text-white drop-shadow">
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
                className="relative cursor-pointer bg-white shadow-md hover:shadow-xl transition-shadow rounded-xl overflow-hidden transform hover:scale-105 duration-300"
                style={{ height: "230px" }}
              >
                {/* FULL BOX IMAGE FOR CROPS */}
                <img
                  src={getCropImage(crop)}
                  alt={crop.name}
                  onError={handleImgError}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end justify-center p-3">
                  <h3 className="text-lg font-semibold text-white drop-shadow">
                    {crop.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => setSelectedCategory(null)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-6 rounded-full shadow-md transition"
            >
              🔙 Back to Categories
            </button>
            <button
              onClick={() => navigate(-1)}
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
