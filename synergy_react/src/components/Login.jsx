import React, { useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";

const defaultUsers = [
  { email: "admin@gmail.com", password: "admin123", name: "Admin" },
  { email: "user@gmail.com", password: "user123", name: "User" },
];

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    if (!formData.email || !formData.password) {
      Swal.fire("Error", "Please fill all fields", "warning");
      return;
    }

    const user = defaultUsers.find(
      (u) => u.email === formData.email && u.password === formData.password
    );

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));

      Swal.fire({
        title: "Success",
        text: `Welcome ${user.name}`,
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      }).then(() => {
        navigate("/SynergyHome");
      });
    } else {
      Swal.fire("Error", "Invalid credentials", "error");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          width: "400px",
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.7)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(200, 200, 200, 0.3)",
          color: "#333",
        }}
      >
        <div className="text-center mb-4">
          <img
            src="../src/assets/images/logo-remove.png"
            alt="Logo"
            height="100"
            width="280"
            className="mb-3"
          />
          <h3 className="fw-bold">Welcome Back</h3>
          <p>Please login to continue</p>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Email</label>
          <div className="input-group">
            <span className="input-group-text bg-transparent border-end-0 text-dark">
              <FaEnvelope />
            </span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control border-start-0"
              placeholder="Enter your email"
              style={{ background: "rgba(255, 255, 255, 0.6)", color: "#333" }}
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Password</label>
          <div className="input-group">
            <span className="input-group-text bg-transparent border-end-0 text-dark">
              <FaLock />
            </span>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control border-start-0"
              placeholder="Enter your password"
              style={{ background: "rgba(255, 255, 255, 0.6)", color: "#333" }}
            />
          </div>
        </div>

        <div className="d-grid gap-2 mt-4">
          <button
            className="btn fw-bold d-flex align-items-center justify-content-center"
            style={{
              background: "linear-gradient(135deg, #6a11cb, #2575fc)",
              border: "none",
              borderRadius: "30px",
              padding: "12px",
              fontSize: "16px",
              color: "#fff",
              boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",
            }}
            onClick={handleLogin}
          >
            <FaSignInAlt className="me-2" /> Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
