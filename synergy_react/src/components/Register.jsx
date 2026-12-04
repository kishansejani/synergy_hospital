import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaCity,
  FaBuilding,
} from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: "",
    firstName: "",
    lastName: "",
    surname: "",
    city: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const {
      companyName,
      firstName,
      lastName,
      surname,
      city,
      email,
      mobile,
      password,
      confirmPassword,
    } = formData;

    if (
      !companyName ||
      !firstName ||
      !lastName ||
      !surname ||
      !city ||
      !email ||
      !mobile ||
      !password ||
      !confirmPassword
    ) {
      Swal.fire("Error", "Please fill all fields", "warning");
      return;
    }

    if (password !== confirmPassword) {
      Swal.fire("Error", "Passwords do not match", "error");
      return;
    }

    try {
      await axios.post("https://admin-synergy.jeetinfo.co.in/travelagentlogins", formData);

      Swal.fire({
        title: "Registration Successful",
        text: "You can now login with your credentials",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      }).then(() => navigate("/medora-home"));
    } catch (error) {
      Swal.fire("Error", "Failed to register. Please try again.", "error");
      console.error(error);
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
          width: "900px",
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(10px)",
          marginTop:"20px",
          border: "1px solid rgba(200, 200, 200, 0.3)",
          color: "#333",
        }}
      >
        <div className="text-center mb-4">
          <img
            src="../src/assets/images/logo-remove.png"
            alt="Logo"
            height="60"
            width="220"
            className="mb-3"
          />
          <h3 className="fw-bold">Create Account</h3>
          <p>Register your company and start using the system</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
           
            <div className="col-md-6">
              <label className="form-label fw-semibold">Company Name</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0 text-dark">
                  <FaBuilding />
                </span>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="form-control border-start-0"
                  placeholder="Enter company name"
                />
              </div>
            </div>
 
            <div className="col-md-6">
              <label className="form-label fw-semibold">Email ID</label>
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
                  placeholder="Enter email"
                />
              </div>
            </div>
            

            
            <div className="col-md-4">
              <label className="form-label fw-semibold">First Name</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0 text-dark">
                  <FaUser />
                </span>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="form-control border-start-0"
                  placeholder="Enter first name"
                />
              </div>
            </div>

           
            <div className="col-md-4">
              <label className="form-label fw-semibold">Last Name</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0 text-dark">
                  <FaUser />
                </span>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="form-control border-start-0"
                  placeholder="Enter last name"
                />
              </div>
            </div>
   
            <div className="col-md-4">
              <label className="form-label fw-semibold">Surname</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0 text-dark">
                  <FaUser />
                </span>
                <input
                  type="text"
                  name="surname"
                  value={formData.surname}
                  onChange={handleChange}
                  className="form-control border-start-0"
                  placeholder="Enter surname"
                />
              </div>
            </div>

            

            
            <div className="col-md-6">
              <label className="form-label fw-semibold">Mobile No</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0 text-dark">
                  <FaPhone />
                </span>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="form-control border-start-0"
                  placeholder="Enter mobile number"
                />
              </div>
            </div>
            
            <div className="col-md-6">
              <label className="form-label fw-semibold">City</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0 text-dark">
                  <FaCity />
                </span>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="form-control border-start-0"
                  placeholder="Enter city"
                />
              </div>
            </div>
 
            <div className="col-md-6">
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
                  placeholder="Enter password"
                />
              </div>
            </div>

           
            <div className="col-md-6">
              <label className="form-label fw-semibold">Re-enter Password</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0 text-dark">
                  <FaLock />
                </span>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="form-control border-start-0"
                  placeholder="Re-enter password"
                />
              </div>
            </div>
          </div>

          
          <div className="d-grid gap-2 mt-4">
            <button
              type="submit"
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
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
