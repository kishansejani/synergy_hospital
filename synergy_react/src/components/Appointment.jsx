import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Container, Form, Row, Col, Button, Image } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";
import logo from "../assets/images/banner/appointment.png";
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaVenusMars,
  FaBirthdayCake,
  FaStethoscope,
  FaUserMd,
  FaClock
} from "react-icons/fa";
import Header from "./Header";
import Footer from "./Footer";

const API_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Doctor/api_doctors?available_only=1`;
const NOTE_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Site_Settings/api_public`;

const Appointment = () => {
  // /appointment?doctor=<id> (from a doctor card / profile) pre-selects that doctor
  const presetDoctorId = new URLSearchParams(window.location.search).get("doctor");
  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    email: "",
    gender: "",
    age: "",
    department: "",
    doctor: "",
    date: "",
    time: "",
    message: ""
  });

  const [selectedDate, setSelectedDate] = useState(null);
  const [allDoctors, setAllDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [minTime, setMinTime] = useState("00:00");
  const [loading, setLoading] = useState(true);
  const [appointmentNote, setAppointmentNote] = useState("");

  // Fetch doctors from API
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        if (data.status === "success") {
          setAllDoctors(data.data);

          // Pre-select the doctor coming from a doctor card / doctor profile
          if (presetDoctorId) {
            const match = data.data.find((d) => String(d.id) === String(presetDoctorId));
            if (match) {
              setForm((prev) => ({ ...prev, department: match.category || "", doctor: match.name }));
            }
          }
          
          // Extract unique departments from category field instead of specialty
          const uniqueDepts = [...new Set(data.data.map(doc => doc.category))].filter(Boolean).sort();
          setDepartments(uniqueDepts);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching doctors:", error);
        toast.error("Failed to load doctors data");
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [presetDoctorId]);

  // Appointment note managed from the admin panel (Site Settings)
  useEffect(() => {
    fetch(NOTE_URL)
      .then((r) => r.json())
      .then((res) => {
        if (res && res.status === "success" && res.data && res.data.appointment_note) {
          setAppointmentNote(res.data.appointment_note);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!selectedDate) return;

    const today = new Date().toDateString();
    const selected = selectedDate.toDateString();

    if (today === selected) {
      const now = new Date();
      now.setHours(now.getHours() + 1);
      setMinTime(
        `${String(now.getHours()).padStart(2, "0")}:${String(
          now.getMinutes()
        ).padStart(2, "0")}`
      );
    } else {
      setMinTime("00:00");
    }
  }, [selectedDate]);
 
  // Filter doctors based on selected department (using category field)
  useEffect(() => {
    if (form.department) {
      const filtered = allDoctors.filter(doc => doc.category === form.department);
      setFilteredDoctors(filtered);
      setForm((prev) => ({ ...prev, doctor: filtered.some((d) => d.name === prev.doctor) ? prev.doctor : "" }));
    } else {
      setFilteredDoctors([]);
    }
  }, [form.department, allDoctors]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
 
  const validateFullName = (name) => {
    const nameRegex = /^[a-zA-Z\s]{2,50}$/;
    if (!name.trim()) {
      return "Full name is required";
    }
    if (!nameRegex.test(name)) {
      return "Name should contain only letters and spaces (2-50 characters)";
    }
    return "";
  };

  const validateMobile = (mobile) => {
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!mobile.trim()) {
      return "Mobile number is required";
    }
    if (!mobileRegex.test(mobile)) {
      return "Please enter a valid 10-digit Indian mobile number";
    }
    return "";
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      return "Email is required";
    }
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address";
    }
    return "";
  };

  const validateAge = (age) => {
    const ageNum = parseInt(age);
    if (!age) {
      return "Age is required";
    }
    if (isNaN(ageNum) || ageNum < 18) {
      return "Age must be 18 or above";
    }
    if (ageNum > 120) {
      return "Please enter a valid age";
    }
    return "";
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    return tomorrow;
  };

  const validateTime = (time, date) => {
    if (!time) {
      return "Time is required";
    }
    
    if (!date) {
      return "Please select a date first";
    }

    const selectedDate = new Date(date.split('-').reverse().join('-'));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate.getTime() === today.getTime()) {
      const [hours, minutes] = time.split(':');
      const selectedTime = new Date();
      selectedTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);

      const now = new Date();
      const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);

      if (selectedTime <= oneHourLater) {
        return "Please select a time at least 1 hour from now";
      }
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const {
      fullName,
      mobile,
      email,
      gender,
      age,
      department,
      doctor,
      date,
      time,
      message
    } = form;

    const nameError = validateFullName(fullName);
    if (nameError) return toast.error(nameError);

    const mobileError = validateMobile(mobile);
    if (mobileError) return toast.error(mobileError);

    const emailError = validateEmail(email);
    if (emailError) return toast.error(emailError);

    if (!gender) return toast.error("Please select gender");

    const ageError = validateAge(age);
    if (ageError) return toast.error(ageError);

    if (!department) return toast.error("Please select a department");

    if (!doctor) return toast.error("Please select a doctor");

    if (!date) return toast.error("Please select an appointment date");

    const timeError = validateTime(time, date);
    if (timeError) return toast.error(timeError);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Save_Appointment`,
        {
          patient_name: fullName,
          patient_mobile: mobile,
          patient_email: email,
          patient_age: age,
          appontment_date: date,      
          appontment_time: time,
          appointment_dept: department,
          doctor_name: doctor,
          decription: message
        },
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      if (response.data.status === "success") {
        toast.success("Appointment booked successfully");

        setForm({
          fullName: "",
          mobile: "",
          email: "",
          gender: "",
          age: "",
          department: "",
          doctor: "",
          date: "",
          time: "",
          message: ""
        });

        setSelectedDate(null);
        setFilteredDoctors([]);
      } else {
        toast.error(response.data.message || "Failed to book appointment");
      }
    } catch (error) {
      console.error("Booking error:", error);
      toast.error((error.response && error.response.data && error.response.data.message) || "Could not book the appointment right now. Please try again or call +91 95121 40075.");
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ textAlign: "center" }}>
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p style={{ marginTop: "20px", color: "#555" }}>Loading appointment form...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <div
        style={{
          background: "linear-gradient(135deg, #fff8f8ff 0%, #ffffffff 100%)",
          minHeight: "100vh",
          display: "flex",
          marginTop: "140px",
          alignItems: "center",
          justifyContent: "center",
          padding: "50px 20px"
        }}
      >
        <Container className="shadow-lg overflow-hidden animate__animated animate__fadeInUp"
          style={{
            background: "rgba(40, 115, 158, 0.85)",
            backdropFilter: "blur(1px)",
            paddingTop:"10px",
            paddingBottom:"0px",
            paddingRight:"0px",
            paddingLeft:"0px",
            boxShadow: "0px 10px 30px rgba(0,0,0,0.2)"
          }}>
          <Row
            className="shadow-lg overflow-hidden animate__animated animate__fadeInUp"
            style={{
              background: "rgba(224, 224, 224, 0.85)",
              backdropFilter: "blur(12px)",
              boxShadow: "0px 10px 30px rgba(0,0,0,0.2)"
            }}
          >
            <Col
              md={5}
              className="d-none d-md-flex align-items-center justify-content-center"
              style={{
                padding: "30px",
                borderRadius: "0px 30px 30px 0px"
              }}
            >
              <Image
                src={logo}
                fluid
                style={{ borderRadius: "15px", maxHeight: "500px" }}
              />
            </Col>

            <Col xs={12} md={7} className="p-5">
              <div className="text-center mb-4">
                <h2 style={{ fontWeight: "700", color: "#044DA2" }}>
                  📅 Book Your Appointment
                </h2>
                <p style={{ color: "#555" }}>
                  Get instant access to top doctors. Hassle-free & secure booking.
                </p>
              </div>

              <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label><FaUser /> Full Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        style={{ borderRadius: "12px" }}
                        maxLength={50}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group>
                      <Form.Label><FaPhone /> Mobile *</Form.Label>
                      <Form.Control
                        type="tel"
                        name="mobile"
                        value={form.mobile}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        required
                        style={{ borderRadius: "12px" }}
                        maxLength={10}
                        pattern="[6-9][0-9]{9}"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group>
                      <Form.Label><FaEnvelope /> Email *</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                        style={{ borderRadius: "12px" }}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group>
                      <Form.Label><FaVenusMars /> Gender *</Form.Label>
                      <Form.Select
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        required
                        style={{ borderRadius: "12px" }}
                      >
                        <option value="">Select Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group>
                      <Form.Label><FaBirthdayCake /> Age (18+) *</Form.Label>
                      <Form.Control
                        type="number"
                        name="age"
                        value={form.age}
                        onChange={handleChange}
                        placeholder="Age"
                        required
                        style={{ borderRadius: "12px" }}
                        min={18}
                        max={120}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={8}>
                    <Form.Group>
                      <Form.Label><FaStethoscope /> Department *</Form.Label>
                      <Form.Select 
                        name="department" 
                        value={form.department} 
                        onChange={handleChange} 
                        required
                        style={{ borderRadius: "12px" }}
                      >
                        <option value="">Select Department</option>
                        {departments.map((dept, i) => (
                          <option key={i} value={dept}>{dept}</option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group>
                      <Form.Label><FaUserMd /> Doctor *</Form.Label>
                      <Form.Select 
                        name="doctor" 
                        value={form.doctor} 
                        onChange={handleChange} 
                        required
                        style={{ borderRadius: "12px" }}
                        disabled={!form.department}
                      >
                        <option value="">Select Doctor</option>
                        {filteredDoctors.map((doc, i) => (
                          <option key={i} value={doc.name}>{doc.name}</option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group>
                      <Form.Label><FaClock /> Date *</Form.Label>
                      <DatePicker
                        selected={selectedDate}
                        onChange={(date) => {
                          setSelectedDate(date);
                          const formatted = format(date, "dd-MM-yyyy");
                          setForm((prev) => ({ ...prev, date: formatted, time: "" }));
                        }}
                        dateFormat="dd-MM-yyyy"
                        className="form-control"
                        placeholderText="Select date"
                        minDate={getTomorrowDate()}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group>
                      <Form.Label><FaClock /> Time *</Form.Label>
                      <Form.Control
                        type="time"
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        required
                        min={minTime}
                        style={{ borderRadius: "12px" }}
                        disabled={!form.date}
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group>
                      <Form.Label>Message (Optional)</Form.Label>
                      <Form.Control
                        as="textarea"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Any specific concerns or notes..."
                        style={{ borderRadius: "12px" }}
                        maxLength={500}
                      />
                    </Form.Group>
                  </Col>

                  {appointmentNote && (
                    <Col xs={12}>
                      <div
                        role="note"
                        style={{
                          background: "#fff8e1",
                          border: "1px solid #ffe08a",
                          borderLeft: "4px solid #f5b301",
                          borderRadius: "8px",
                          padding: "10px 14px",
                          color: "#5c4a00",
                          fontSize: "14px",
                          whiteSpace: "pre-line"
                        }}
                      >
                        <strong>Note: </strong>{appointmentNote}
                      </div>
                    </Col>
                  )}
  
                    <Col xs={12}>
                    <div className="d-grid gap-2 mt-3">
                      <Button type="submit" style={{
                        background: "linear-gradient(90deg, #6e6c75ff, #00464eff)",
                        border: "none",
                        color: "white",
                        fontWeight: "600",
                        fontSize: "16px",
                        padding: "12px 0",
                        borderRadius: "40px",
                        boxShadow: "0px 6px 20px rgba(0,0,0,0.3)",
                        transition: "all 0.3s"
                      }}>
                        🚀 Book Appointment
                      </Button>
                    </div>
                  </Col>
                </Row>
              </Form>
            </Col>
          </Row>
        </Container>
      </div>

      <Footer />
    </>
  );
};

export default Appointment;