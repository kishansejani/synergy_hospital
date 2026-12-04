import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/package/specialities.jpg";

const API_DOCTORS_URL = `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Speciality/api_speciality_doctors`;

const SpecialityDetail = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [speciality, setSpeciality] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (name) {
      setLoading(true);
      setError(null);

      const decodedName = decodeURIComponent(name);
      const cleanedName = decodedName.trim();

      console.log("🔍 Fetching doctors for:", cleanedName);

      axios.get(`${API_DOCTORS_URL}/${encodeURIComponent(cleanedName)}`)
        .then(res => {
          console.log("📡 API Response:", res.data);

          if (res.data.status === "success" && res.data.data) {
            setDoctors(res.data.data);
            setSpeciality({ name: res.data.speciality });
            console.log("✅ Found", res.data.data.length, "doctors");
          } else {
            setDoctors([]);
            setSpeciality({ name: cleanedName });
            setError(res.data.message || "No doctors found for this speciality");
            console.log("⚠️", res.data.message);
          }
          setLoading(false);
        })
        .catch(err => {
          console.error("❌ API Error:", err);
          console.error("Error Response:", err.response?.data);
          setError("Failed to load doctors. Please try again.");
          setSpeciality({ name: cleanedName });
          setDoctors([]);
          setLoading(false);
        });
    }
  }, [name]);

  const handleDoctorClick = (doctorId) => {
    navigate(`/doctor/${doctorId}`);
  };


  const getGridClass = (count) => {
    if (count <= 3) {
      return "doctors-grid center-small";
    } else if (count === 5) {
      return "doctors-grid five-doctors";
    } else if (count === 6) {
      return "doctors-grid six-doctors";
    } else if (count === 7) {
      return "doctors-grid center-small";
    } else if (count === 8) {
      return "doctors-grid eight-doctors";
    } else {
      return "doctors-grid";
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div style={{
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          color: '#005b89'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '5px solid #f3f3f3',
            borderTop: '5px solid #005b89',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}></div>
          <p style={{ marginTop: '20px' }}>Loading doctors...</p>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
        <Footer />
      </>
    );
  }

  return (
    <div style={{ overflowX: "hidden", width: "100%" }}>
      <Header />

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
          padding: 10px 0;
          background: linear-gradient(90deg, #064972, #064972, #064972);
          color: #ffffff;
          padding-left: 20px;
          padding-right: 20px;
        }
        .page-header__bottom h3 {
          margin: 0;
          font-size: 32px;
          font-weight: 700;
          color: #ffffff;
        }
        .thm-breadcrumb {
          padding: 0;
          margin: 0;
          list-style: none;
        }
        .thm-breadcrumb li {
          display: inline-block;
          font-size: 18px;
          font-weight: 600;
          color: #ffffff;
        }
        .thm-breadcrumb li a {
          font-weight: 600;
          color: #ffffff;
          text-decoration: none;
        }

        .error-banner {
          background: #fff3cd;
          border-left: 4px solid #ffc107;
          padding: 15px 20px;
          margin: 20px auto;
          max-width: 1200px;
          border-radius: 5px;
        }
        
        .error-banner p {
          margin: 0;
          color: #856404;
          font-size: 16px;
        }

        .doctors-section {
          padding: 100px 0;
          background: #fafafa;
        }
        
        .section-header {
          text-align: center;
          margin-bottom: 60px;
        }
        
        .section-header h2 {
          font-size: 36px;
          font-weight: 700;
          color: #005b89;
          margin-bottom: 10px;
        }
        
        .section-header p {
          font-size: 18px;
          color: #666;
        }

        .containerac {
          padding: 14px;
        }

        /* Grid layouts - matching OurTeam exactly */
        .doctors-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(260px, 1fr));
          gap: 40px;
          justify-content: center;
          max-width: 1400px;
          margin: 0 auto;
        }

        .doctors-grid.center-small {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 40px;
        }

        /* 5 doctors: 4 in first row, 1 centered in second */
        .doctors-grid.five-doctors {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .doctors-grid.five-doctors .doctor-card:nth-child(5) {
          grid-column: 2 / 4;
          justify-self: center;
        }

        /* 6 doctors */
        .doctors-grid.six-doctors {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .doctors-grid.six-doctors .doctor-card:nth-child(1),
        .doctors-grid.six-doctors .doctor-card:nth-child(2),
        .doctors-grid.six-doctors .doctor-card:nth-child(3),
        .doctors-grid.six-doctors .doctor-card:nth-child(4) {
          flex: 0 0 calc(25% - 30px);
        }

        .doctors-grid.six-doctors .doctor-card:nth-child(5),
        .doctors-grid.six-doctors .doctor-card:nth-child(6) {
          flex: 0 0 calc(25% - 30px);
        }

        /* 7 doctors: 4 in first row, 3 centered in second row */
        .doctors-grid.seven-doctors {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .doctors-grid.seven-doctors > div:nth-child(-n+4) {
          grid-column: span 3;
        }

        .doctors-grid.seven-doctors > div:nth-child(5) {
          grid-column: 2 / 5;
        }

        .doctors-grid.seven-doctors > div:nth-child(6) {
          grid-column: 5 / 8;
        }

        .doctors-grid.seven-doctors > div:nth-child(7) {
          grid-column: 8 / 11;
        }

        /* 8 doctors */
        .doctors-grid.eight-doctors {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .doctors-grid.eight-doctors .doctor-card:nth-child(-n+5) {
          flex: 0 0 calc(25% - 30px);
        }

        .doctors-grid.eight-doctors .doctor-card:nth-child(n+6) {
          flex: 0 0 calc(25% - 30px);
        }

        .doctor-card {
          background: #e8f4f8;
          border-radius: 20px;
          padding: 25px 20px;
          text-align: center;
          transition: all 0.4s ease;
          max-width: 300px;
          width: 100%;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .doctor-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(0, 163, 200, 0.1), rgba(0, 119, 182, 0.1));
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: 0;
        }

        .doctor-card:hover::before {
          opacity: 1;
        }

        .doctor-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 163, 200, 0.15);
        }

        .doctor-card-image-wrapper {
          width: 220px;
          height: 220px;
          margin: 0 auto 20px;
          border-radius: 50%;
          overflow: hidden;
          border: 5px solid #fff;
          position: relative;
          z-index: 1;
        }

        .doctor-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 10%;
          transition: transform 0.5s ease;
          border: 4px solid #00a3c8;
          border-radius: 50%;
          padding: 1px;
          background: #fff;
        }

        .doctor-card:hover img {
          transform: scale(1.1);
        }

        .doctor-info {
          position: relative;
          z-index: 1;
        }

        .doctor-info h3 {
          font-size: 20px;
          color: #222 !important;
          margin-bottom: 6px;
          transition: color 0.3s ease;
          padding-bottom: 5px;
        }

        .doctor-card:hover .doctor-info h3 {
          color: #166fa1;
        }

        .doctor-specialty { 
          color: #64748b !important;
        font-size: 14px !important;
        line-height: 25px !important;
        transition: color 0.3s ease;
        font-weight: 500;
        padding-bottom: 10px;
        }

        .doctor-card:hover .doctor-specialty {
          color: #0077b6;
        }

        .doctor-info h3,
        .doctor-info p {
          margin: 5px 0;
        }
        
        .doctor-name {
          margin-bottom: 6px;
        }
        
        .doctor-qualification {
          margin-bottom: 6px;
          font-weight: 600;
            color: #222 !important;
            font-size: 13px !important;
            line-height: 25px !important;
        }
        
        .doctor-specialty {
          margin-bottom: 6px;
          font-size: 15px;
          color: #64748b;
        }
        .view-profile-btn
        {
            margin-right:10px;
        }
        .view-profile-btn, .book-appointment {
          margin-top: 15px;
          padding: 7px 12px;
          display: inline-block;
          border: none;
          border-radius: 5px; 
          font-size: 14px;
          cursor: pointer;
          opacity: 1;
          transform: translateY(10px);
          transition: all 0.3s ease;
          position: relative;
          z-index: 1;
          background: #166fa1;
          color: white;
          text-shadow: 0.5px 0px #fff;
          text-decoration: none;
        }
        
        
        .view-profile-btn:hover, .book-appointment:hover
        {
            background: #166fa1;
              color: #fff;
              text-shadow: 0.5px 0px #fff;
              box-shadow: 0 4px 7px #222;
        }

        .no-doctors {
          text-align: center;
          padding: 80px 20px;
        }
        
        .no-doctors-icon {
          font-size: 80px;
          color: #ccc;
          margin-bottom: 20px;
        }
        
        .no-doctors h3 {
          font-size: 24px;
          color: #666;
          margin-bottom: 10px;
        }
        
        .no-doctors p {
          font-size: 16px;
          color: #999;
        }

        @media (max-width: 1200px) {
          .doctors-grid {
            grid-template-columns: repeat(3, minmax(260px, 1fr));
          }

          .doctors-grid.five-doctors {
            grid-template-columns: repeat(3, 1fr);
          }

          .doctors-grid.five-doctors .doctor-card:nth-child(5) {
            grid-column: 2 / 3;
          }

          .doctors-grid.six-doctors .doctor-card,
          .doctors-grid.eight-doctors .doctor-card {
            flex: 0 0 calc(33.333% - 27px);
          }
        }

        @media (max-width: 900px) {
          .doctors-grid {
            grid-template-columns: repeat(2, minmax(260px, 1fr));
          }

          .doctors-grid.five-doctors {
            grid-template-columns: repeat(2, 1fr);
          }

          .doctors-grid.five-doctors .doctor-card:nth-child(5) {
            grid-column: 1 / 3;
          }

          .doctors-grid.six-doctors .doctor-card,
          .doctors-grid.eight-doctors .doctor-card {
            flex: 0 0 calc(50% - 20px);
          }
        }

        @media (max-width: 768px) {
          .page-header { height: 180px; margin-top: 140px !important; }
          .page-header__bg { top: 0 !important; }
          .page-header__bottom { flex-direction: column; text-align: center; gap: 8px; padding: 15px 20px; }
          .page-header__bottom h3 { font-size: 24px; color: #fff; }
          .thm-breadcrumb { display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: 4px; }
          .thm-breadcrumb li { font-size: 14px; color: #fff; }
          .thm-breadcrumb li a { font-size: 14px; color: #fff; }
          .section-header { margin-bottom: 30px; }
          .section-header h2 { font-size: 28px; }
          .doctors-section { padding: 50px 0; }
          
          .doctors-grid,
          .doctors-grid.center-small,
          .doctors-grid.five-doctors,
          .doctors-grid.six-doctors,
          .doctors-grid.seven-doctors,
          .doctors-grid.eight-doctors {
            display: grid !important;
            grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)) !important;
            gap: 20px;
            justify-content: center;
          }

          .doctors-grid .doctor-card,
          .doctors-grid.six-doctors .doctor-card,
          .doctors-grid.eight-doctors .doctor-card {
            flex: none !important;
            max-width: 280px;
            margin: 0 auto;
          }

          .doctors-grid.five-doctors .doctor-card:nth-child(5),
          .doctors-grid.seven-doctors > div:nth-child(n) {
            grid-column: auto !important;
          }

          .doctor-card-image-wrapper {
            width: 160px;
            height: 160px;
            margin-bottom: 15px;
          }

          .view-profile-btn, .book-appointment {
            display: block;
            width: 100%;
            margin-right: 0 !important;
            margin-top: 10px;
            transform: none !important;
            text-align: center;
            box-sizing: border-box;
          }
        }
      `}</style>

      <section className="page-header mt-5">
        <div
          className="page-header__bg"
          style={{ backgroundImage: `url(${headerImg})` }}
        />
      </section>

      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>{speciality?.name || 'Speciality'}</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li>
              <a href="/">Home</a> / {speciality?.name || 'Speciality'}
            </li>
          </ul>
        </div>
      </section>

      {error && (
        <div className="error-banner">
          <p>⚠️ {error}</p>
        </div>
      )}

      <section className="doctors-section">
        <div className="containerac">
          <div className="section-header">
            <h2>Our {speciality?.name} Doctors</h2>
            <p>Meet our highly qualified specialists</p>
          </div>

          {doctors.length > 0 ? (
            <div className={getGridClass(doctors.length)}>
              {doctors.map((doctor) => (
                <div
                  className="doctor-card"
                  key={`${doctor.id}-${doctor.category_id || doctor.id}`}
                  onClick={() => handleDoctorClick(doctor.id)}
                >
                  <div className="doctor-card-image-wrapper">
                    <img
                      src={doctor.image_url}
                      alt={doctor.name}
                      onError={(e) => {
                        e.target.src = "/assets/images/doctors/default-image.JPG";
                      }}
                    />
                  </div>

                  <div className="doctor-info">
                    <h3 className="doctor-name">{doctor.name}</h3>

                    <p className="doctor-qualification">
                      {doctor.qualification}
                    </p>

                    <p className="doctor-specialty">
                      {doctor.specialty}
                    </p>

                    <a className="view-profile-btn">
                      <span>View Profile</span>
                    </a>
                    <a href={`/appointment?doctor=${doctor.id}`} className="book-appointment">
                      <span>Book Appointment</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-doctors">
              <div className="no-doctors-icon">👨‍⚕️</div>
              <h3>No Doctors Available</h3>
              <p>Currently, there are no doctors registered under this speciality.</p>
              <p style={{ marginTop: '10px', fontSize: '14px', color: '#bbb' }}>
                Please check back later or contact the administration.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SpecialityDetail;