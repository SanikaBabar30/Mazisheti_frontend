import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

 function AddProductForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const productType = location.state?.productType || "General"; // fallback if missing

  const [form, setForm] = useState({
    brand: "",
    productName: "",
    aboutProduct: "",
    activeIngredient: "",
    effectiveAgainst: "",
    targetCrops: "",
    dosage: "",
    benefits: "",
    packingSize: "",
    batchNumber: "",
    price: "",
    stockQuantity: "",
    releaseDate: "",
    expiryDate: "",
    available: true,
    image: null,
  });

  // handle input changes
  const handleChange = (e) => {
    const { name, value, type, files, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        type === "file" ? files[0] : type === "checkbox" ? checked : value,
    }));
  };

  // handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    // Ensure numbers are sent correctly
    const product = {
      ...form,
      category: productType,
      price: form.price ? parseFloat(form.price) : 0,
      stockQuantity: form.stockQuantity ? parseInt(form.stockQuantity) : 0,
    };

    // append JSON as blob
    formData.append(
      "product",
      new Blob([JSON.stringify(product)], { type: "application/json" })
    );

    // append image if selected
    if (form.image) {
      formData.append("image", form.image);
    }

    try {
      const res = await fetch("http://localhost:8082/api/products", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        toast.success(`${productType} product added successfully!`);

        // Reset form after success
        setForm({
          brand: "",
          productName: "",
          aboutProduct: "",
          activeIngredient: "",
          effectiveAgainst: "",
          targetCrops: "",
          dosage: "",
          benefits: "",
          packingSize: "",
          batchNumber: "",
          price: "",
          stockQuantity: "",
          releaseDate: "",
          expiryDate: "",
          available: true,
          image: null,
        });

        navigate("/admin/products");
      } else {
        const errText = await res.text();
        toast.error("Failed to add product: " + errText);
      }
    } catch (err) {
      console.error("Error submitting product:", err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md w-full max-w-lg space-y-4"
        encType="multipart/form-data"
      >
        <h3 className="text-xl font-semibold text-green-700 text-center mb-1">
          Add {productType}
        </h3>

        {/* Product Name */}
        <div>
          <label className="block text-sm font-medium text-emerald-600 mb-1">
            Product Name
          </label>
          <input
            type="text"
            name="productName"
            placeholder="Enter product name"
            value={form.productName}
            onChange={handleChange}
            required
            className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
          />
        </div>

        {/* Brand Name */}
        <div>
          <label className="block text-sm font-medium text-emerald-600 mb-1">
            Brand Name
          </label>
          <input
            type="text"
            name="brand"
            placeholder="Enter brand name"
            value={form.brand}
            onChange={handleChange}
            required
            className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
          />
        </div>

        {/* About Product */}
        <div>
          <label className="block text-sm font-medium text-emerald-600 mb-1">
            About Product
          </label>
          <textarea
            name="aboutProduct"
            placeholder="Short details about product"
            value={form.aboutProduct}
            onChange={handleChange}
            rows="2"
            className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
          />
        </div>

        {/* Active Ingredient */}
        <div>
          <label className="block text-sm font-medium text-emerald-600 mb-1">
            Active Ingredient / Composition
          </label>
          <input
            type="text"
            name="activeIngredient"
            placeholder="e.g. Dimethomorph 50% WP"
            value={form.activeIngredient}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
          />
        </div>

        {/* Effective Against */}
        <div>
          <label className="block text-sm font-medium text-emerald-600 mb-1">
            Effective Against
          </label>
          <input
            type="text"
            name="effectiveAgainst"
            placeholder="e.g. Downy mildew, Late blight"
            value={form.effectiveAgainst}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
          />
        </div>

        {/* Target Crops */}
        <div>
          <label className="block text-sm font-medium text-emerald-600 mb-1">
            Target Crops
          </label>
          <input
            type="text"
            name="targetCrops"
            placeholder="e.g. Grapes, Potato"
            value={form.targetCrops}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
          />
        </div>

        {/* Dosage */}
        <div>
          <label className="block text-sm font-medium text-emerald-600 mb-1">
            Dosage / Usage
          </label>
          <input
            type="text"
            name="dosage"
            placeholder="e.g. 4 gm per liter or 1000 gm per hectare"
            value={form.dosage}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
          />
        </div>

        {/* Benefits */}
        <div>
          <label className="block text-sm font-medium text-emerald-600 mb-1">
            Benefits / Features
          </label>
          <textarea
            name="benefits"
            placeholder="e.g. Rainfast, Quick action"
            value={form.benefits}
            onChange={handleChange}
            rows="2"
            className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
          />
        </div>

        {/* Packing Size */}
        <div>
          <label className="block text-sm font-medium text-emerald-600 mb-1">
            Packing Size
          </label>
          <input
            type="text"
            name="packingSize"
            placeholder="e.g. 1kg, 500ml"
            value={form.packingSize}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
          />
        </div>

        {/* Batch Number */}
        <div>
          <label className="block text-sm font-medium text-emerald-600 mb-1">
            Batch Number
          </label>
          <input
            type="text"
            name="batchNumber"
            placeholder="Enter batch number"
            value={form.batchNumber}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-emerald-600 mb-1">
            Price (₹)
          </label>
          <input
            type="number"
            name="price"
            placeholder="e.g. 1000"
            value={form.price}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
            className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
          />
        </div>

        {/* Stock Quantity */}
        <div>
          <label className="block text-sm font-medium text-emerald-600 mb-1">
            Stock Quantity
          </label>
          <input
            type="number"
            name="stockQuantity"
            placeholder="e.g. 200"
            value={form.stockQuantity}
            onChange={handleChange}
            min="0"
            className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
          />
        </div>

        {/* Release & Expiry Dates */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-emerald-600 mb-1">
              Release / Manufacture Date
            </label>
            <input
              type="date"
              name="releaseDate"
              value={form.releaseDate}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-emerald-600 mb-1">
              Expiry Date
            </label>
            <input
              type="date"
              name="expiryDate"
              value={form.expiryDate}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded-md focus:ring-green-400 focus:ring-2"
            />
          </div>
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium text-emerald-600 mb-1">
            Upload Product Image{" "}
            <span className="text-gray-500 text-xs">
              (e.g., product packet or label)
            </span>
          </label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="w-full"
          />
        </div>

        {/* Availability */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="available"
            checked={form.available}
            onChange={handleChange}
            className="h-4 w-4"
          />
          <label className="text-gray-700">Product Available</label>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 bg-emerald-600 text-white py-2 rounded-md hover:bg-green-700"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-md hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
export default AddProductForm;