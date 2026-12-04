import React, { useState, useEffect } from "react";
import hospitalImg from "../assets/images/package/academic.jpg";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import headerImg from "../assets/images/package/academic.jpg";
import headerImg1 from "../assets/images/package/General Ward.jpg";
import headerImg2 from "../assets/images/package/Special Room.jpg";
import headerImg3 from "../assets/images/package/Suit Room.jpg";

const API_URL =
  `${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/facility/api_facilities`;

 
const rooms = [
  {
    id: 1,
    image: headerImg1,
    title: "General Room",
    content: "Spacious, modern, and equipped with all comforts."
  },
  {
    id: 2,
    image: headerImg2,
    title: "Special Room",
    content: "Advanced monitoring and 24/7 medical support."
  },
  {
    id: 3,
    image: headerImg3,
    title: "Suite room",
    content: "Privacy and luxury for a comfortable stay."
  }
];

const RoomFacilitiesSection = () => {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => {
        if (res.data.status === "success") {
          setFacilities(res.data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  const getIcon = (name) => {
    const iconMap = {
      bed: "fa-hospital",
      icu: "fa-procedures",
      cathlab: "fa-heartbeat",
      probe: "fa-microscope",
      angioplasty: "fa-stethoscope",
      operation: "fa-syringe",
      theatre: "fa-syringe",
      ecmo: "fa-lungs",
      dialysis: "fa-water",
      crrt: "fa-water",
      pneumatic: "fa-recycle",
      physiotherapy: "fa-walking",
      rehabilitation: "fa-walking",
      mri: "fa-x-ray",
      "ct scan": "fa-x-ray",
      pharmacy: "fa-pills",
      emergency: "fa-ambulance",
      transfer: "fa-bed",
      lift: "fa-elevator",
      ambulance: "fa-first-aid",
      homecare: "fa-home"
    };

    const lowerName = name.toLowerCase();
    for (const [key, icon] of Object.entries(iconMap)) {
      if (lowerName.includes(key)) {
        return icon;
      }
    }
    return "fa-check-circle";
  };

  return (
    <>
    <Header />

     <section className="page-header mt-5">
      <style>{`
        .page-header {
          position: relative;
          display: block;
          overflow: hidden;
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
          padding: 12px 20px;
          background: linear-gradient(90deg, #064972, #064972);
          color: #fff;
        }
        .page-header__bottom h3 {
          margin: 0;
          font-size: 32px;
          font-weight: 700;
        }
        .thm-breadcrumb li {
          display: inline-block;
          font-size: 16px;
           margin-top: 10px;
          font-weight: 600;
        }
        .thm-breadcrumb li a {
          color: #fff;
          margin-top: 10px;
          text-decoration: none;
        }
      `}</style>

      <div
        className="page-header__bg"
        style={{ backgroundImage: `url(${headerImg})` }}
      ></div>
    </section>

    <section className="containeraa">
      <div className="page-header__bottom">
        <h3>Inpatient Services</h3>
        <ul className="thm-breadcrumb list-unstyled">
          <li>
            <a href="/">Home</a> / Inpatient Services
          </li>
        </ul>
      </div>
    </section>
    <section className="facilities-section">
      <style>{`
        .facilities-section {
          position: relative;
          padding: 50px 15px;
          background: #f8faff;
          font-family: 'Poppins', sans-serif;
        }

        /* Rooms Section */
        .rooms-wrapper {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 25px;
          margin-bottom: 60px;
        }
        .room-card {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 15px 35px rgba(0,0,0,0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          background: rgba(255,255,255,0.25);
          backdrop-filter: blur(15px);
        }
        .room-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 25px 45px rgba(0,0,0,0.15);
        }
        .room-card img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-top-left-radius: 20px;
          border-top-right-radius: 20px;
        }
        .room-content {
          padding: 20px;
          text-align: center;
        }
        .room-content h4 {
          font-size: 22px;
          margin-bottom: 10px;
          color: #0fa9a3;
        }
        .room-content p {
          font-size: 16px;
          color: #475569;
          line-height: 1.5;
        }

        /* Facilities Section */
        .animated-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          z-index: -1;
          background: radial-gradient(circle at top left,#eaf6ff,#ffffff);
        }
        .bg-icon {
          position: absolute;
          font-size: 55px;
          color: rgba(0,180,255,0.15);
          animation: floatIcons 12s infinite ease-in-out;
          z-index: -1;
        }
        .icon1 { top:15%; left:10%; animation-delay:0s; }
        .icon2 { top:40%; right:12%; animation-delay:2s; }
        .icon3 { bottom:15%; left:18%; animation-delay:4s; }
        .icon4 { top:70%; right:25%; animation-delay:6s; }
        .icon5 { bottom:25%; right:5%; animation-delay:8s; }

        @keyframes floatIcons {
          0% { transform:translateY(0) rotate(0deg); opacity:0.4; }
          50% { transform:translateY(-35px) rotate(10deg); opacity:0.7; }
          100% { transform:translateY(0) rotate(0deg); opacity:0.4; }
        }

        .section-title-box {
          text-align: center;
          margin-bottom: 40px;
        }
        .section-title-tagline {
          font-size: 18px;
          font-weight: 750;
          letter-spacing: 2px;
          background: linear-gradient(135deg, #0fa9a3, #1f06ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 10px;
          display: inline-block;
          text-transform: uppercase;
        }
        .section-title-heading {
          font-size: 36px;
          font-weight: 700;
          line-height: 1.3;
          background: linear-gradient(90deg, #000000ff, #009C9C);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .section-title-underline {
          width: 60px;
          height: 4px;
          background: linear-gradient(90deg, #00A5A5, #0077FF);
          margin: 14px auto 0;
          border-radius: 10px;
        }

        .facility-wrapper {
          display:flex;
          justify-content:center;
          align-items:center;
        }
    .section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          font-size: 18px;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
        .facility-content {
          width:100%;
          max-width:1200px;
          padding:40px 50px;
          border-radius:25px;
          background:rgba(255,255,255,0.25);
          backdrop-filter:blur(15px);
          border:1px solid rgba(0,180,255,0.20);
          box-shadow:0 15px 35px rgba(0,0,0,0.15);
          animation:fadeUp 1s ease forwards;
          opacity:0;
        }

        @keyframes fadeUp {
          from { opacity:0; transform:translateY(40px); }
          to { opacity:1; transform:translateY(0); }
        }

        .facility-heading {
          font-size:30px;
          color:#1e293b;
          text-align:center;
          font-weight:700;
          margin-bottom:25px;
        }

        .facility-list {
          list-style:none;
          margin:0;
          padding:0;
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:15px 40px;
        }

        .facility-list li {
          font-size:17px;
          color:#475569;
          padding-bottom:12px;
          border-bottom:1px solid rgba(0,0,0,0.08);
          display:flex;
          align-items:center;
          gap:12px;
          transition:0.3s ease;
        }

        .facility-list li i {
          font-size:20px;
          color:#00bfff;
        }

        .facility-list li:hover {
          color:#0284c7;
          transform:translateX(8px);
        }

        .loading-spinner, .no-facilities {
          text-align: center;
          padding: 60px;
          font-size: 20px;
          color: #00bfff;
        }

        @media(max-width:768px) {
          .facility-list {
            grid-template-columns:1fr;
          }
          .facility-content {
            padding: 30px 25px;
          }
        }
      `}</style>

 
      <div className="animated-bg">
        <i className="fa fa-heartbeat bg-icon icon1"></i>
        <i className="fa fa-hospital bg-icon icon2"></i>
        <i className="fa fa-stethoscope bg-icon icon3"></i>
        <i className="fa fa-user-md bg-icon icon4"></i>
        <i className="fa fa-ambulance bg-icon icon5"></i>
      </div>

      <div className="containerpl">
        
        <div className="section-title-box">
          <h6 className="section-subtitless">Inpatient Rooms</h6>
          <h2 className="section-title-heading">Comfortable & Modern Rooms</h2>
          <div className="section-title-underline"></div>
        </div>
        <div className="rooms-wrapper">
          {rooms.map((room) => (
            <div className="room-card" key={room.id}>
              <img src={room.image} alt={room.title} />
              <div className="room-content">
                <h4>{room.title}</h4>
                <p>{room.content}</p>
              </div>
            </div>
          ))}
        </div>

 
        <div className="section-title-box">
          <h6 className="section-subtitless">Facilities</h6>
          <h2 className="section-title-heading">Our World-Class Facilities</h2>
          <div className="section-title-underline"></div>
        </div>
        <div className="facility-wrapper">
          <div className="facility-content">
            <h3 className="facility-heading">Advanced Infrastructure & Services</h3>

            {loading ? (
              <div className="loading-spinner">Loading facilities...</div>
            ) : facilities.length === 0 ? (
              <div className="no-facilities">No facilities found</div>
            ) : (
              <ul className="facility-list">
                {facilities.map((facility) => (
                  <li key={facility.id}>
                    <i className={`fa ${getIcon(facility.name)}`}></i>
                    {facility.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
    
    <Footer />
  </>
  );
};

export default RoomFacilitiesSection;
