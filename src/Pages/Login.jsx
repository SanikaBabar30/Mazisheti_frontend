import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCircle } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [error, setError] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post("http://localhost:8082/auth/login", {
        email: username,
        password,
      });

      if (response.status === 200) {
        const userData = response.data;

        // ✅ Store common values
        localStorage.setItem("token", userData.token);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("email", userData.email);

        // ✅ Handle based on role
        if (userData.role === "ADMIN") {
          localStorage.removeItem("farmerId"); // admins don’t need farmerId
          alert("Admin Login Successful!");
          navigate("/admin-dashboard");
        } else if (userData.role === "FARMER") {
          // ✅ Store farmerId safely
          if (userData.farmerId !== undefined && userData.farmerId !== null) {
            localStorage.setItem("farmerId", userData.farmerId);
          }
          alert("Farmer Login Successful!");
          navigate("/crop/complete-profile");
        } else {
          setError("Unauthorized role. Access denied.");
        }
      }
    } catch (error) {
      const message =
        typeof error.response?.data === "string"
          ? error.response.data
          : "Invalid username or password.";
      setError(message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-emerald-50 p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <div className="flex justify-center text-emerald-700 text-5xl mb-6">
          <FontAwesomeIcon icon={faUserCircle} />
        </div>
        <h2 className="text-2xl font-bold text-center text-emerald-700 mb-4">
          Login
        </h2>

        {error && (
          <p className="text-red-600 text-center mb-4 text-sm font-medium">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label
              htmlFor="username"
              className="block text-sm font-medium text-emerald-700 mb-1"
            >
              Email
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-md border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-emerald-700 mb-1"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-md border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-sm text-center text-gray-600">
          Don't have an account?{" "}
          <a
            href="/register"
            className="text-emerald-700 font-semibold hover:text-emerald-800"
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
