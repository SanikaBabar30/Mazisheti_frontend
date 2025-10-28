// src/Pages/Vendor/VendorProfile.jsx
import React from "react";

const VendorInfo = () => {
  const vendor = {
    name: "Snehal Thorat",
    email: "snehal@example.com",
    mobile: "9876543210",
    shopName: "Snehal Farm Fresh",
    productType: "Vegetables",
    address: "Vishrambag, Sangli",
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-semibold mb-4">Vendor Profile</h2>
      <div className="space-y-2">
        <p><strong>Name:</strong> {vendor.name}</p>
        <p><strong>Email:</strong> {vendor.email}</p>
        <p><strong>Mobile:</strong> {vendor.mobile}</p>
        <p><strong>Shop Name:</strong> {vendor.shopName}</p>
        <p><strong>Product Type:</strong> {vendor.productType}</p>
        <p><strong>Address:</strong> {vendor.address}</p>
      </div>
    </div>
  );
};

export default VendorInfo;