import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import img1 from "../assets/images/banner/e3.png";
import heroBanner from "../assets/images/banners/testimonial.png";
 

export default function InternationalPatients() {
  const [formData, setFormData] = useState({
    patient_name: "",
    patient_mobile: "",
    patient_email: "",
    patient_age: "",
    patient_gender: "",
    decription: "",
    latest_report: null,
    last_medical_prescription: null
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
 
 const MAX_FILE_SIZE = 5 * 1024 * 1024; 

const handleFileChange = (e) => {
  const { name } = e.target;
  const file = e.target.files[0];
  if (!file) return;

  if (file.size > MAX_FILE_SIZE) {
    alert("File size should not exceed 5 MB.");
    e.target.value = ""; 
    return;
  }

  setFormData(prev => ({
    ...prev,
    [name]: file
  }));
};

  
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setMessage({ type: "", text: "" });

  try {
    const formDataToSend = new FormData();
    formDataToSend.append('patient_name', formData.patient_name);
    formDataToSend.append('patient_mobile', formData.patient_mobile);
    formDataToSend.append('patient_email', formData.patient_email);
    formDataToSend.append('patient_age', formData.patient_age);
    formDataToSend.append('patient_gender', formData.patient_gender);
    formDataToSend.append('decription', formData.decription);
    formDataToSend.append('status', '1');
    formDataToSend.append('publish', '1');

    if (formData.latest_report) {
      formDataToSend.append('latest_report', formData.latest_report);
    }

    if (formData.last_medical_prescription) {
      formDataToSend.append(
        'last_medical_prescription',
        formData.last_medical_prescription
      );
    }

    const response = await fetch(
      `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Save_Estimate`,
      {
        method: "POST",
        body: formDataToSend,
      }
    );

    if (!response.ok) {
      throw new Error("API Error");
    }

    setMessage({
      type: "success",
      text: "Your request has been submitted successfully. Our team will contact you within 24–48 hours."
    });

   
    setFormData({
      patient_name: "",
      patient_mobile: "",
      patient_email: "",
      patient_age: "",
      patient_gender: "",
      decription: "",
      latest_report: null,
      last_medical_prescription: null
    });
 
    const fileInput1 = document.getElementById('latest_report');
    const fileInput2 = document.getElementById('last_medical_prescription');
    if (fileInput1) fileInput1.value = '';
    if (fileInput2) fileInput2.value = '';

    window.scrollTo({ top: 0, behavior: 'smooth' });

  } catch (error) {
    console.error("❌ Error:", error);
    setMessage({
      type: "error",
      text: "Failed to submit request. Please try again or contact us directly."
    });
  } finally {
    setLoading(false);
  }
};


  return (
    <>
      <Header />

      <style>
        {`
        body {
          margin: 0;
          font-family: "Poppins", sans-serif;
          background: #f3f7fc;
        }
        .card p a strong, .card p span strong  
        { font-weight:normal; }
        .hero {
          height: 70vh;
          background: linear-gradient(
              rgba(0, 55, 115, 0.6),  
              rgba(0, 55, 115, 0.6)
            );
          display: flex;
          align-items: center;
          justify-content: center;  
          text-align: center;
          color: white;
          padding-top: 80px;
        }

        .hero h1 {
          font-size: 52px;
          line-height: 1.3;
          font-weight: 700;
          text-shadow: 0 4px 10px rgba(0,0,0,0.4);
          animation: fadeInDown 1s ease-out;
        }

        .hero span {
          color: #61dafb;
        }

        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .intro {
          text-align: center;
          padding: 60px 20px;
        }

        .intro h2 {
          font-size: 36px;
          color: #003773;
          font-weight: 700;
        }

        .intro p {
          max-width: 850px;
          margin: auto;
          font-size: 18px;
          color: #444;
          line-height: 1.7;
        }

        .health-trip .container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
          gap: 30px;
          padding: 50px 20px;
          max-width: 1300px;
          margin: auto;
        }

        .card {
          background: rgba(255,255,255,0.9);
          padding: 30px;  
          border-radius: 16px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.08);
          backdrop-filter: blur(8px);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 35px rgba(0,0,0,0.15);
        }

        .card h3 {
          color: #003773;
          font-size: 26px;
          margin-bottom: 15px;
        }

        .card ul li {
          margin: 10px 0;
          line-height: 1.7;
          color: #444;
          font-size: 16px;
        }

        .card a {
          color: #0066cc;
          text-decoration: underline;
        }

        .estimate {
          padding: 60px 20px;
          background: #eef4ff;
          margin-top: 20px;
        }

        .estimate h2 {
          text-align: center;
          font-size: 34px;
          font-weight: 700;
          color: #003773;
        }

        .form-container {
          margin-top: 40px;
          display: flex;
          gap: 40px;
          max-width: 1200px;
          margin: 40px auto 0;
          align-items: flex-start;
        }

        form {
          flex: 1;
          background: white;
          padding: 30px;
          border-radius: 14px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
        }

        .form-group {
          display: flex;
          gap: 15px;
          margin-bottom: 18px;
        }

        .form-group-full {
          margin-bottom: 18px;
        }

        label {
          font-weight: 500;
          color: #003773;
          display: block;
          margin-bottom: 8px;
        }

        input, textarea, select {
          width: 100%;
          padding: 12px;
          border-radius: 6px;
          border: 1px solid #c9d9eb;
          background: #f9fcff;
          font-family: "Poppins", sans-serif;
          font-size: 14px;
        }

        input[type="file"] {
          padding: 10px;
        }

        textarea {
          height: 140px;
          resize: vertical;
        }

        select {
          cursor: pointer;
        }

        .submit-btn {
          width: 100%;
          background: #003773;
          border: none;
          padding: 14px;
          font-size: 18px;
          border-radius: 6px;
          color: white;
          cursor: pointer;
          margin-top: 10px;
          transition: background 0.3s ease;
          font-weight: 600;
        }

        .submit-btn:hover:not(:disabled) {
          background: #0055aa;
        }

        .submit-btn:disabled {
          background: #ccc;
          cursor: not-allowed;
        }
        
        .estimate-image {
          flex: 1;
          margin-top: 250px;
        }

        .estimate-image img {
          width: 100%;
          border-radius: 16px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }

        .alert {
          padding: 15px;
          border-radius: 6px;
          margin-bottom: 20px;
          font-weight: 500;
          animation: slideDown 0.3s ease-out;
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .alert-success {
          background: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }

        .alert-error {
          background: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }

        @media (max-width: 900px) {
          .form-container {
            flex-direction: column;
            gap: 20px;
          }
          .form-group {
            flex-direction: column;
          }
          .estimate-image {
            margin-top: 20px;
          }
          .hero h1 {
            font-size: 36px;
          }
        }

        @media (max-width: 768px) {
          .hero { height: auto; min-height: 80vh; padding: 120px 20px 60px; }
          .hero h1 { font-size: 28px; }
          .intro { padding: 40px 15px; }
          .intro h2 { font-size: 28px; }
          .intro p { font-size: 16px; }
          .health-trip .container { grid-template-columns: 1fr; padding: 30px 15px; }
          .card h3 { font-size: 22px; }
          .card ul li { font-size: 15px; }
          .estimate { padding: 40px 15px; }
          .estimate h2 { font-size: 28px; }
          form { padding: 20px; }
          .submit-btn { font-size: 16px; padding: 12px; }
          .estimate-image { display: none; }
        }
        `}
      </style>

      <section
        className="hero"
        style={{
          marginTop: "80px",          
          paddingTop: "120px",        
          background: `linear-gradient(rgba(0,55,115,0.6), rgba(0,55,115,0.6)), url(${heroBanner}) center/cover no-repeat`,
        }}
      >
        <br /><br />
        <h1>
          TRUSTED by Patients <br />
          <span>from all over the WORLD</span>
        </h1>
      </section>

      <section className="intro">
        <h2>International Patients</h2>
        <p>
          We ensure seamless support for our international patients with
          end-to-end assistance, world-class facilities, and a dedicated team
          to make your healthcare journey stress-free.
        </p>
      </section>

      <section className="health-trip">
        <div className="container">
          <div className="card">
            <h3>Plan Your Health Trip</h3>
            <p>
              Our International Relations Department will ensure smooth medical
              coordination, cost overview, and travel guidance.
            </p>

            <p><strong>Before traveling, please ensure:</strong></p>

            <ul>
              <li> Obtain Visa Invitation Letter for medical travel</li>
              <li> Yellow Fever & OPV Vaccination (if required)</li>
              <li> Carry all medical reports in hand luggage</li>
              <li> Pack medicines for at least 4 days</li>
              <li> Study weather & pack accordingly</li>
              <li> Share your travel itinerary with Synergy</li>
              <li> Synergy staff will receive you at the airport</li>
              <li>
                For Indian regulations visit:
                <br />
                <a href="http://boi.gov.in/content/registration-requirements-foreign-national" target="_blank" rel="noopener noreferrer">
                  Government of India — Registration Requirements
                </a>
              </li>
            </ul>

        <p style={{ marginTop: "15px", lineHeight: "1.8" }}>
  <span>
    📧{" "}
    <a
      href="mailto:sursinh.barad@synergyhospital.co.in"
      style={{ color: "inherit", textDecoration: "none" }}
    >
      <strong>sursinh.barad@synergyhospital.co.in</strong>
    </a>
  </span>
  <br />
  <span>
    📧{" "}
    <a
      href="mailto:shaktisinh.chudasama@synergyhospital.co.in"
      style={{ color: "inherit", textDecoration: "none" }}
    >
      <strong>shaktisinh.chudasama@synergyhospital.co.in</strong>
    </a>
  </span> 
</p>


<p style={{ marginTop: "10px", lineHeight: "1.8" }}>
  <span>
    📞 <strong>+91 95121 40075</strong>
  </span>
  <br />
  <span>
    📞 <strong>+91 95121 40051</strong>
  </span> 
  
</p>

          </div>

          <div className="card">
            <h3>Facilities for International Patients</h3>

            <ul>
              <li> Pre-arrival tele-consultation</li>
              <li> Visa Support Documentation</li>
              <li> Dedicated Relationship Manager</li>
              <li> Hotel & Guest House Arrangement</li>
              <li> Complimentary Airport Transfers</li>
              <li> All forms of payment accepted</li>
              <li> Local travel & tourism assistance</li>
              <li> Interpreter services available</li>
            </ul>
          </div>
        </div>
      </section>
 
      <section className="estimate">
        <h2>Get An Estimate</h2><br />

        <div className="form-container">
          <form onSubmit={handleSubmit}>
            {message.text && (
              <div className={`alert alert-${message.type}`}>
                {message.text}
              </div>
            )}

            <div className="form-group">
              <div style={{ flex: 1 }}>
                <label>Patient Name *</label>
                <input 
                  type="text" 
                  name="patient_name"
                  value={formData.patient_name}
                  onChange={handleChange}
                  placeholder="Enter patient name" 
                  required 
                />
              </div>
              <div style={{ flex: 1 }}>
                <label>Mobile No. *</label>
                <input 
                  type="tel" 
                  name="patient_mobile"
                  value={formData.patient_mobile}
                  onChange={handleChange}
                  placeholder="Enter mobile number" 
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <div style={{ flex: 1 }}>
                <label>Email *</label>
                <input 
                  type="email" 
                  name="patient_email"
                  value={formData.patient_email}
                  onChange={handleChange}
                  placeholder="Enter email address" 
                  required 
                />
              </div>
              <div style={{ flex: 1 }}>
                <label>Age *</label>
                <input 
                  type="number" 
                  name="patient_age"
                  value={formData.patient_age}
                  onChange={handleChange}
                  placeholder="Enter age" 
                  min="1"
                  max="150"
                  required 
                />
              </div>
            </div>

           <div className="form-group-full">
  <label>Latest Report (Optional)</label>
  <input 
    type="file" 
    id="latest_report"
    name="latest_report"
    onChange={handleFileChange}
    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
  />
</div>

<div className="form-group-full">
  <label>Last Medical Prescription (Optional)</label>
  <input 
    type="file" 
    id="last_medical_prescription"
    name="last_medical_prescription"
    onChange={handleFileChange}
    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
  />
</div>


            <div className="form-group-full">
              <label>Message / Description</label>
              <textarea 
                name="decription"
                value={formData.decription}
                onChange={handleChange}
                placeholder="Enter your medical concerns or questions..."
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Request"}
            </button>
          </form>

          <div className="estimate-image"> 
            <img src={img1} alt="Medical consultation" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}