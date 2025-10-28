// src/Pages/AboutUs.jsx
import React from "react";

const AboutUs = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-6">
      {/* Header */}
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-green-700 mb-4">About MaziSheti</h1>
        <p className="text-lg text-gray-600">
          Empowering farmers, vendors, and buyers with a trusted digital platform
          to connect, trade, and grow together.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-2xl font-semibold text-green-600 mb-3">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            To bridge the gap between farmers, vendors, and buyers by providing 
            a transparent, fair, and easy-to-use platform. We aim to empower 
            farmers with technology, reduce middlemen exploitation, and ensure 
            that both vendors and buyers get quality produce at the right value.
          </p>
        </div>
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-2xl font-semibold text-green-600 mb-3">Our Vision</h2>
          <p className="text-gray-600 leading-relaxed">
            To create a sustainable digital agriculture marketplace that benefits 
            every stakeholder. MaziSheti envisions a future where farmers earn 
            what they truly deserve, vendors expand their networks, and buyers 
            access fresh and reliable produce effortlessly.
          </p>
        </div>
      </div>

      {/* Who we serve */}
      <div className="max-w-5xl mx-auto mb-12">
        <h2 className="text-3xl font-bold text-green-700 text-center mb-8">
          Who We Serve
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Farmers */}
          <div className="bg-white shadow-md rounded-2xl p-6 text-center">
            <h3 className="text-xl font-semibold text-green-600 mb-2">Farmers</h3>
            <p className="text-gray-600">
              Get fair prices for your crops, connect directly with buyers and vendors,
              and access farming insights to improve productivity.
            </p>
          </div>

          {/* Vendors */}
          <div className="bg-white shadow-md rounded-2xl p-6 text-center">
            <h3 className="text-xl font-semibold text-green-600 mb-2">Vendors</h3>
            <p className="text-gray-600">
              Expand your network, source high-quality produce directly from farmers,
              and provide better services to your customers.
            </p>
          </div>

          {/* Buyers */}
          <div className="bg-white shadow-md rounded-2xl p-6 text-center">
            <h3 className="text-xl font-semibold text-green-600 mb-2">Buyers</h3>
            <p className="text-gray-600">
              Access fresh farm produce, compare vendors, and buy directly from 
              trusted sources with full transparency.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-green-700 mb-4">
          Why Choose MaziSheti?
        </h2>
        <p className="text-gray-600 leading-relaxed">
          At MaziSheti, we believe in empowering the backbone of our nation – 
          the farmers. Our platform is more than just a marketplace; it’s a 
          movement towards fairness, trust, and growth. Whether you are a 
          farmer, a vendor, or a buyer, MaziSheti is your partner in creating 
          a better tomorrow.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
