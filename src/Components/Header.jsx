// src/components/Header.jsx
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaGlobe } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

const Header = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  // Check if the user is logged in
  const user = JSON.parse(localStorage.getItem("user"));

  // Load Google Translate script once
  useEffect(() => {
    const addGoogleTranslateScript = () => {
      if (document.getElementById("google-translate-script")) return;

      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      document.body.appendChild(script);
    };

    // Define the global init function
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,mr,hi", // ✅ Only English, Marathi, and Hindi
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };

    addGoogleTranslateScript();
  }, []);

  return (
    <>
      <header className="bg-emerald-700 text-white shadow-md">
        <div className="container max-auto px-4 py-3 flex justify-between items-center">
          <div className="text-2xl font-bold">🌾 Mazisheti</div>

          <nav className="flex gap-6 items-center">
            <Link to="/" className="hover:text-yellow-300">Home</Link>
            <Link to="/crop" className="hover:text-yellow-300">View Crop Information</Link>

            {/* Conditionally show 'View Saved Schedule' if the user is logged in */}
            {user && (
              <Link to="/saved-schedules" className="hover:text-yellow-300">View Saved Schedule</Link>
            )}

            {/* Google Translate Widget styled properly */}
            <div className="flex items-center gap-2 bg-emerald-700 text-white px-2 py-1 rounded relative">
              <FaGlobe />
              <div
                id="google_translate_element"
                className="text-sm translate-widget inline-block"
              ></div>
            </div>

            {!user ? (
              <>
                <Link to="/login" className="hover:text-yellow-300">Login</Link>
                <Link to="/register" className="hover:text-yellow-300">Register</Link>
              </>
            ) : (
              <button onClick={() => {
                localStorage.removeItem("user");
                window.location.reload(); // or navigate("/login");
              }} className="hover:text-yellow-300">Logout</button>
            )}
          </nav>
        </div>

        {/* Scrolling banner */}
        <div className="bg-yellow-100 text-green-900 py-2 overflow-hidden relative">
          <div className="whitespace-nowrap animate-marquee font-medium">
            🌿 Government Subsidy on Organic Fertilizers | 🚜 Free Soil Testing Camp - April 25 | 💧 Irrigation Scheme Deadline: April 30 | 🌾 Crop Insurance Enrollment Open Till May 10
          </div>
        </div>
      </header>

      {/* Slider only on homepage */}
      {isHomePage && (
        <div className="bg-white py-6">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            loop={true}
          >
            <SwiperSlide>
              <div className="w-full h-[500px] relative">
                <img
                  src="/Images/Silder05.jpg"
                  alt="Summer Crops"
                  className="w-full h-full object-cover"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="w-full h-[550px] relative">
                <img
                  src="/Images/Silder02.jpg"
                  alt="Summer Crops"
                  className="w-full h-full object-cover"
                />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="w-full h-[500px] relative">
                <img
                  src="/Images/Silder03.jpg"
                  alt="Summer Crops"
                  className="w-full h-full object-cover"
                />
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      )}
    </>
  );
};

export default Header;
