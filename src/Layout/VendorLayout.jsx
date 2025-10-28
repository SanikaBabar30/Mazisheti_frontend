// src/Layout/VendorLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import VendorHeader from "../Components/Header/VendorHeader";
import Footer from "../Components/Footer";

const VendorLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header>
        <VendorHeader />
      </header>

      {/* Main content area */}
      <main className="flex-1 p-6">
        {/* Outlet renders the nested routes like AddProductPage */}
        <Outlet />
      </main>

      {/* Footer */}
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default VendorLayout;
