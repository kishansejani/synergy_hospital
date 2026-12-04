import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Container, Form, Row, Col, Button, Image } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import logo from "../assets/images/banner/appointment.png";

const BookHealthCheckup = () => {
  const { packageName } = useParams();  

  const [form, setForm] = useState({
    patient_name: "",
    patient_mobile: "",
    patient_email: "",
    appontment_date: "",
    appontment_time: "",
    package_name: "",
    decription: ""
  });

  const [selectedDate, setSelectedDate] = useState(null);

 
  useEffect(() => {
    if (packageName) {
      setForm((prev) => ({
        ...prev,
        package_name: decodeURIComponent(packageName)
      }));
    }
  }, [packageName]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.patient_name.trim())
      return toast.error("Patient name is required");

    if (!/^[6-9]\d{9}$/.test(form.patient_mobile))
      return toast.error("Enter valid 10-digit mobile number");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.patient_email))
      return toast.error("Enter valid email");

    if (!form.appontment_date)
      return toast.error("Please select appointment date");

    if (!form.appontment_time)
      return toast.error("Please select appointment time");

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/save_health_checkup`,
        form,
        {
          headers: { "Content-Type": "application/json" }
        }
      );

      if (response.data.status === "success") {
        toast.success("Health checkup booked successfully");
 
        setForm({
          patient_name: "",
          patient_mobile: "",
          patient_email: "",
          appontment_date: "",
          appontment_time: "",
          package_name: decodeURIComponent(packageName),
          decription: ""
        });

        setSelectedDate(null);
      } else {
        toast.error(response.data.message || "Booking failed");
      }
    } catch (error) {
      console.error(error);
      toast.error("Server error, try again later");
    }
  };

  return (
    <>
      <Header />
 <style>
{`
.health-form-wrapper {
  margin-top: 140px;
  padding: 70px 20px;
  background: linear-gradient(135deg, #eef3f9, #fdfefe);
  min-height: 100vh;
}

.health-card {
  border-radius: 28px;
  overflow: hidden;
  backdrop-filter: blur(14px);
  
}

.health-left {
//background: linear-gradient(160deg, #6cd3ffff, #2fa595ff, #2c5364);
  display: flex;
  align-items: center;
  justify-content: center;
}

.health-left img {
  max-width: 100%;
  filter: drop-shadow(0 20px 30px rgba(0,0,0,0.3));
}

.health-right {
  padding: 55px;
 
}

.health-title {
  font-size: 34px;
  font-weight: 800;
  color: #0a3d62;
  margin-bottom: 5px;
}

.health-subtitle {
  color: #6c757d;
  margin-bottom: 25px;
  font-size: 15px;
}

.package-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #8aceffff, #aad3faff);
  color: #000000ff;
  padding: 10px 18px;
  border-radius: 30px;
  font-weight: 700;
  font-size: 16px;
  margin-bottom: 30px;
  box-shadow: 0 8px 20px rgba(13,110,253,0.15);
}

.input-group-text {
  background: transparent;
  border: none;
  font-size: 18px;
  color: #0d6efd;
}

.form-control {
  border-radius: 16px;
  padding: 14px 14px;
  font-size: 15px;
  border: 1px solid #dde6f1;
}

.form-control:focus {
  box-shadow: 0 0 0 3px rgba(13,110,253,0.15);
  border-color: #0d6efd;
}

.submit-btn {
  background: linear-gradient(135deg, #0d6efd, #00c6ff);
  border: none;
  padding: 16px;
  font-size: 18px;
  font-weight: 800;
  border-radius: 18px;
  transition: all 0.35s ease;
  letter-spacing: 0.5px;
}

.submit-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 40px rgba(13,110,253,0.4);
}

@media(max-width:768px){
  .health-right{
    padding:35px 25px;
  }
  .health-title{
    font-size:28px;
  }
  .health-form-wrapper {
    margin-top: 100px;
    padding: 30px 10px;
  }
}
.react-datepicker-wrapper {
  width: 100%;
}
`}
</style>


<div className="health-form-wrapper">
  <Container>
    
    <Row className="justify-content-center">
      <Col xl={10}>
        <Row className="health-card">
 
          <Col md={5} className="health-left d-none d-md-flex">
            <Image src={logo} fluid />
          </Col>

         
          <Col md={7} className="health-right">
            <h2 className="health-title">Book Health Checkup</h2>
            <div className="health-subtitle">
              Fast • Secure • Trusted Medical Care
            </div>

            <div className="package-pill">
              🏥 {form.package_name}
            </div>

            <Form onSubmit={handleSubmit}>
              <Row className="g-4">

                <Col md={6}>
                  <Form.Control
                    name="patient_name"
                    placeholder="Patient Full Name"
                    value={form.patient_name}
                    onChange={handleChange}
                  />
                </Col>

                <Col md={6}>
                  <Form.Control
                    name="patient_mobile"
                    placeholder="Mobile Number"
                    value={form.patient_mobile}
                    onChange={handleChange}
                    maxLength={10}
                  />
                </Col>

                <Col md={12}>
                  <Form.Control
                    type="email"
                    name="patient_email"
                    placeholder="Email Address"
                    value={form.patient_email}
                    onChange={handleChange}
                  />
                </Col>

                <Col md={6}>
                  <DatePicker
                    selected={selectedDate}
                    onChange={(date) => {
                      setSelectedDate(date);
                      setForm((prev) => ({
                        ...prev,
                        appontment_date: format(date, "yyyy-MM-dd")
                      }));
                    }}
                    minDate={new Date()}
                    placeholderText="Select Date"
                    className="form-control"
                  />
                </Col>

                <Col md={6}>
                  <Form.Control
                    type="time"
                    name="appontment_time"
                    value={form.appontment_time}
                    onChange={handleChange}
                  />
                </Col>

                <Col md={12}>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="decription"
                    placeholder="Message / Special Request"
                    value={form.decription}
                    onChange={handleChange}
                  />
                </Col>

                <Col md={12}>
                  <Button type="submit" className="submit-btn w-100">
                    Confirm Health Checkup Booking →
                  </Button>
                </Col>

              </Row>
            </Form>
          </Col>

        </Row>
      </Col>
    </Row>
  </Container>
</div>


      <Footer />
    </>
  );
};

export default BookHealthCheckup;
