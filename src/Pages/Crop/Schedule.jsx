import React, { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { toast } from "react-toastify";

const Schedule = () => {
  const { id: cropId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const cropName = location.state?.cropName || "Unknown Crop";
  const seedType = location.state?.seedType || "N/A";
  const quantity = location.state?.quantity || 1;
  const farmerId = location.state?.farmerId;

  const [plantingDate, setPlantingDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [schedule, setSchedule] = useState(null);
  const [regenerate, setRegenerate] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!cropId || !farmerId) {
      toast.error("Missing crop or farmer information. Redirecting...");
      setTimeout(() => navigate("/crop/selection"), 3000);
      return;
    }
  }, [cropId, farmerId, navigate]);

  const generateSchedule = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please log in to continue.");
      navigate("/login");
      return;
    }

    if (!plantingDate) {
      toast.error("Select a planting date.");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:8082/api/schedules/generate/${farmerId}/${cropId}`,
        {
          params: {
            plantingDate,
            regenerate,
            overwrite: regenerate,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (Array.isArray(response.data)) {
        setSchedule(response.data);
        toast.success(regenerate ? "Schedule regenerated!" : "Schedule generated!");
      } else {
        setSchedule([]);
        toast.warn("No schedule returned.");
      }
    } catch (err) {
      console.error("Error generating schedule:", err);
      const msg = err.response?.data || "Schedule generation failed.";
      toast.error(msg);
      setSchedule([]);
    } finally {
      setLoading(false);
    }
  };

  const saveSchedule = () => {
    if (!schedule || schedule.length === 0) {
      toast.error("No schedule to save!");
      return;
    }

    localStorage.setItem("savedSchedule", JSON.stringify(schedule));
    toast.success("Schedule saved successfully!");
    navigate("/saved-schedules");
  };

  const downloadPDF = () => {
    if (!schedule || schedule.length === 0) return;

    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(`Crop Growth Schedule - ${cropName}`, 14, 20);

    const tableData = schedule.map((item) => [
      item.stage || item.cropStage?.stage,
      item.startDate,
      item.endDate,
      item.activities || item.cropStage?.activities,
      item.pesticides || item.cropStage?.pesticides || "N/A",
    ]);

    autoTable(doc, {
      head: [["Stage", "Start Date", "End Date", "Activities", "Pesticides / Herbicides"]],
      body: tableData,
      startY: 30,
      margin: { top: 20, left: 14, right: 14 },
      theme: "striped",
    });

    const fileName = `${cropName.toLowerCase().replace(/\s+/g, "_")}_schedule_${dayjs(plantingDate).format("YYYYMMDD")}.pdf`;
    doc.save(fileName);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-emerald-700 text-center mb-6">
        📅 Crop Growth Schedule for <span className="text-gray-800">{cropName}</span>
      </h2>

      <div className="flex justify-center gap-4 mb-4 flex-wrap">
        <span className="bg-emerald-100 px-4 py-2 rounded text-sm text-gray-700">
          🌱 Seed Type: <strong>{seedType}</strong>
        </span>
        <span className="bg-yellow-100 px-4 py-2 rounded text-sm text-gray-700">
          📦 Quantity: <strong>{quantity}</strong>
        </span>
      </div>

      <div className="mb-6 flex justify-center items-center gap-4 flex-wrap">
        <label htmlFor="plantingDate" className="font-semibold">Select Planting Date:</label>
        <input
          id="plantingDate"
          type="date"
          value={plantingDate}
          onChange={(e) => setPlantingDate(e.target.value)}
          className="border px-4 py-2 rounded-md"
        />

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="regenerate"
            checked={regenerate}
            onChange={() => setRegenerate(!regenerate)}
          />
          <label htmlFor="regenerate">Regenerate Schedule</label>
        </div>

        <button
          onClick={generateSchedule}
          disabled={loading}
          className={`px-4 py-2 rounded text-white ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-700"}`}
        >
          {loading ? "Saving..." : regenerate ? "Regenerate Schedule" : "Generate Schedule"}
        </button>
      </div>

      {loading ? (
        <p className="text-center">Loading schedule...</p>
      ) : schedule === null ? (
        <p className="text-center text-gray-600">No schedule generated yet.</p>
      ) : schedule.length === 0 ? (
        <p className="text-center text-gray-600">No schedule available for this crop.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 text-sm rounded-lg shadow-md">
            <thead className="bg-emerald-100 text-gray-700">
              <tr>
                <th className="px-4 py-2 border">Stage</th>
                <th className="px-4 py-2 border">Start Date</th>
                <th className="px-4 py-2 border">End Date</th>
                <th className="px-4 py-2 border">Activities</th>
                <th className="px-4 py-2 border">Pesticides / Herbicides</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((item, index) => (
                <tr key={index} className="border-t bg-white hover:bg-emerald-50">
                  <td className="px-4 py-2 border font-medium">{item.stage || item.cropStage?.stage}</td>
                  <td className="px-4 py-2 border">{item.startDate}</td>
                  <td className="px-4 py-2 border">{item.endDate}</td>
                  <td className="px-4 py-2 border">{item.activities || item.cropStage?.activities}</td>
                  <td className="px-4 py-2 border">{item.pesticides || item.cropStage?.pesticides || "N/A"}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 text-center flex justify-center gap-4">
            <button
              onClick={downloadPDF}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Download Schedule as PDF
            </button>
            <button
              onClick={saveSchedule}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
            >
              Save Schedule
            </button>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => navigate("/sell-markets")}
              className="bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-700"
            >
              🏬 View Crop Selling Markets
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Schedule;
