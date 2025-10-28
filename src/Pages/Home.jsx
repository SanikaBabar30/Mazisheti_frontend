import React from "react";
import Weatherapp from "../Components/Weatherapp"; // ✅ Make sure path is correct
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Home = () => {
  return (
    <div className="mb-0 pb-0">
      {/* 🌤 Weather App Section */}
      <div className="px-2 sm:px-4 md:px-6 lg:px-8 mt-2">
        <div
          className="mx-auto w-full"
          style={{
            maxWidth: "100%", // ✅ Full width for mobile
          }}
        >
          <div className="scale-90 sm:scale-100 transition-transform duration-300">
            {/* ✅ Shrink only for small screens */}
            <Weatherapp />
          </div>
        </div>
      </div>


      {/* ✅ Content Section */}
      <section className="text-center py-10 px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-emerald-700">
          Know Your Crops Better with Mazisheti
        </h2>
        <p className="mt-4 text-gray-700 max-w-2xl mx-auto text-sm sm:text-base">
          Mazisheti helps farmers plan and grow better by providing crop-wise schedules,
          seasonal guides, and agricultural updates. Whether you are growing fruits or
          grains, you’ll find trusted information, government recommendations, and best
          practices all in one place — in Marathi and English.
        </p>

        {/* 📘 Button */}
        <div className="mt-6">
          <a
            href="/crops"
            className="inline-block bg-emerald-600 text-white px-5 sm:px-6 py-2 rounded hover:bg-emerald-700 transition text-sm sm:text-base"
          >
            View Crop Information
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
