import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FiPackage } from "react-icons/fi"; // Added icon

export default function MyProducts() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const vendorId = localStorage.getItem("vendorId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8082/api/vendor/${vendorId}/products`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setProducts(res.data);
    } catch (error) {
      console.error("Error fetching products", error);
    }
  };

  const handleDelete = async (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(
          `http://localhost:8082/api/products/${productId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setProducts(products.filter((p) => p.id !== productId));
      } catch (error) {
        console.error("Error deleting product", error);
      }
    }
  };

  // Badge styling helper
  const getTypeBadge = (type) => {
    const colors = {
      fertilizer: "bg-green-100 text-green-800",
      pesticide: "bg-red-100 text-red-800",
      seed: "bg-yellow-100 text-yellow-800",
      organic: "bg-purple-100 text-purple-800",
      sensor: "bg-blue-100 text-blue-800",
    };
    return (
      <span
        className={`px-3 py-1 text-xs font-semibold rounded-full ${
          colors[type] || "bg-gray-100 text-gray-800"
        }`}
      >
        {type || "N/A"}
      </span>
    );
  };

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h2 className="text-3xl font-bold text-emerald-700">My Products</h2>
        <button
          onClick={() => navigate("/vendor/add-product")}
          className="mt-3 sm:mt-0 bg-emerald-600 hover:bg-green-600 transition-colors text-white px-4 py-2 rounded-lg shadow"
        >
          + Add Product
        </button>
      </div>

      {/* Total Products Card */}
      <div className="bg-emerald-100 text-emerald-800 px-5 py-3 rounded-lg shadow-md mb-6 inline-block border border-emerald-300">
        <strong>Total Products:</strong> {products.length}
      </div>

      {/* Products Table */}
      {products.length === 0 ? (
        <div className="text-center mt-10">
          <FiPackage className="mx-auto text-emerald-500 text-6xl mb-4" />
          <p className="text-gray-500 text-lg font-semibold">No products found</p>
          <p className="text-gray-400">Start by adding your first product above!</p>
        </div>
      ) : (
        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="w-full border-collapse bg-white">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="p-3 text-left">Image</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">Type</th>
                <th className="p-3 text-left">Category</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="border-t hover:bg-gray-50 transition-colors"
                >
                  <td className="p-3">
                    <img
                      src={product.imageUrl || "/placeholder.png"}
                      alt={product.name}
                      className="h-16 w-16 object-cover rounded"
                    />
                  </td>
                  <td className="p-3 font-medium">{product.name}</td>
                  <td className="p-3 text-green-600 font-semibold">
                    ₹{product.price}
                  </td>
                  <td className="p-3">{getTypeBadge(product.productType)}</td>
                  <td className="p-3">{product.category}</td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() =>
                        navigate(`/vendor/edit-product/${product.id}`)
                      }
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}