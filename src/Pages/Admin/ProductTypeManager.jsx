import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ProductTypeManager() {
  const [productTypes, setProductTypes] = useState([]);
  const [newType, setNewType] = useState("");
  const [newImage, setNewImage] = useState(null);
  const [newImagePreview, setNewImagePreview] = useState(null);
  const [editTypeId, setEditTypeId] = useState(null);
  const [editTypeName, setEditTypeName] = useState("");
  const [editImage, setEditImage] = useState(null);
  const [editImagePreview, setEditImagePreview] = useState(null);

  const token = localStorage.getItem("token");

  const fetchProductTypes = async () => {
    try {
      const res = await axios.get("http://localhost:8082/api/admin/product-types", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProductTypes(res.data);
    } catch (error) {
      console.error("Error fetching product types:", error);
    }
  };

  useEffect(() => {
    fetchProductTypes();
  }, []);

  const handleAdd = async () => {
    if (!newType.trim()) {
      toast.error("Please enter a product type name");
      return;
    }
    if (!newImage) {
      toast.error("Please select an image");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", newType);
      formData.append("image", newImage);

      await axios.post("http://localhost:8082/api/admin/product-types", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Product type added successfully");
      setNewType("");
      setNewImage(null);
      setNewImagePreview(null);
      fetchProductTypes();
    } catch (error) {
      toast.error("Error adding product type");
    }
  };

  const handleEdit = async (id) => {
    if (!editTypeName.trim()) {
      toast.error("Please enter a product type name");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", editTypeName);
      if (editImage) {
        formData.append("image", editImage);
      }

      await axios.put(`http://localhost:8082/api/admin/product-types/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Product type updated successfully");
      setEditTypeId(null);
      setEditTypeName("");
      setEditImage(null);
      setEditImagePreview(null);
      fetchProductTypes();
    } catch (error) {
      toast.error("Error updating product type");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product type?")) return;
    try {
      await axios.delete(`http://localhost:8082/api/admin/product-types/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Product type deleted successfully");
      fetchProductTypes();
    } catch (error) {
      toast.error("Error deleting product type");
    }
  };

  return (
    <div className="bg-green-50 min-h-screen flex flex-col items-center p-6">
      <ToastContainer />
      <h2 className="text-3xl font-bold text-center mb-8 text-green-700">📦 Manage Product Types</h2>

      {/* Add Product Type */}
      <div className="bg-white p-6 rounded-lg shadow-lg mb-8 w-full max-w-6xl">
        <h3 className="text-xl font-semibold text-green-600 mb-4">➕ Add New Product Type</h3>
        <form className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Enter product type name"
            value={newType}
            onChange={(e) => setNewType(e.target.value)}
            className="border border-gray-300 p-2 rounded"
            required
          />
          <input
            type="file"
            onChange={(e) => {
              const file = e.target.files[0];
              setNewImage(file);
              setNewImagePreview(file ? URL.createObjectURL(file) : null);
            }}
            className="border border-gray-300 p-2 rounded"
            required
          />
          {newImagePreview && (
            <img
              src={newImagePreview}
              alt="Preview"
              className="w-16 h-16 object-cover rounded border col-span-2"
            />
          )}
          <button
            type="button"
            onClick={handleAdd}
            className="col-span-2 bg-emerald-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Add Product Type
          </button>
        </form>
      </div>

      {/* Product Types Table */}
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-6xl">
        <h3 className="text-xl font-semibold text-green-600 mb-4">📋 Product Types List</h3>
        <table className="w-full table-auto text-left border-collapse">
          <thead>
            <tr className="bg-emerald-600 text-white">
              <th className="p-3">Image</th>
              <th className="p-3">Product Type</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {productTypes.map((type) => (
              <tr key={type.id} className="border-b hover:bg-gray-100">
                <td className="p-3 text-center">
                  {editTypeId === type.id && editImagePreview ? (
                    <img
                      src={editImagePreview}
                      alt="Edit Preview"
                      className="w-12 h-12 object-cover rounded"
                    />
                  ) : type.imageUrl ? (
                    <img
                      src={type.imageUrl} // Dynamically use the image URL from the backend response
                      alt={type.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                  ) : (
                    <span className="text-gray-500">No image</span>
                  )}
                </td>

                <td className="p-3">
                  {editTypeId === type.id ? (
                    <input
                      type="text"
                      value={editTypeName}
                      onChange={(e) => setEditTypeName(e.target.value)}
                      className="border border-gray-300 p-2 rounded"
                    />
                  ) : (
                    <span>{type.name}</span>
                  )}
                </td>
                <td className="p-3 space-x-2">
                  {editTypeId === type.id ? (
                    <>
                      <input
                        type="file"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          setEditImage(file);
                          setEditImagePreview(file ? URL.createObjectURL(file) : null);
                        }}
                        className="mb-2"
                      />
                      <button
                        onClick={() => handleEdit(type.id)}
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setEditTypeId(null);
                          setEditImage(null);
                          setEditImagePreview(null);
                        }}
                        className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          setEditTypeId(type.id);
                          setEditTypeName(type.name);
                        }}
                        className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(type.id)}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}