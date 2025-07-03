import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { isSameDay, isBefore, parseISO } from "date-fns";

const SavedSchedules = () => {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const farmerId = localStorage.getItem("farmerId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!farmerId || !token) {
      toast.error("User not authenticated. Please log in.");
      navigate("/login");
      return;
    }

    const fetchSchedules = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8082/api/schedules/farmer/${farmerId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setSchedules(response.data);
      } catch (err) {
        console.error("Fetch error:", err);
        toast.error("Failed to load schedules.");
      } finally {
        setLoading(false);
      }
    };

    fetchSchedules();
  }, [farmerId, token, navigate]);

  const groupByCrop = (schedules) => {
    const grouped = {};
    schedules.forEach((s) => {
      const cropName = s.cropName || "Unknown Crop";
      if (!grouped[cropName]) {
        grouped[cropName] = {
          image: s.cropImage || null,
          items: [],
        };
      }
      grouped[cropName].items.push(s);
    });
    return grouped;
  };

  const groupedSchedules = groupByCrop(schedules);

  const getRowStyle = (startDate, endDate) => {
    const today = new Date();
    const start = parseISO(startDate);
    const end = parseISO(endDate);

    if (
      isSameDay(today, start) ||
      isSameDay(today, end) ||
      (isBefore(start, today) && isBefore(today, end))
    ) {
      return "bg-green-100";
    }
    if (isBefore(end, today)) {
      return "bg-red-100";
    }
    return "";
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-emerald-700 text-center mb-6">
        🌾 Saved Crop Schedules
      </h2>

      <div className="text-center mb-4">
        <button
          onClick={() => navigate("/crop/selection")}
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300"
        >
          ⬅ Back to Crop Selection
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center mt-6">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-emerald-500"></div>
        </div>
      ) : Object.keys(groupedSchedules).length === 0 ? (
        <p className="text-center text-gray-500">No schedules saved yet.</p>
      ) : (
        Object.entries(groupedSchedules).map(([cropName, { image, items }], idx) => (
          <div key={idx} className="mb-10 border border-gray-200 rounded-lg shadow-sm p-4">
            {/* Crop name heading removed */}

            {image && (
              <div className="mb-4">
                <img
                  src={image}
                  alt={`${cropName}`}
                  className="w-full max-h-64 object-cover rounded shadow"
                />
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full border border-gray-300 text-sm rounded-md">
                <thead className="bg-gray-100 text-gray-700">
                  <tr>
                    <th className="px-4 py-2 border">Stage</th>
                    <th className="px-4 py-2 border">Start Date</th>
                    <th className="px-4 py-2 border">End Date</th>
                    <th className="px-4 py-2 border">Activities</th>
                    <th className="px-4 py-2 border">Pesticides</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, i) => (
                    <tr key={i} className={`${getRowStyle(item.startDate, item.endDate)} border-t`}>
                      <td className="px-4 py-2 border">{item.stage}</td>
                      <td className="px-4 py-2 border">{item.startDate}</td>
                      <td className="px-4 py-2 border">{item.endDate}</td>
                      <td className="px-4 py-2 border">{item.activities}</td>
                      <td className="px-4 py-2 border">{item.pesticides || "N/A"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default SavedSchedules;
