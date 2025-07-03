import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ManagerCrop = () => {
  const [crop, setCrop] = useState({
    name: "",
    soil: "",
    nutrients: "",
    climate: "",
    season: "",
    snowingSeason: "",
    category: "",
  });

  const [selectedCropName, setSelectedCropName] = useState(""); // For Crop Stages upload dropdown

  const [categories] = useState([
    { id: 1, name: "Grains" },
    { id: 2, name: "Fruits" },
  ]);

  const [crops, setCrops] = useState([]);
  const [file, setFile] = useState(null); // for crop image
  const [seedFile, setSeedFile] = useState(null);
  const [stageFile, setStageFile] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      toast.error("Authorization token is missing. Please log in again.");
    } else {
      fetchCrops();
    }
  }, [token]);

  const fetchCrops = async () => {
    try {
      const res = await axios.get("http://localhost:8082/api/crops", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCrops(res.data);
    } catch (err) {
      toast.error("Failed to fetch crops");
    }
  };

  const handleCropChange = (e) => {
    setCrop({ ...crop, [e.target.name]: e.target.value });
  };

  const handleCropSubmit = async (e) => {
    e.preventDefault();
    if (!token) return toast.error("Missing token. Cannot submit.");

    try {
      const formData = new FormData();
      formData.append("name", crop.name);
      formData.append("soil", crop.soil);
      formData.append("nutrients", crop.nutrients);
      formData.append("climate", crop.climate);
      formData.append("season", crop.season);
      formData.append("snowingSeason", crop.snowingSeason);
      formData.append("category.id", crop.category); // Ensure backend expects this nested key

      if (file) formData.append("image", file);

      await axios.post("http://localhost:8082/api/crops", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Crop added successfully");

      // Reset form
      setCrop({
        name: "",
        soil: "",
        nutrients: "",
        climate: "",
        season: "",
        snowingSeason: "",
        category: "",
      });
      setFile(null);
      await fetchCrops();
    } catch (err) {
      toast.error("Error saving crop");
    }
  };

  const handleSeedUpload = async () => {
    if (!token || !seedFile) {
      return toast.error("Missing token or file.");
    }

    const formData = new FormData();
    formData.append("file", seedFile);

    try {
      const res = await axios.post("http://localhost:8082/api/seedtypes/upload", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success(res.data.message || "Seed Types uploaded successfully.");
    } catch {
      toast.error("Failed to upload Seed Types.");
    }
  };

  const handleStageUpload = async () => {
    if (!token || !stageFile || !selectedCropName) {
      return toast.error("Missing token, crop selection, or file.");
    }

    const formData = new FormData();
    formData.append("file", stageFile);
    formData.append("cropName", selectedCropName);

    try {
      const res = await axios.post("http://localhost:8082/api/crop-stage/upload", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success(res.data.message || "Crop Stages uploaded successfully.");
    } catch {
      toast.error("Failed to upload Crop Stages.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-green-50 min-h-screen">
      <ToastContainer />
      <h1 className="text-3xl font-bold text-green-700 mb-6">🌿 Crop & Seed Management</h1>

      {/* Crop Form */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold mb-4 text-green-600">➕ Add New Crop</h2>
        <form onSubmit={handleCropSubmit} className="grid grid-cols-2 gap-4">
          <select
            name="category"
            value={crop.category}
            onChange={handleCropChange}
            className="border border-gray-300 p-2 rounded"
            required
          >
            <option value="">Select Category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          {["name", "soil", "nutrients", "climate", "season", "snowingSeason"].map((field) => (
            <input
              key={field}
              name={field}
              placeholder={field}
              value={crop[field]}
              onChange={handleCropChange}
              required
              className="border border-gray-300 p-2 rounded"
            />
          ))}

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="col-span-2 p-2 border border-gray-300 rounded"
          />

          <button
            type="submit"
            className="col-span-2 bg-green-600 hover:bg-green-700 text-white py-2 rounded mt-2"
          >
            Save Crop
          </button>
        </form>
      </div>

      {/* Seed Upload */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold mb-4 text-green-600">📤 Upload Seed Types (Excel)</h2>
        <input
          type="file"
          accept=".xlsx"
          onChange={(e) => setSeedFile(e.target.files[0])}
          className="mb-4 block w-full border border-gray-300 p-2 rounded"
        />
        <button
          onClick={handleSeedUpload}
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
        >
          Upload Seed Types
        </button>
      </div>

      {/* Stage Upload */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold mb-4 text-green-600">📤 Upload Crop Stages (Excel)</h2>

        {/* Dropdown for selecting crop name */}
        <select
          value={selectedCropName}
          onChange={(e) => setSelectedCropName(e.target.value)}
          className="mb-4 block w-full border border-gray-300 p-2 rounded"
          required
        >
          <option value="">Select Crop Name</option>
          {crops.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="file"
          accept=".xlsx"
          onChange={(e) => setStageFile(e.target.files[0])}
          className="mb-4 block w-full border border-gray-300 p-2 rounded"
          required
        />
        <button
          onClick={handleStageUpload}
          className="bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded"
        >
          Upload Crop Stages
        </button>
      </div>

      {/* Crop List */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4 text-green-600">🌾 Crops by Category</h2>
        {categories.map((cat) => (
          <div key={cat.id} className="mb-6">
            <h3 className="text-lg font-bold text-gray-700 mb-2">🗂 {cat.name}</h3>
            <ul className="space-y-2">
              {crops
                .filter((c) => Number(c.category?.id) === cat.id)
                .map((cropItem, index) => (
                  <li key={index} className="bg-green-100 p-3 rounded">
                    <strong>{cropItem.name}</strong> | Soil: {cropItem.soil} | Season: {cropItem.season} |{" "}
                    {cropItem.imageUrl ? (
                      <a href={cropItem.imageUrl} target="_blank" rel="noopener noreferrer">
                        View Image
                      </a>
                    ) : (
                      "No Image"
                    )}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManagerCrop;
