import React, { useState, useEffect } from "react";
import headerImg from "../assets/images/package/career.jpg";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  Briefcase,
  MapPin,
  Users,
  GraduationCap,
  Phone,
  X,
  Stethoscope,
  CheckCircle,
  AlertCircle
} from "lucide-react";

const API_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/career/api_career_positions`;
const SUBMIT_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Apply_Job/submit_application`;

export default function Career() {
  const [showView, setShowView] = useState(false);
  const [showApply, setShowApply] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [notification, setNotification] = useState({ show: false, type: '', message: '' });
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    qualification: '',
    currentLocation: '',
    totalExperience: '',
    currentCTC: '',
    optionalInfo: '',
    resume: null
  });

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setJobs(data.data);
          if (data.data.length > 0) {
            setSelectedJob(data.data[0]);
          }
        }
      })
      .catch(err => console.error("API Error:", err));
  }, []);


  useEffect(() => {
    if (notification.show) {
      const timer = setTimeout(() => {
        setNotification({ show: false, type: '', message: '' });
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const showNotification = (type, message) => {
    setNotification({ show: true, type, message });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewClick = (job) => {
    setSelectedJob(job);
    setShowView(true);
  };

  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setShowApply(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      resume: e.target.files[0]
    }));
  };

  const handleSubmit = () => {
    const submitData = new FormData();
    submitData.append('position', selectedJob?.title || '');
    submitData.append('fullName', formData.fullName);
    submitData.append('phone', formData.phone);
    submitData.append('email', formData.email);
    submitData.append('qualification', formData.qualification);
    submitData.append('currentLocation', formData.currentLocation);
    submitData.append('totalExperience', formData.totalExperience);
    submitData.append('currentCTC', formData.currentCTC);
    submitData.append('optionalInfo', formData.optionalInfo);
    if (formData.resume) {
      submitData.append('resume', formData.resume);
    }

    fetch(SUBMIT_URL, {
      method: 'POST',
      body: submitData
    })
      .then(res => res.json())
      .then(data => {
        if (data.status === "ok") {
          showNotification('success', data.message || 'Application submitted successfully!');
          setShowApply(false);
          setFormData({
            fullName: '', phone: '', email: '', qualification: '', currentLocation: '',
            totalExperience: '', currentCTC: '', optionalInfo: '', resume: null
          });
        } else {
          showNotification('error', data.message || 'Failed to submit application. Please try again.');
        }
      })
      .catch(err => {
        console.error("Submit Error:", err);
        showNotification('error', 'Error submitting application. Please check your connection and try again.');
      });
  };

  return (
    <>
      <Header />


      {notification.show && (
        <div style={{
          position: 'fixed',
          top: '100px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10000,
          width: '90%',
          maxWidth: '600px',
          animation: 'slideDown 0.3s ease'
        }}>
          <style>{`
            @keyframes slideDown {
              from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
              to { opacity: 1; transform: translateX(-50%) translateY(0); }
            }
          `}</style>
          <div style={{
            background: notification.type === 'success' ? '#d4edda' : '#f8d7da',
            border: `1px solid ${notification.type === 'success' ? '#c3e6cb' : '#f5c6cb'}`,
            color: notification.type === 'success' ? '#155724' : '#721c24',
            padding: '15px 20px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            {notification.type === 'success' ? (
              <CheckCircle size={24} color="#155724" />
            ) : (
              <AlertCircle size={24} color="#721c24" />
            )}
            <span style={{ flex: 1, fontWeight: 500 }}>{notification.message}</span>
            <button
              onClick={() => setNotification({ show: false, type: '', message: '' })}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '4px'
              }}
            >
              <X size={20} color={notification.type === 'success' ? '#155724' : '#721c24'} />
            </button>
          </div>
        </div>
      )}

      <section className="page-header mt-5">
        <style>{`
          .page-header {
            position: relative;
            display: block;
            overflow: hidden;
            z-index: 1;
            height: 440px;
          }
          .page-header__bg {
            position: absolute;
            top: 100px;
            left: 0;
            right: 0;
            bottom: 0;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center;
            z-index: -1;
          }
          .page-header__bottom {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: linear-gradient(90deg, #064972, #064972);
            color: #fff;
            padding: 12px 20px;
          }
          .page-header__bottom h3 {
            margin: 0;
            font-size: 32px;
            font-weight: 700;
          }
          .thm-breadcrumb {
            padding: 0;
            margin: 0;
            list-style: none;
          }
          .thm-breadcrumb li a {
            color: #fff;
            font-weight: 600;
          }
        `}</style>

        <div
          className="page-header__bg"
          style={{ backgroundImage: `url(${headerImg})` }}
        />
      </section>

      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>Careers</h3>
          <ul className="thm-breadcrumb">
            <li>
              <a href="/">Home / Careers</a>
            </li>
          </ul>
        </div>
      </section>

      <div className="career-page">
        <style>{`
          body {
            margin: 0;
            font-family: Arial, sans-serif;
          }

          .container {
            max-width: 1100px;
            margin: auto;
            padding: 60px 20px;
          }

          .cv-wrapper {
            display: flex;
            justify-content: center;
          }

          .intro-box {
            background: #fff;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.08);
            margin-bottom: 60px;
          }

          .intro-box h2 {
            color: #1e3a8a;
            margin-bottom: 15px;
          }

          .job-listings {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 25px;
            margin-bottom: 40px;
          }

          .job-card {
            background: #fff;
            border: 2px solid #e5e7eb;
            border-radius: 12px;
            padding: 25px;
            transition: all 0.3s ease;
            cursor: pointer;
          }

          .job-card:hover {
            border-color: #14b8a6;
            box-shadow: 0 8px 20px rgba(20,184,166,0.15);
            transform: translateY(-4px);
          }

          .job-card h3 {
            color: #1e3a8a;
            font-size: 20px;
            margin-bottom: 15px;
          }

          .job-card-info {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 10px;
            color: #555;
            font-size: 14px;
          }

          .job-card-actions {
            display: flex;
            gap: 10px;
            margin-top: 20px;
          }

          .btn-view {
          
            
            padding: 7px 15px;
            border: none;
            border-radius: 5px;
             
            font-size: 14px;
            
            color: white;
            text-shadow: 0.5px 0px #fff;
            font-weight: normal !important;
            background: #166fa1 !important;
            transition: all 0.3s ease;
          }
 
         .btn-view:hover  {
            background: #166fa1;
            color: #fff;
            text-shadow: 0.5px 0px #fff;
            box-shadow: 0 4px 7px #222;
        }

          .btn-apply { 
            
             padding: 7px 15px;
            border: none;
            border-radius: 5px;
             
            font-size: 14px;
            
            color: white;
            text-shadow: 0.5px 0px #fff;
            font-weight: normal !important;
            background: #14b8a6 !important;
            transition: all 0.3s ease;
            
            
          }

          .btn-apply:hover {
           background: #0d9488;
            color: #fff;
            text-shadow: 0.5px 0px #fff;
            box-shadow: 0 4px 7px #222;
          }

          .modal-bg {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.65);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            padding: 20px;
            overflow-y: auto;
          }

          .modal-box {
            background: #fff;
            width: 100%;
            max-width: 1100px;
            max-height: 90vh;
            border-radius: 10px;
            overflow: hidden;
            margin: auto;
            position: relative;
          }

          .modal-header {
            background: #1e3a8a;
            color: #fff;
            padding: 20px 25px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .modal-header h3 {
            margin: 0;
            font-size: 24px;
          }

          .modal-body {
            padding: 30px;
            max-height: calc(90vh - 80px);
            overflow-y: auto;
          }

          .view-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 30px;
            align-items: start;
          }

          .info-cards {
            border: 2px solid #14b8a6;
            padding: 25px;
            border-radius: 10px;
            background: #f0fdfa;
            display: flex;
            flex-direction: column;
          }

          .info-row {
            display: flex;
            align-items: center;
            gap: 10px;
            line-height: 4.6;
            margin-top: 10px
            margin-bottom: 18px;
            font-size: 15px;
          }

          .info-rows:last-child {
            margin-bottom: 0;
          }

          .form-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }

          .form-group label {
            display: block;
            font-weight: 600;
            margin-bottom: 8px;
            font-size: 14px;
            color: #333;
          }

          .form-group input,
          .form-group textarea {
            width: 100%;
            padding: 10px 12px;
            border: 1px solid #d1d5db;
            border-radius: 6px;
            font-size: 14px;
            box-sizing: border-box;
          }

          .form-group textarea {
            resize: vertical;
            min-height: 80px;
          }

          .full {
            grid-column: span 2;
          }

          .file-input {
            border: 2px dashed #14b8a6;
            padding: 14px;
            border-radius: 6px;
            background: #f0fdfa;
            display: inline-block;
          }

          .file-input input[type="file"] {
            border: none;
            padding: 0;
          }

          .btn-green {
            background: #14b8a6;
            color: #fff;
            padding: 12px 28px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 600;
          }

          @media (max-width: 768px) {
            .view-grid,
            .form-grid {
              grid-template-columns: 1fr;
            }
            .job-listings {
              grid-template-columns: 1fr;
            }
            .page-header { height: 260px !important; }
            .page-header__bg { top: 70px !important; }
            .page-header__bottom { flex-direction: column !important; text-align: center; gap: 8px; padding: 15px 10px; }
            .page-header__bottom h3 { font-size: 24px; }
            .thm-breadcrumb li a { font-size: 14px; }
          }
        `}</style>

        <div className="container">
          <div className="intro-box">
            <h2>Career</h2>
            <p>
              Synergy Superspeciality is committed to clinical excellence through nurturing talent and providing world class infrastructure and medical technology. We believe that a content employee is high in commitment, motivation and can provide best patient care. We provide an environment that encourages the professional and personal growth.

              If you are passionate about caring for people and want to excel in the clinical field then Synergy Superspeciality Hospital is an ideal place for you.
            </p>
          </div>

          {jobs.length > 0 ? (
            <div className="job-listings">
              {jobs.map((job) => (
                <div key={job.id} className="job-card">
                  <h3>{job.title}</h3>
                  <div className="job-card-info">
                    <Briefcase size={16} color="#14b8a6" />
                    <span>{job.department}</span>
                  </div>
                  <div className="job-card-info">
                    <MapPin size={16} color="#14b8a6" />
                    <span>{job.location}</span>
                  </div>
                  <div className="job-card-info">
                    <Users size={16} color="#14b8a6" />
                    <span>{job.experience}</span>
                  </div>
                  <div className="job-card-actions">
                    <button className="btn-view" onClick={() => handleViewClick(job)}>
                      View Details
                    </button>
                    <button className="btn-apply" onClick={() => handleApplyClick(job)}>
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              No job openings available at the moment.
            </p>
          )}
        </div>

        {showView && selectedJob && (
          <Modal title="Job Description" onClose={() => setShowView(false)}>
            <div className="view-grid">
              <div className="info-cards">
                <div className="info-row">
                  <Briefcase size={20} color="#14b8a6" />
                  <span><strong>Department:</strong> {selectedJob.department}</span>
                </div>
                <div className="info-row">
                  <MapPin size={20} color="#14b8a6" />
                  <span><strong>Location:</strong> {selectedJob.location}</span>
                </div>
                <div className="info-row">
                  <Users size={20} color="#14b8a6" />
                  <span><strong>Experience:</strong> {selectedJob.experience}</span>
                </div>
                <div className="info-row">
                  <GraduationCap size={20} color="#14b8a6" />
                  <span><strong>Qualification:</strong> {selectedJob.qualification}</span>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: "22px", color: "#1e3a8a", marginBottom: "15px" }}>
                  {selectedJob.title}
                </h3>

                <p style={{ fontSize: "16px", lineHeight: "1.6", marginBottom: "15px" }}>
                  <strong>NABH Accredited</strong> Superspeciality Hospital.
                </p>

                <p style={{ marginBottom: "15px", fontSize: "15px" }}>
                  <strong>Email:</strong> <span style={{ color: "#1d4ed8" }}>hrhead@synergyhospital.co.in</span>
                </p>

                <p style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", marginBottom: "20px" }}>
                  <Phone size={18} color="#14b8a6" /> +91 95121 40046
                </p>

                {selectedJob.description && (
                  <div style={{ marginTop: "20px", padding: "15px", background: "#f9fafb", borderRadius: "8px" }}>
                    <strong>Description:</strong>
                    <p style={{ marginTop: "10px", lineHeight: "1.6" }}>{selectedJob.description}</p>
                  </div>
                )}

                <button
                  className="btn-green"
                  style={{ padding: "12px 35px", marginTop: "20px" }}
                  onClick={() => {
                    setShowView(false);
                    setShowApply(true);
                  }}
                >
                  Apply Now
                </button>
              </div>
            </div>
          </Modal>
        )}

        {showApply && selectedJob && (
          <Modal title={`Apply for ${selectedJob.title}`} onClose={() => setShowApply(false)}>
            <div>
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Mobile No. *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Qualification *</label>
                  <input
                    type="text"
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Current Location</label>
                  <input
                    type="text"
                    name="currentLocation"
                    value={formData.currentLocation}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Total Experience</label>
                  <input
                    type="text"
                    name="totalExperience"
                    value={formData.totalExperience}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Current CTC</label>
                  <input
                    type="text"
                    name="currentCTC"
                    value={formData.currentCTC}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group full">
                  <label>Additional Information</label>
                  <textarea
                    name="optionalInfo"
                    value={formData.optionalInfo}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group full">
                  <label>Upload Resume (PDF/DOC)</label>
                  <div className="file-input">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                    />
                  </div>
                </div>
                <div className="full">
                  <button onClick={handleSubmit} className="btn-green" style={{ padding: "12px 35px" }}>
                    Submit Application
                  </button>
                </div>
              </div>
            </div>
          </Modal>
        )}
      </div>

      <Footer />
    </>
  );
}

const Modal = ({ title, children, onClose }) => (
  <div className="modal-bg" onClick={onClose}>
    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        <h3>{title}</h3>
        <X size={28} style={{ cursor: "pointer" }} onClick={onClose} />
      </div>
      <div className="modal-body">{children}</div>
    </div>
  </div>
);