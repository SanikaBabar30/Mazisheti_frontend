import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";

// Import Pages
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";

// Import Crops Pages
import CropOverview from "./Pages/Crop/Crops";
import CompleteProfile from "./Pages/Crop/CompleteProfile";
import CropSelection from "./Pages/Crop/CropSelection";
import Schedule from "./Pages/Crop/Schedule";
import CropDetails from "./Pages/Crop/CropDetails";
import SavedSchedules from "./Pages/Crop/SavedSchedules";
import SellMarkets from "./Pages/Crop/SellMarkets";

// Import the new CropMedicines page
import CropMedicines from "./Pages/Crop/CropMedicines";

// Import Navbar Components
import Navbar from "./Components/Header";
import AdminNavbar from "./Components/AdminNavbar";
import Footer from "./Components/Footer";

// Import Admin Pages
import AdminDashboard from "./Pages/Admin/AdminDashboard";
import Approval from "./Pages/Admin/Approval";
import ManageCrop from "./Pages/Admin/ManageCrop";

// Import ProtectedRoute
import ProtectedRoute from "./Components/ProtectedRoute";

// Import LanguageSelector
import LanguageSelector from "./Components/LanguageSelector";

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {isAdminRoute ? (
        <AdminNavbar onLogout={handleLogout} />
      ) : (
        <Navbar onLogout={handleLogout} />
      )}

      {/* Language Selector */}
      <LanguageSelector />

      <div
        className={`${
          isAdminRoute ? "ml-64 p-6" : "p-6"
        } flex-1 bg-white shadow-md rounded-lg`}
      >
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Crop Routes */}
          <Route
            path="/crop"
            element={
              <ProtectedRoute allowedRoles={["FARMER"]}>
                <CropOverview />
              </ProtectedRoute>
            }
          />
          <Route
            path="/crop/complete-profile"
            element={
              <ProtectedRoute allowedRoles={["FARMER"]}>
                <CompleteProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/crop/selection"
            element={
              <ProtectedRoute allowedRoles={["FARMER"]}>
                <CropSelection />
              </ProtectedRoute>
            }
          />
          <Route
            path="/crop/medicines"
            element={
              <ProtectedRoute allowedRoles={["FARMER"]}>
                <CropMedicines />
              </ProtectedRoute>
            }
          />
          <Route
            path="/crop/:id"
            element={
              <ProtectedRoute allowedRoles={["FARMER"]}>
                <CropDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/schedule/:id"
            element={
              <ProtectedRoute allowedRoles={["FARMER"]}>
                <Schedule />
              </ProtectedRoute>
            }
          />
          <Route
            path="/saved-schedules"
            element={
              <ProtectedRoute allowedRoles={["FARMER"]}>
                <SavedSchedules />
              </ProtectedRoute>
            }
          />
          <Route
            path="/sell-markets"
            element={
              <ProtectedRoute allowedRoles={["FARMER"]}>
                <SellMarkets />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/approval"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <Approval />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/manage-crops"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <ManageCrop />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
