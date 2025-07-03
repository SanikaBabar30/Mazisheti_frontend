import React from 'react';
import AdminNavbar from '../Components/AdminNavbar'; // Import your Admin Navbar

const AdminLayout = ({ children }) => {
  return (
    <div className="flex">
      <AdminNavbar />
      <div className="flex-1 ml-64 bg-gray-100 min-h-screen">
        <div className="p-8">{children}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
