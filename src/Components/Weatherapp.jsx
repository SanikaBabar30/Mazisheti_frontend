import React, { useEffect, useState } from "react";
import {
  WiDaySunny,
  WiHumidity,
  WiStrongWind,
  WiSunrise,
  WiSunset,
  WiRain,
  WiSnow,
  WiThunderstorm,
  WiFog,
  WiCloud
} from "react-icons/wi";
import { MdDateRange } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";

const Weatherapp = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  const API_KEY = "4afdae56aa61c62eb6af22cc52e19054";

  const getWeatherIcon = (description) => {
    if (!description) return <WiCloud className="inline text-gray-500 text-lg mr-1" />;
    const desc = description.toLowerCase();
    if (desc.includes("clear")) return <WiDaySunny className="inline text-yellow-500 text-lg mr-1" />;
    if (desc.includes("rain")) return <WiRain className="inline text-blue-500 text-lg mr-1" />;
    if (desc.includes("snow")) return <WiSnow className="inline text-blue-300 text-lg mr-1" />;
    if (desc.includes("storm") || desc.includes("thunder")) return <WiThunderstorm className="inline text-gray-500 text-lg mr-1" />;
    if (desc.includes("fog") || desc.includes("mist") || desc.includes("haze")) return <WiFog className="inline text-gray-500 text-lg mr-1" />;
    if (desc.includes("cloud")) return <WiCloud className="inline text-gray-500 text-lg mr-1" />;
    return <WiCloud className="inline text-gray-500 text-lg mr-1" />;
  };

  useEffect(() => {
    const fetchWeather = async (lat, lon) => {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        );
        const data = await response.json();
        setWeatherData(data);
        setCity(data.name);
      } catch (error) {
        console.error("Weather fetch error:", error);
      }
    };

    const getLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          fetchWeather(position.coords.latitude, position.coords.longitude);
        });
      }
    };

    const getDate = () => {
      const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
      const today = new Date().toLocaleDateString(undefined, options);
      setCurrentDate(today);
    };

    getLocation();
    getDate();
  }, []);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="h-30 flex items-center justify-center bg-gray-100 p-6">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-6 text-black">
        
        {/* Left Card */}
        <div className="bg-white/80 backdrop-blur-lg border-4 border-emerald-700 rounded-2xl p-5 shadow-xl">
          <h2 className="text-lg font-semibold">Weather Condition</h2>
          <p className="flex items-center text-sm mt-2">
            <MdDateRange className="mr-2" /> {currentDate}
          </p>
          <p className="flex items-center mt-2">
            <FaMapMarkerAlt className="mr-2" /> {city || "Fetching location..."}
          </p>
        </div>

        {/* Center Card */}
        <div className="bg-white/80 backdrop-blur-lg border-4 border-emerald-700 rounded-2xl p-5 shadow-xl flex flex-col items-center justify-center">
          {weatherData ? (
            <>
              {getWeatherIcon(weatherData.weather[0].description)}
              <h1 className="text-4xl font-bold mt-2">{Math.round(weatherData.main.temp)}°C</h1>
              <p className="capitalize text-sm mt-1">
                {weatherData.weather[0].description}
              </p>
            </>
          ) : (
            <p className="text-sm">Fetching weather...</p>
          )}
        </div>

        {/* Right Card */}
        {weatherData && (
          <div className="bg-white/80 backdrop-blur-lg border-4 border-emerald-700 rounded-2xl p-5 shadow-xl grid grid-cols-2 gap-4">
            <div className="flex items-center">
              <WiHumidity className="text-blue-500 text-2xl mr-2" />
              {weatherData.main.humidity}%
            </div>
            <div className="flex items-center">
              <WiStrongWind className="text-gray-600 text-2xl mr-2" />
              {weatherData.wind.speed} m/s
            </div>
            <div className="flex items-center">
              <WiSunrise className="text-yellow-500 text-2xl mr-2" />
              {formatTime(weatherData.sys.sunrise)}
            </div>
            <div className="flex items-center">
              <WiSunset className="text-orange-500 text-2xl mr-2" />
              {formatTime(weatherData.sys.sunset)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weatherapp;
