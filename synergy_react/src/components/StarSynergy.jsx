import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
 import { FaBed, FaProcedures, FaStethoscope, FaXRay, FaHospital, FaSyringe, FaAmbulance, FaClock, FaRunning, FaPills, FaFlask, FaRadiation } from "react-icons/fa";
import StarFooter from "./StarFooter";
import StarJumpNav from "./StarJumpNav";
import img from "../assets/images/awards/e96ef9a2dad22e91dcc2c7b40c75acd7.jpg";
 
import img5 from "../assets/images/starsynergy/Picture5.jpg";
import img6 from "../assets/images/starsynergy/Picture6.jpg";
import img7 from "../assets/images/starsynergy/Picture7.jpg";
import img8 from "../assets/images/starsynergy/Picture8.jpg";
import img9 from "../assets/images/starsynergy/Picture9.jpg";
import img10 from "../assets/images/starsynergy/Picture10.jpg";
import img11 from "../assets/images/starsynergy/Picture11.jpg";
import img12 from "../assets/images/starsynergy/Picture12.jpg";
import img13 from "../assets/images/starsynergy/Picture13.jpg";
import img14 from "../assets/images/starsynergy/Picture14.jpg";
import img15 from "../assets/images/starsynergy/Picture15.jpg";
import img16 from "../assets/images/starsynergy/Picture16.jpg";
import img17 from "../assets/images/starsynergy/Picture17.jpg";
import img18 from "../assets/images/starsynergy/Picture18.jpg";
import img19 from "../assets/images/starsynergy/Picture19.jpg";
import img20 from "../assets/images/starsynergy/Picture20.jpg";
import img21 from "../assets/images/starsynergy/Picture21.jpg";
import img22 from "../assets/images/starsynergy/Picture22.jpg";
import BannerSliders from "./BannerSliders";
import SpecialitySection from "./SpecialitySection";

const StarSynergy = () => {
const [activeTab, setActiveTab] = useState("first");
const [fullscreenImg, setFullscreenImg] = useState(null);
const [popupImage, setPopupImage] = useState(null);
const [popupImage2, setPopupImage2] = useState(null);
const [popupImage3, setPopupImage3] = useState(null);
const [setSearchOpen] = useState(false);
const [currentIndex, setCurrentIndex] = useState(0);
const [qualityIndicators, setQualityIndicators] = useState([]);

useEffect(() => {
  fetch(`${import.meta.env.VITE_SITE_URL}/admin_panel/index.php/Quality_Indicators/api_quality_indicatorts_2`)
    .then((res) => res.json())
    .then((resData) => {
      if (resData && resData.status === "success" && resData.data) {
        const list = resData.data.list || resData.data.monthly || [];
        setQualityIndicators(list);
      }
    })
    .catch((err) => {
      console.error("Error fetching quality indicators:", err);
    });
}, []);

  const tab1Images = [img7, img8, img9, img10, img11, img12, img13, img14];
  const tab2Images = [img15, img16, img17];
  const tab3Images = [img18, img19, img20, img21, img22];

  const openModal = (image, images, setPopup) => {
    const index = images.indexOf(image);
    setCurrentIndex(index);
    setPopup(image);
  };

  const navigateImage = (direction, images, setPopup) => {
    let newIndex = currentIndex + direction;
    if (newIndex < 0) newIndex = images.length - 1;
    if (newIndex >= images.length) newIndex = 0;
    setCurrentIndex(newIndex);
    setPopup(images[newIndex]);
  };

  const handleKeyPress = (e, images, setPopup) => {
    if (e.key === 'ArrowLeft') navigateImage(-1, images, setPopup);
    if (e.key === 'ArrowRight') navigateImage(1, images, setPopup);
    if (e.key === 'Escape') setPopup(null);
  };
  return (
    <>
       
 <header className="main-header">
        <div className="middle-header fade-in" id="middleHeader">
          <div className="middle-header__wrapper containercf">
            <div className="middle-left">
  <Link to="/">
    <img
      src="/src/assets/images/starsynergy/starlogo1.png"
      alt="Logo"
      className="header-logo"
      style={{
        width: "220px",    
        height: "auto",
        maxHeight: "120px",
        padding: "20px",
      }}
    />
  </Link>
</div>


            <div className="middle-row">
                <div className="info-card">
                  <img
                    src="/src/assets/images/emergancys.png"
                    alt="Emergency"
                    className="info-icon-img"
                  />
                <div>
  <p>EMERGENCY</p>

  <div className="contact-numbers">
    <a href="tel:+919512140091">
      +91 95121 40091 
    </a> 
    <a href="tel:02816185050">
       0281 6185050 
    </a>
  </div>
</div>


                </div>
                
                <div className="info-card">
                  <img
                    src="/src/assets/images/workinghours1.png"
                    alt="Helpline"
                    className="info-icon-img"
                  />
       <div>
  <p>HELPLINE</p>

  <div className="contact-numbers">
    <a href="tel:+919512140088">
       +91 95121 40088 
    </a> 
    <a href="tel:02816185000">
       0281 6185000 
    </a>
  </div>
</div>
                </div>

              <div className="info-card appointment-card-special">
                <div className="appointment-icon-wrapper">
                  <i className="fa fa-calendar-check" />
                  <span className="pulse-ring"></span>
                </div>
                <div className="appointment-content">
                  <a href="/appointment" className="btn-appointment-primary">
                    <i className="fa fa-calendar-plus"></i>
                    <span>Book Appointment</span>
                  </a>
                 <li>
                    <a
                      href="http://pp.starsynergyhospital.co.in:82/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-appointment-secondary"
                    >
                      <i className="fa fa-clock"></i>
                      <span>Patient Portal</span>
                    </a>
                  </li>

                </div>
              </div>

              <div className="header-search-box">
                 <a href="/" data-discover="true"><button 
                  type="button" 
                  className="search-btn" 
                  onClick={() => setSearchOpen(true)} 
                >
                  <i className="fa fa-home" />
                </button>
                 </a>
                
                
              </div>
            </div>
          </div>
        </div>

        

        <style>{`
          :root {
            --primary-teal: #00e5ff;
            --primary-blue: #0984E3;
            --white: #fff;
            --dark: #0a0a0a;
            --glass-bg: rgba(255, 255, 255, 0.85);
            --shadow-sm: 0 2px 10px rgba(0,0,0,0.08);
            --shadow-md: 0 4px 20px rgba(0,0,0,0.12);
            --shadow-lg: 0 8px 30px rgba(0,0,0,0.15);
            --transition: all .3s cubic-bezier(.4,0,.2,1);
          }

          .containercf {
            max-width: 1400px;
            margin: 0 auto;
             
          }

          .main-header {
            position: fixed;
            top: 0;
            width: 100%;
             
            margin:0 auto;
            z-index: 5000;
            font-family: 'Inter', sans-serif;
            background: linear-gradient(135deg, #ffffff, #f7f9fc);
            box-shadow: var(--shadow-md);
          }
          .contact-numbers
          {
              display: flex;
    flex-direction: column;
    gap: 0px
          }

          .middle-header {
            background: var(--glass-bg);
            backdrop-filter: blur(20px);
            padding: 0px 0;
            maxWidth: "1400px",
            margin: "0 auto",
            border-bottom: 1px solid rgba(31,6,255,0.08);
            transition: var(--transition);
          }
            .right-align{
                
                text-align:left;
            }
          .middle-header__wrapper {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 40px;
            flex-wrap: wrap;
          }

          .middle-left a {
            display: inline-block;
          }

          .header-logo {
            height: 120px;
            object-fit: contain;
            transition: transform 0.3s ease, filter 0.3s ease;
          }

          .middle-row {
            display: flex;
            gap: 9px;
            flex-wrap: wrap;
            align-items: center;
          }
             .info-icon-img {
              width: 42px;
              height: 42px;
              object-fit: contain;
              filter: drop-shadow(0 2px 6px rgba(31,6,255,0.15));
              transition: all 0.3s ease;
            }
            
           

          .info-card {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 14px 20px;
            border-radius: 12px;
            background: var(--white);
            min-width: 220px;
            justify-content: center;
            position: relative;
           
            transition: all 0.3s ease;
            cursor: pointer;
          }

          .info-card i {
            font-size: 28px;
            background: linear-gradient(135deg, var(--primary-blue), var(--primary-teal));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            transition: transform 0.3s ease;
          }

          .info-card:hover i {
            transform: scale(1.3) rotate(10deg);
          }

          .info-card p { margin: 0; font-size: 15px;   font-weight: 500; color: #0077CC; text-align:left; font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;}


          .info-card strong {
            font-size: 14px;
            color:#222;
          }

          .contact-numbers a {
  font-size: 14px;   
  font-weight: 600;
  color: #000;
  line-height: 1.2;   
  text-decoration: none; letter-spacing:0.5px;
}
          .appointment-card-special {
            min-width: 280px !important;
           background: #0077CC;
            border: none !important;
            padding: 16px 24px;
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.35);
            position: relative;
            overflow: hidden;
          }

          .appointment-card-special::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transition: left 0.5s;
          }

          .appointment-icon-wrapper {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .appointment-icon-wrapper i {
            font-size: 32px !important;
            color: #ffffffff !important;
            -webkit-text-fill-color: #ffffff !important;
            background: none !important;
            z-index: 2;
          }

          .pulse-ring {
            position: absolute;
            width: 50px;
            height: 50px;
            border: 3px solid rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            animation: pulse 2s infinite;
          }

          @keyframes pulse {
            0% {
              transform: scale(0.8);
              opacity: 1;
            }
            100% {
              transform: scale(1.8);
              opacity: 0;
            }
          }

          .appointment-content {
            display: flex;
            flex-direction: row;
            gap: 12px;
            align-items: center;
          }

          .btn-appointment-primary,
          .btn-appointment-secondary {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 16px;
            border-radius: 8px;
            text-decoration: none;
            font-weight: 600;
            font-size: 14px;
            transition: all 0.3s ease;
            background: rgba(255, 255, 255, 0.95);
            color: #002fffff;
            border: none;
          }

          .btn-appointment-primary {
            background: #fff;
            color: #002fffff;
          }

          .btn-appointment-primary:hover {
            background: #f8f9ff;
            transform: translateX(5px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          }

          .btn-appointment-secondary:hover {
            background: #fff;
            transform: translateX(5px);
          }

          .btn-appointment-primary i,
          .btn-appointment-secondary i {
            font-size: 14px;
          }

          /* Search Button */
          .header-search-box button {
            background: #0077cc;
            border: none;
            padding: 8px 14px;
            color: #fff;
            border-radius: 20px;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .header-search-box button:hover {
            background: var(--primary-blue);
            transform: scale(1.1);
          }

          /* Search Modal */
          .search-modal-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.7);
            backdrop-filter: blur(8px);
            z-index: 9999;
            display: flex;
            align-items: flex-start;
            justify-content: center;
            padding-top: 100px;
            animation: fadeIn 0.3s ease;
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          .search-modal {
            background: white;
            border-radius: 20px;
            width: 90%;
            max-width: 700px;
            padding: 40px;
            position: relative;
            animation: slideDown 0.3s ease;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          }

          @keyframes slideDown {
            from {
              transform: translateY(-50px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
            li {
                list-style: none;
              }

          .search-modal-close {
            position: absolute;
            top: 20px;
            right: 20px;
            background: #f0f0f0;
            border: none;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
          }

          .search-modal-close:hover {
            background: #e0e0e0;
            transform: rotate(90deg);
          }

          .search-modal-close i {
            font-size: 20px;
          }

          .search-modal-content h2 {
            margin: 0 0 20px 0;
            color: #333;
            font-size: 28px;
          }

          .search-input-wrapper {
            position: relative;
            margin-bottom: 30px;
          }

          .search-input-wrapper .search-icon {
            position: absolute;
            left: 20px;
            top: 50%;
            transform: translateY(-50%);
            color: #999;
            font-size: 20px;
          }

          .search-input-wrapper input {
            width: 100%;
            padding: 18px 20px 18px 55px;
            border: 2px solid #e0e0e0;
            border-radius: 50px;
            font-size: 16px;
            transition: all 0.3s ease;
            outline: none;
          }

          .search-input-wrapper input:focus {
            border-color: #667eea;
            box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
          }

          .search-suggestions h3 {
            margin: 0 0 15px 0;
            color: #666;
            font-size: 16px;
            font-weight: 600;
          }

          .suggestion-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
          }

          .suggestion-tags .tag {
            padding: 10px 20px;
            background: #f5f5f5;
            border-radius: 25px;
            text-decoration: none;
            color: #333;
            font-size: 14px;
            transition: all 0.3s ease;
          }

          .suggestion-tags .tag:hover {
            background: #667eea;
            color: white;
            transform: translateY(-2px);
          }

          /* Animations */
          .fade-in {
            animation: fadeInUp 0.7s ease forwards;
          }

          @keyframes fadeInUp {
            0% { opacity: 0; transform: translateY(20px);}
            100% { opacity: 1; transform: translateY(0);}
          }

          /* Responsive */
          @media (max-width: 992px) {
            .middle-header__wrapper { flex-direction: column; gap: 20px; padding: 20px 10px; }
            .middle-row { justify-content: center; width: 100%; gap: 15px; }
            .header-logo { height: 70px; }
            .info-card { min-width: calc(50% - 15px); padding: 12px; }
            .appointment-card-special { min-width: 100% !important; order: 3; }
          }

          @media (max-width: 768px) {
            .main-header { position: relative; }
            .middle-header { padding-top: 15px; }
            .header-logo { height: 60px; margin-bottom: 5px; }
            .info-card { min-width: 100%; padding: 10px; border: 1px solid #eee; }
            .info-card p { font-size: 13px; color: #0077CC; }
            .contact-numbers a { font-size: 14px; font-weight: 700; color: #000; }
            .appointment-card-special { padding: 20px 15px; margin-top: 10px; }
            .appointment-content { flex-direction: row; flex-wrap: wrap; justify-content: center; gap: 10px; }
            .btn-appointment-primary, .btn-appointment-secondary { padding: 10px 15px; font-size: 13px; width: calc(50% - 5px); justify-content: center; }
            .section-title-heading { font-size: 24px !important; text-align: center; width: 100%; }
            .section-subtitless { font-size: 16px; width: 100%; text-align: center; }
          }
          
          @media (max-width: 480px) {
            .header-logo { height: 50px; }
            .info-card { gap: 10px; }
            .btn-appointment-primary, .btn-appointment-secondary { width: 100%; }
          }
          
          @media (max-width: 480px) {
            .header-logo { height: 60px; }
            .appointment-content { flex-direction: column; width: 100%; }
            .btn-appointment-primary, .btn-appointment-secondary { width: 100%; justify-content: center; }
          }
        `}</style>
      </header>

{/* Collapsible jumping-links navigation */}
<StarJumpNav />

{/* ===============================
      BANNER SLIDER SECTION
=============================== */}

<BannerSliders/>

{/* ===============================
      HOSPITAL OVERVIEW SECTION
=============================== */}

  <section
  id="star-about"
  class="premium-intro-section py-2"
  style={{
    background: "linear-gradient(180deg, #f9fbff 0%, #ffffff 100%)",
     maxWidth: "1400px",
    margin: "0 auto",
  }}
>
  <div class="container-xx-premium">
    <style>
      {`
        .container-xx-premium {
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px;
        }
.section-title-box {
  text-align: center;
  margin-bottom: 40px;
  position: relative;
 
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
.section-title-tagline {
  font-size: 18px;
  font-weight: 750;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #0fa9a3, #1f06ff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  // color: #2351FF; 
  margin-bottom: 10px;
  display: inline-block;
  text-transform:uppercase;
  animation: pulseTagline 2s infinite ease-in-out;
}
.section-title-heading {
  font-size: 36px;
  font-weight: 700;
  line-height: 1.3;
  color: #0C3A42;
  background: linear-gradient(90deg, #000000ff, #009C9C);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: zoomTitle 2.5s infinite ease-in-out;
}
.section-title-underline {
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, #00A5A5, #0077FF);
  margin: 14px auto 0;
  border-radius: 10px;
}
@keyframes pulseTagline {
  0% { transform: scale(1); opacity: 0.9; }
  50% { transform: scale(1.08); opacity: 1; }
  100% { transform: scale(1); opacity: 0.9; }
}
        .premium-title {
          font-size: 38px;
          font-weight: 800;
          color: #1a2b4b;
          margin-bottom: 18px;
          letter-spacing: -0.5px;
        }

        .premium-subtitle {
          text-transform: uppercase;
          color: #0d6efd;
          font-weight: 600;
          margin-bottom: 10px;
          font-size: 15px;
          letter-spacing: 1.5px;
        }

        .premium-text {
          font-size: 17px;
          line-height: 1.75;
          padding:10px;
          color: #444;
        }

        .image-frame {
        
          overflow: hidden;
       
          transition: all 0.4s ease;
        }
        .image-frame:hover {
          transform: scale(1.03);
        }

        .premium-card {
          background: #ffffff;
          padding: 30px 25px;
          border-radius: 14px;
          border: 1px solid #e3e9f5;
          box-shadow: 0px 4px 15px rgba(0,0,0,0.06);
          transition: all 0.3s ease;
        }
        .premium-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.12);
        }

        .premium-icon {
          font-size: 50px;
          color: #0d6efd;
          margin-bottom: 15px;
          filter: drop-shadow(0px 4px 8px rgba(13,110,253,0.25));
        }

        .premium-card h5 {
          font-weight: 700;
          margin-bottom: 10px;
          font-size: 20px;
          color: #1a2b4b;
        }

        .premium-card p {
          color: #6c757d;
          font-size: 15px;
          margin: 0;
        }
      `}
    </style>

    

    <div class="row align-items-center mb-5" style={{marginTop:'60px'}}>
      <div class="col-lg-6 wow fadeInLeft" data-wow-delay="0.2s">
          <div className="section-title-box">
      <h4 className="section-subtitless">Star Synergy Hospital</h4>
      <h2 className="section-title-heading">A Legacy of Trust & Care</h2>
      <div className="section-title-underline"></div>
    </div>

        {/* <h2 class="premium-title mt-3">
          Star Synergy Hospital – A Legacy of Trust & Care
        </h2> */}

        <p class="premium-text">
          <strong>Star Synergy Hospital </strong> 
           joined the <strong>Saurashtra Medicare LLP</strong> umbrella on 
          <strong> 15th June 2020</strong> to advance healthcare excellence.
        </p>

        <p class="premium-text">
          Beginning with <strong>45 beds</strong> as a Government-recognised 
          <strong> Covid-19 Designated Hospital</strong>, Star Synergy played a
          key role during the pandemic—treating <strong>2500+ Covid patients</strong> 
          with exceptional care, earning the trust of the entire region.
        </p>

        <p class="premium-text">
          In <strong>December 2021</strong>, the hospital was fully renovated and
          expanded to <strong>70 beds</strong>, emerging as a premium multispecialty
          centre offering complete medical services under one roof.
        </p>
        
         
        <p class="premium-text"><strong>Star Synergy Hospital</strong>, a 45-bedded advanced healthcare facility, proudly holds NABH accreditation, reflecting its unwavering commitment to patient safety, clinical excellence, and quality-driven healthcare delivery. Strengthening this further, Star Synergy Hospital has embraced NABH, integrating technology-driven systems for documentation, clinical workflows, patient records, and real-time quality monitoring.</p>
      </div>

      <div class="col-lg-6 text-center wow fadeInRight" data-wow-delay="0.4s">
        <div class="image-frame">
          <img
            src={img}
            alt="Star Synergy Hospital"
            style={{
              width: "100%",
              height: "auto",
            }}
          />
        </div>
      </div>
    </div>
 

    <section
  id="star-excellence"
  className="premium-features-section py-5"
  style={{
    background: "linear-gradient(180deg, #f9fbff 0%, #ffffff 100%)",
    
  }}
>
  <div className="container-xx-premium">
    <style>
      {`
        .container-xx-premium {
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px;
        }

        /* ============================
            TITLE STYLING
        ============================ */
        .section-title-box {
          text-align: center;
          margin-bottom: 40px;
          position: relative;
        }
        .section-title-tagline {
          font-size: 18px;
          font-weight: 750;
          letter-spacing: 2px;
          background: linear-gradient(135deg, #0fa9a3, #1f06ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-transform: uppercase;
          animation: pulseTagline 2s infinite ease-in-out;
        }
        .section-title-heading {
          font-size: 40px;
          font-weight: 800;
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
        @keyframes pulseTagline {
          0% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.08); opacity: 1; }
          100% { transform: scale(1); opacity: 0.9; }
        }

        /* ============================
            FEATURE CARDS (PREMIUM STYLE)
        ============================ */
        .feature-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
          margin-top: 40px;
        }

        .hos-feature-card {
          padding: 32px;
          border-radius: 22px;
          background: rgba(255,255,255,0.6);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.2);
          box-shadow: 0 12px 25px rgba(0,0,0,0.08);
          transition: 0.5s ease;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .hos-feature-card:hover {
          transform: translateY(-10px) scale(1.03);
          box-shadow: 0 25px 45px rgba(0,160,160,0.25);
        }

        .hos-feature-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #0fa9a3, #1f06ff);
          opacity: 0;
          transition: 0.5s;
          z-index: 0;
        }

        .hos-feature-card:hover::before {
          opacity: 1;
        }

        .icon-box {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: white;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 18px;
          box-shadow: 0 8px 18px rgba(0,0,0,0.1);
          z-index: 2;
          position: relative;
          transition: 0.5s;
        }

        .icon-box i {
          font-size: 38px;
          background: linear-gradient(135deg, #0fa9a3, #1f06ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
  .section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
        .hos-feature-card:hover .icon-box {
          transform: rotate(360deg) scale(1.12);
          box-shadow: 0 10px 25px rgba(255,255,255,0.5);
        }

        .feature-title {
          font-size: 24px;
          font-weight: 800;
          margin-bottom: 10px;
          z-index: 2;
          position: relative;
        }

        .hos-feature-card:hover .feature-title {
          color: white;
        }

        .feature-sub {
          font-size: 15px;
          color: #6c757d;
          z-index: 2;
          position: relative;
        }

        .hos-feature-card:hover .feature-sub {
          color: #f1f1f1;
        }
      `}
    </style>

    {/* ============================
            SECTION TITLE
    ============================ */}
    

    {/* ============================
            FEATURE GRID
    ============================ */}
  <div className="feature-grid-two-col">

<SpecialitySection />
  

  

</div>

  </div>
</section>

  </div>
</section>

 

{/* ===============================
      VISION & MISSION SECTION
=============================== */}

<section
  id="star-foundation"
  className="vmc-premium-section py-5"
  style={{
    background: "linear-gradient(180deg, #f9fbff 0%, #eef3ff 100%)",
    maxWidth: "1400px",
    margin: "0 auto",
  }}
>

  <div className="container-vmc-premium">
    <style>
      {`
        .container-vmc-premium {
          max-width: 1400px;
          margin: 0 auto;
          padding: 5px;
        }
  .section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
        .vmc-subtitle {
          text-transform: uppercase;
          color: #0d6efd;
          font-weight: 600;
          letter-spacing: 1.5px;
          font-size: 15px;
          margin-bottom: 12px;
        }

        .vmc-box {
          background: #ffffff;
          border-radius: 16px;
          padding: 30px;
          border: 1px solid #e3e9f5;
          box-shadow: 0px 6px 20px rgba(0,0,0,0.08);
          transition: all 0.3s ease;
        }

        .vmc-box:hover {
          transform: translateY(-8px);
          background: #a3d0d8ff;
          box-shadow: 0px 12px 28px rgba(0,0,0,0.12);
        }

        .vmc-heading {
          font-size: 26px;
          font-weight: 700;
          margin-bottom: 15px;
          color: #1a2b4b;
        }

        .vmc-text {
          font-size: 16px;
          color: #555;
          line-height: 1.7;
          margin-bottom: 0;
        }

       
        .values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 20px;
        }

        .value-card {
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #e6ebf5;
          padding: 20px;
          text-align: center;
          transition: 0.3s;
          box-shadow: 0px 4px 15px rgba(0,0,0,0.05);
        }

        .value-card:hover {
          transform: translateY(-8px);
          box-shadow: 0px 10px 25px rgba(0,0,0,0.12);
        }

        .value-title {
          font-weight: 700;
          color: #1a2b4b;
          font-size: 18px;
          margin-bottom: 8px;
        }

        @media(max-width: 991px) {
          .values-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 575px) {
          .values-grid {
            grid-template-columns: 1fr;
          }
        }
      `}
    </style>

    
    <div className="text-center mb-4">
      <div className="section-title-box">
        <h4 className="section-subtitless">Our Foundation</h4>
        <h2 className="section-title-heading">Vision • Mission • Core Values</h2>
        <div className="section-title-underline"></div>
      </div>
    </div>

    <div className="row g-4">

    
      <div className="col-lg-6">

      
        <div className="vmc-box mb-4">
          <h3 className="vmc-heading">Vision</h3>
          <p className="vmc-text">
            Passion for service, confidence of excellence and being motivated 
            for patient care — this is the benchmark practice we aim to create.
          </p>
        </div><br />

        
        <div className="vmc-box">
          <h3 className="vmc-heading">Mission</h3>
          <p className="vmc-text">
            Delivering exceptional healthcare by bringing together skilled 
            talent and contemporary expertise for the community.
          </p>
        </div>

      </div>

       
      <div className="col-lg-6">
        <div className="vmc-box">
          <h3 className="vmc-heading">Core Values </h3>

          <div className="values-grid">
            <div className="value-card"><h4 className="value-title">Honesty</h4></div>
            <div className="value-card"><h4 className="value-title">Excellence</h4></div>
            <div className="value-card"><h4 className="value-title">Accountability</h4></div>
            <div className="value-card"><h4 className="value-title">Respect</h4></div>
            <div className="value-card"><h4 className="value-title">Teamwork</h4></div>
            <div className="value-card"><h4 className="value-title">Innovation</h4></div>
            <div className="value-card"><h4 className="value-title">Learning & You as a Focus</h4></div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

{/* ===============================
      QUALITY POLICY SECTION
=============================== */}
<section class="quality-section" id="star-quality">

<style>{`
 
.quality-section {
  padding: 70px 20px;
  background: linear-gradient(135deg, #eaf2ff, #f8fbff 40%, #eef4ff);
  display: flex;
  max-width:1400px;
  margin: 0 auto;
  justify-content: center;
  position: relative;
  overflow: hidden;
}
 
.quality-section::before,
.quality-section::after {
  content: "";
  position: absolute;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0,95,204,0.18), rgba(0,95,204,0));
  filter: blur(30px);
  animation: softFloat 10s infinite ease-in-out alternate;
}

.quality-section::before { top: -60px; left: -70px; }
.quality-section::after { bottom: -60px; right: -70px; animation-delay: 2s; }

@keyframes softFloat {
  0% { transform: translateY(0px) translateX(0px); }
  100% { transform: translateY(40px) translateX(25px); }
}
 
.quality-container {
  max-width: 1150px;
  width: 100%;
  margin: 0 auto;
}
 
.section-title-box {
  text-align: center;
  margin-bottom: 40px;
  animation: fadeLift 1.2s ease-out;
}
.section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
.section-title-tagline {
  font-size: 16px;
  font-weight: 700;
  color: #0077ff;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.section-title-heading {
  font-size: 38px;
  font-weight: 900;
  margin-top: 8px;
  background: linear-gradient(90deg, #0a2e7b, #0077ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.section-title-underline {
  width: 90px;
  height: 4px;
  border-radius: 50px;
  background: linear-gradient(90deg, #0a2e7b, #0077ff);
  margin: 14px auto 0;
  animation: underlineExpand 1s ease-out;
}
 
@keyframes fadeLift {
  from { opacity: 0; transform: translateY(25px); }
  to { opacity: 1; transform: translateY(0); }
}
 
@keyframes underlineExpand {
  from { transform: scaleX(0.1); opacity: 0; }
  to { transform: scaleX(1); opacity: 1; }
}
 
.quality-text {
  font-size: 19px;
  line-height: 1.8;
  color: #1f2d4d;
  margin-bottom: 22px;
  animation: fadeSlide 1.4s ease-out;
}
 
@keyframes fadeSlide {
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: translateX(0); }
}
  
.highlight-span {
  font-weight: 800;
  background: linear-gradient(90deg, #0054d4, #0099ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  padding: 2px 4px;
  display: inline-block;
  animation: glowPop 1.3s ease-out;
}
 
@keyframes glowPop {
  0% {
    opacity: 0;
    transform: scale(0.88);
    filter: brightness(0.7);
  }
  60% {
    opacity: 1;
    transform: scale(1.05);
    filter: brightness(1.3);
  }
  100% {
    opacity: 1;
    transform: scale(1);
    filter: brightness(1);
  }
}

.table-wrapper {
    display: flex;
    justify-content: center;
    margin: auto;
    width: 100%;
}
.report-table {
       width: 70%;
    margin: auto;
    /* border-collapse: collapse; */
    background: rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(12px);
    /* border-radius: 15px; */
    overflow: hidden;
    border-color: #0077CC;
    border: 2px solid #0077CC;
}
thead, tbody, tfoot, tr, td, th {
    border-color: inherit;
    border-style: solid;
    border-width: 0;
}
thead, tbody, tfoot, tr, td, th {
    border-color: inherit;
    border-style: solid;
    border-width: 0;
}
.report-table th {
    background: #0077CC;
    padding: 14px;
    text-align: left;
    font-size: 18px;
    color: #fff;
}
.report-table td {
    padding: 14px;
    border: 2px solid #0077CC;
}

`}</style>

  <div class="quality-container">

      <div class="section-title-box">
        <h4 class="section-subtitless">Quality Policy</h4>
        <h2 class="section-title-heading">Our Commitment to Quality Healthcare</h2>
        <div class="section-title-underline"></div>
      </div>

     <p class="quality-text">
  Star Synergy Hospital is committed to provide Quality Health Care <span class="highlight-span">to the sick and injured in an affordable and cost-effective manner.</span> We shall make every effort to ensure the best possible care with utmost skill, efficiency, 
  and the greatest of personal consideration.
</p>

<p class="quality-text">
  For this purpose we review and 
  <span class="highlight-span">continually improve</span> 
  our quality management system 
  <span class="highlight-span">by providing value based education and continuous training to our staff.</span>  
  We are committed to 
  <span class="highlight-span">follow our motto of “To gather we care”</span> 
  in our all activities by ensuring 
  <span class="highlight-span">our health care system meets</span> 
  the growing Health 
  <span class="highlight-span">Care needs of the community</span> 
  and is on par with the modern Biological Sciences and Technology.
</p>

 <div class="section-title-box" id="star-performance"> 
        <h2 class="section-title-heading">Hospital Performance Indicators for Public interest</h2>
        <div class="section-title-underline"></div>
      </div>
   
  <div className="table-wrapper">
   <table className="report-table">
      <thead>
         <tr>
            <th>No.</th>
            <th>Name</th>
            <th>Report</th>
         </tr>
      </thead>
      <tbody>
         {qualityIndicators && qualityIndicators.length > 0 ? (
           qualityIndicators.map((item, index) => (
             <tr key={item.id || index}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>
                  <a
                    href={item.doc_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View Document"
                  >
                    View
                  </a>
                </td>
             </tr>
           ))
         ) : (
           <tr>
              <td>1</td>
              <td>Hospital Performance Indicators Of Star Synergy Hospital For Public Interest</td>
              <td>
                <a
                  href={`${import.meta.env.VITE_SITE_URL}/assets/docs/b77cd737a54b2871969b5093f8b54d03.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View Document"
                >
                  View
                </a>
              </td>
           </tr>
         )}
      </tbody>
   </table>
</div>
</div>
</section>


{/* ===============================
      SCOPE SECTION
=============================== */}

<section
  id="star-scope"
  className="scope-premium-wrapper"
  style={{
    background: "linear-gradient(180deg, #ffffff 0%, #f4f8ff 100%)",
    padding: "10px 0",
     maxWidth: "1400px",
    margin: "0 auto",
  }}
>
  <div className="scope-container">
<style>{`
  .scope-container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .scope-title-box {
    text-align: center;
    margin-bottom: 60px;
  }

  .scope-underline {
    width: 70px;
    height: 4px;
    background: #0d6efd;
    margin: 15px auto 0;
    border-radius: 20px;
  }

  
  .scope-card {
    background: #ffffff;
    border-radius: 14px;
    padding: 35px;
    margin-bottom: 35px;
    border: 1px solid #e6efff;
    transition: all 0.4s ease;
    box-shadow: 0 10px 30px rgba(0,0,0,0.06);
    position: relative;
    overflow: hidden;
    animation: fadeUp 1s ease both;
  }


  .scope-card::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    width: 6px;
    height: 100%;
    border-radius: 14px 0 0 14px;
    background: linear-gradient(180deg, #0d6efd, #00c6ff);
    box-shadow: 0 0 15px rgba(0, 102, 255, 0.4);
    transition: all 0.4s ease;
  }
 
  .scope-card:hover::before {
    width: 10px;
    box-shadow: 0 0 30px rgba(0, 102, 255, 0.7);
  }
 
  .scope-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 18px 50px rgba(13,110,253,0.22);
    border-color: #0d6efd;
  }

  .scope-card:hover h3 {
    color: #0d6efd;
  }

  .scope-card h3 {
    font-size: 26px;
    font-weight: 800;
    margin-bottom: 20px;
    color: #0b2a4a;
    transition: 0.3s;
  }
 
  .scope-card ul {
    list-style: none;
    padding-left: 0;
  }
.section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
  .scope-card ul li {
    font-size: 17px;
    font-weight: 500;
    color: #3b4a6b;
    display: flex;
    align-items: center;
    margin-bottom: 12px;
    cursor: pointer;
    transition: 0.3s;
  }

  .scope-card ul li:hover {
    color: #0d2a9a;
  }

 
  .scope-icon {
    width: 14px;
    height: 14px;
    margin-right: 14px;
    background: linear-gradient(135deg, #0d6efd, #00b7ff);
    transform: rotate(45deg);
    border-radius: 3px;
    box-shadow: 0 0 12px rgba(13,110,253,0.4);
    transition: 0.4s;
  }

  .scope-card ul li:hover .scope-icon {
    transform: rotate(225deg) scale(1.3);
    background: linear-gradient(135deg, #004ad9, #0095ff);
    box-shadow: 0 0 20px rgba(0,77,212,0.9);
  }
 
  @keyframes fadeUp {
    0% { opacity: 0; transform: translateY(40px); }
    100% { opacity: 1; transform: translateY(0); }
  }
`}</style>



 
    <div class="section-title-box">
      <h4 class="section-subtitless">Scope of Services</h4>
      <h2 class="section-title-heading">Committed to Comprehensive Medical Excellence</h2>
      <div class="section-title-underline"></div>
    </div>

    <div className="row">

    
      <div className="col-lg-6">
 
        <div className="scope-card">
          <h3>Clinical Services</h3>
          <ul>
            {[
              "Anesthesiology",
              "Cardiology (Pediatric & Adult)",
              "Cardiothoracic and Vascular Surgery",
              "Critical Care Medicine",
              "General Medicine",
              "General Surgery incl. Laparoscopic & Bariatric",
              "Medical Gastroenterology",
              "Medical Oncology",
              "Nephrology",
              "Neurosurgery and Spine Surgery",
              "Neurology",
              "Orthopaedic Surgery incl. Joint Replacement & Arthroscopy",
              "Respiratory Medicine",
              "Surgical Oncology",
              "Urology"
            ].map((item) => (
              <li>
                <span className="scope-icon"></span> {item}
              </li>
            ))}
          </ul>
        </div>

        
        <div className="scope-card">
          <h3>Diagnostic Services</h3>
          <ul>
            {[
              "2D Echo",
              "CT Scan",
              "EEG",
              "Holter Monitoring",
              "Spirometry",
              "Treadmill Test",
              "Ultrasound",
              "X-Ray"
            ].map((item) => (
              <li>
                <span className="scope-icon"></span> {item}
              </li>
            ))}
          </ul>
        </div>

      </div>

   
      <div className="col-lg-6">

        <div className="scope-card">
          <h3>Laboratory Services</h3>
          <ul>
            {[
              "Clinical Biochemistry",
              "Clinical Pathology",
              "Haematology"
            ].map((item) => (
              <li><span className="scope-icon"></span> {item}</li>
            ))}
          </ul>
        </div>

        <div className="scope-card">
          <h3>Pharmacy Services</h3>
          <ul>
            <li><span className="scope-icon"></span> Dispensary</li>
          </ul>
        </div>

        <div className="scope-card">
          <h3>Transfusion Services</h3>
          <ul>
            <li><span className="scope-icon"></span> Blood Transfusion Services</li>
          </ul>
        </div>

        <div className="scope-card">
          <h3>Profession Allied to Medicine</h3>
          <ul>
            {["Dietetics", "Physiotherapy"].map((item) => (
              <li><span className="scope-icon"></span> {item}</li>
            ))}
          </ul>
        </div>

        <div className="scope-card">
          <h3>Support Services</h3>
          <ul>
            <li><span className="scope-icon"></span> Ambulance</li>
          </ul>
        </div>

      </div>
    </div>

  </div>
</section>

{/* ===============================
      FACILITIES SECTION
=============================== */}

<section className="features-sections" id="star-facilities">

<style>{`
.features-section {
  padding: 20px 10px;
   maxWidth: "1400px",
    margin: "0 auto",
  padding-bottom:20px;
  background: linear-gradient(135deg, #0a1628 0%, #1a2847 50%, #0f1e3a 100%);
  display: flex;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

 
.features-section::before,
.features-section::after {
  content: "";
  position: absolute;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0,230,255,0.15), transparent);
  filter: blur(60px);
  animation: floatOrb 12s infinite ease-in-out alternate;
}
.features-section::before { top: -100px; left: -150px; }
.features-section::after { bottom: -100px; right: -150px; animation-delay: 4s; }

@keyframes floatOrb {
  0% { transform: translate(0, 0) scale(1); }
  100% { transform: translate(80px, 80px) scale(1.2); }
}
 
.features-container {
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  display: grid;
  padding:10px;
  padding-bottom:20px;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  position: relative;
  z-index: 1;
}

 
.section-title-box {
  text-align: center;
  grid-column: 1 / -1;
  margin-bottom: 60px;
}

.section-title-tagline {
  font-size: 14px;
  font-weight: 600;
  color: #00e6ff;
  text-transform: uppercase;
  letter-spacing: 3px;
  margin-bottom: 10px;
  animation: fadeInDown 0.8s ease;
}

.section-title-heading {
  font-size: 48px;
  font-weight: 900;
  background: linear-gradient(135deg, #ffffff, #00e6ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-top: 8px;
  animation: fadeInUp 0.8s ease;
}

.section-title-underline {
  width: 100px;
  height: 5px;
  border-radius: 50px;
  background: linear-gradient(90deg, #00e6ff, #0077ff);
  margin: 20px auto 0;
  animation: expandWidth 1s ease;
}

@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes expandWidth {
  from { width: 0; }
  to { width: 100px; }
}
 
.feature-card {
  background: #ffffff;
  backdrop-filter: blur(20px);
  padding: 35px 25px;
  border-radius: 20px;
  border: 1px solid rgba(0, 230, 255, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: pointer;
}

.feature-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(0,230,255,0.1), transparent);
  transition: left 0.6s ease;
}

.feature-card:hover::before {
  left: 100%;
}

.feature-card:hover {
  transform: translateY(-15px) scale(1.03);
  box-shadow: 0 20px 60px rgba(0,230,255,0.4);
  border-color: rgba(0, 230, 255, 0.6);
}
 
.feature-icon {
  width: 70px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  background: linear-gradient(135deg, #00e6ff, #0077ff);
  border-radius: 50%;
  transition: all 0.5s ease;
  animation: iconPulse 2s infinite ease-in-out;
  box-shadow: 0 5px 20px rgba(0,230,255,0.3);
  position: relative;
  overflow: hidden;
}
 
.feature-icon::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 3px solid rgba(0,230,255,0.5);
  filter: blur(3px);
  opacity: 0;
  transition: opacity 0.4s ease, transform 0.5s ease;
}
 
     .section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
.feature-icon svg {
  width: 35px;
  height: 35px;
  stroke: white;
  stroke-width: 2;
  transition: transform 0.5s ease, filter 0.4s ease;
}
 
.feature-card:hover .feature-icon {
  transform: scale(1.25) rotate(10deg);
  box-shadow: 0 15px 45px rgba(0,230,255,0.7);
}
 
.feature-card:hover .feature-icon::after {
  opacity: 1;
  transform: scale(1.35);
}

 
.feature-card:hover .feature-icon svg {
  transform: rotate(360deg) scale(1.2);
  filter: drop-shadow(0 0 10px #00e6ff);
}
 
@keyframes iconPulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.06);
  }
}

.feature-card:hover .feature-icon {
  transform: scale(1.15) rotate(5deg);
  box-shadow: 0 10px 30px rgba(0,230,255,0.6);
}
 
.feature-title {
  font-size: 20px;
  font-weight: 700;
  color: #0a2e7b;
  margin-bottom: 12px;
  transition: color 0.3s ease;
}

.feature-card:hover .feature-title {
  color: #0077ff;
}

.feature-text {
  font-size: 15px;
  color: #555;
  line-height: 1.7;
  transition: color 0.3s ease;
}

.feature-card:hover .feature-text {
  color: #333;
}
`}</style>


<div className="features-container">
  <div className="section-title-box">
    
    <h2 className="section-title-heading">Advanced Healthcare Facilities</h2>
    <div className="section-title-underline"></div>
  </div>

  <div className="feature-card">
    <div className="feature-icon"><FaBed /></div>
    <h4 className="feature-title">Total Beds 70</h4>
    <p className="feature-text">Including 23 ICU beds with modern monitoring systems.</p>
  </div>

  <div className="feature-card">
    <div className="feature-icon"><FaProcedures /></div>
    <h4 className="feature-title">Latest Cath Lab</h4>
    <p className="feature-text">State-of-the-art Cath Lab for precise cardiac interventions.</p>
  </div>

  <div className="feature-card">
    <div className="feature-icon"><FaStethoscope /></div>
    <h4 className="feature-title">4D TEE Probe</h4>
    <p className="feature-text">Advanced imaging technology for cardiac evaluation.</p>
  </div>

  <div className="feature-card">
    <div className="feature-icon"><FaXRay /></div>
    <h4 className="feature-title">32 Slice CT Scan</h4>
    <p className="feature-text">High-resolution CT scans for accurate diagnosis.</p>
  </div>

  <div className="feature-card">
    <div className="feature-icon"><FaHospital /></div>
    <h4 className="feature-title">3 Operation Theatres</h4>
    <p className="feature-text">Fully equipped OTs for multi-speciality surgeries.</p>
  </div>

  <div className="feature-card">
    <div className="feature-icon"><FaSyringe /></div>
    <h4 className="feature-title">Dialysis Unit</h4>
    <p className="feature-text">Modern dialysis machines for patient care.</p>
  </div>

  <div className="feature-card">
    <div className="feature-icon"><FaAmbulance /></div>
    <h4 className="feature-title">Trauma & Cardiac Ambulance</h4>
    <p className="feature-text">Fully equipped ambulances available 24/7 for emergencies.</p>
  </div>

  <div className="feature-card">
    <div className="feature-icon"><FaClock /></div>
    <h4 className="feature-title">24/7 Emergency Services</h4>
    <p className="feature-text">Round-the-clock emergency care for all critical cases.</p>
  </div>

  <div className="feature-card">
    <div className="feature-icon"><FaRunning /></div>
    <h4 className="feature-title">Physiotherapy & Rehab</h4>
    <p className="feature-text">Comprehensive rehabilitation and physiotherapy services.</p>
  </div>

  <div className="feature-card">
    <div className="feature-icon"><FaPills /></div>
    <h4 className="feature-title">Pharmacy</h4>
    <p className="feature-text">On-site pharmacy for patient convenience.</p>
  </div>

  <div className="feature-card">
    <div className="feature-icon"><FaFlask /></div>
    <h4 className="feature-title">Pathology & Lab</h4>
    <p className="feature-text">Modern lab facilities for accurate testing and diagnosis.</p>
  </div>

  <div className="feature-card">
    <div className="feature-icon"><FaRadiation /></div>
    <h4 className="feature-title">Radiology</h4>
    <p className="feature-text">Advanced imaging solutions for precise diagnostics.</p>
  </div>
</div>

</section>

{/* ===============================
      LIST OF OUTSOURCE SECTION
=============================== */}
<section
  id="star-outsourced"
  className="premium-single-img-area"
  style={{
    
    paddingTop: "20px",
    paddingBottom: "20px",
     maxWidth: "1400px",
    margin: "0 auto",

  }}
>
  <style>{`
    .premium-service-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }

    
    .section-title-box {
      text-align: center;
      margin-bottom: 80px;
      position: relative;
    }
    .section-title-tagline {
      font-size: 16px;
      font-weight: 700;
      text-transform: uppercase;
      color: #0d6efd;
      letter-spacing: 2px;
      margin-bottom: 10px;
      animation: pulse 2s infinite;
    }
    .section-title-heading {
      font-size: 44px;
      font-weight: 800;
      background: linear-gradient(90deg, #193b86, #0062d4);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: zoomText 2.5s infinite alternate;
    }
    .section-title-underline {
      width: 100px;
      height: 5px;
      border-radius: 50px;
      background: linear-gradient(90deg, #0052cc, #1b77ff);
      margin: 16px auto 0;
    }

    @keyframes pulse {
      0% { transform: scale(1); opacity: 0.9; }
      50% { transform: scale(1.08); opacity: 1; }
      100% { transform: scale(1); opacity: 0.9; }
    }
    @keyframes zoomText {
      0% { transform: scale(1); }
      50% { transform: scale(1.05); }
      100% { transform: scale(1); }
    }

     
    .service-box {
      position: relative;
     
      backdrop-filter: blur(12px);
      
      padding: 30px 35px;
     
      transition: transform 0.5s ease, box-shadow 0.5s ease;
      overflow: hidden;
    }
    .service-box:hover {
      transform: translateY(-15px);
      
    }
    .service-box h3 {
      font-size: 28px;
      font-weight: 800;
      margin-bottom: 30px;
      background: linear-gradient(90deg, #0052cc, #1b77ff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

     .section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
   
    .points-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 40px;
    }

    .points-grid ul {
      list-style: none;
      padding-left: 0;
    }

    .points-grid ul li {
      font-size: 18px;
      margin-bottom: 18px;
      padding-left: 35px;
      position: relative;
      color: #333;
      line-height: 1.6;
      transition: all 0.3s ease;
    }

    .points-grid ul li:hover {
      transform: translateX(6px) scale(1.03);
      color: #0052cc;
    }

    .points-grid ul li::before {
      content: "✔";
      position: absolute;
      left: 0;
      top: 0;
      font-size: 22px;
      background: linear-gradient(45deg, #00c2ff, #0052cc);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    @media (max-width: 992px) {
      .points-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 600px) {
      .points-grid {
        grid-template-columns: 1fr;
      }
    }
  `}</style>

  <div className="premium-service-container">

    
    <div className="section-title-box">
      <h4 className="section-subtitless">List Of Services</h4>
      <h2 className="section-title-heading">
        List of Outsourced Services
      </h2>
      <div className="section-title-underline"></div>
    </div>

     
    <div className="service-box">
      <h3>Out Sourced Services</h3>

      <div className="points-grid">

        
        <ul>
          <li>Blood Bank</li>
          <li>MRI</li>
          <li>Mammography</li>
          <li>Bone scan</li>
        </ul>

     
        <ul>
          <li>Pet Scan</li>
          <li>Radiation Oncology</li>
          <li>Uro Dynamic study</li>
          <li>Short Wave Lithotripsy (SWL)</li>
        </ul>

        
        <ul>
          <li>Histopathology</li>
          <li>Medical Genetics</li>
          <li>Microbiology</li>
          <li>Mortuary</li>
        </ul>

      </div>
    </div>

  </div>
</section>

{/* ==================================
      RECOGNITION & AWARDS SECTION
===================================== */}

<section
  id="star-recognition"
  className="recognition-awards-section"
  style={{
    background: "linear-gradient(180deg, #fdfdfd 0%, #eaf3ff 100%)",
    padding: "20px 20px",
     maxWidth: "1400px",
    margin: "0 auto",
  }}
>
 
  {fullscreenImg && (
    <div
      onClick={() => setFullscreenImg(null)}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.85)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        cursor: "zoom-out",
      }}
    >
      <img
        src={fullscreenImg}
        alt="full"
        style={{
          maxWidth: "95%",
          maxHeight: "95%",
          objectFit: "contain",
          borderRadius: "12px",
          animation: "zoomIn 0.3s ease",
        }}
      />
    </div>
  )}

  <style>{`
    @keyframes zoomIn {
      0% { transform: scale(0.7); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }

    .section-title-box {
      text-align: center;
      margin-bottom: 40px;
      position: relative;
      margin-top:50px;
    }
    .section-title-tagline {
      font-size: 18px;
      font-weight: 750;
      letter-spacing: 2px;
      background: linear-gradient(135deg, #0fa9a3, #1f06ff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      text-transform: uppercase;
      animation: pulseTagline 2s infinite ease-in-out;
    }
    .section-title-heading {
      font-size: 36px;
      font-weight: 700;
      line-height: 1.3;
      background: linear-gradient(90deg, #000000ff, #009C9C);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: zoomTitle 2.5s infinite ease-in-out;
    }
    .section-title-underline {
      width: 60px;
      height: 4px;
      background: linear-gradient(90deg, #00A5A5, #0077FF);
      margin: 14px auto 0;
      border-radius: 10px;
    }
    @keyframes pulseTagline {
      0% { transform: scale(1); opacity: 0.9; }
      50% { transform: scale(1.08); opacity: 1; }
      100% { transform: scale(1); opacity: 0.9; }
    }

    .recognition-awards-container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      gap: 40px;
      justify-content: center;
      align-items: center;
      position: relative;
    }

    .recognition-img-frame {
      position: relative;
      flex: 1 1 480px;
      max-width: 580px;
      height: 380px;
      
      overflow: hidden;
    
      transition: transform 0.6s ease, box-shadow 0.6s ease;
      cursor: zoom-in; 
      animation: floatImages 9s ease-in-out infinite alternate;
      background: linear-gradient(rgb(253, 253, 253) 0%, rgb(234, 243, 255) 100%);
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .recognition-img-frame:hover {
      transform: scale(1.06) rotate(-1.5deg);
      
    }
    .section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
    .recognition-img-frame::after {
      content: "";
      position: absolute;
      inset: 0;
      
      padding: 5px;
      background: linear-gradient(135deg, #0055ff, #00c2ff, #0055ff);
      opacity: 0.3;
      z-index: 2;
      pointer-events: none;
      mix-blend-mode: screen;
    }

    .recognition-img-frame::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 22px;
      
      opacity: 0.35;
      z-index: 1;
      pointer-events: none;
    }

    .recognition-img-frame img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      display: block;
      position: relative;
      z-index: 3;
      padding: 10px;
      transition: transform 0.7s ease;
    }

    .recognition-img-frame:hover img {
      transform: scale(1.05);
    }

    @keyframes floatImages {
      0% { transform: translateY(0px); }
      100% { transform: translateY(-18px); }
    }

    @media (max-width: 768px) {
      .recognition-img-frame {
        height: 260px;
        max-width: 100%;
      }
    }
  `}</style>

  <div class="section-title-box">
    <h4 class="section-subtitless">Recognition & Awards</h4>
    <h2 class="section-title-heading">Our Achievements & Certifications</h2>
    <div class="section-title-underline"></div>
  </div>

  <div className="recognition-awards-container">
    <div
      className="recognition-img-frame"
      onClick={() => setFullscreenImg(img5)}
    >
      <img src={img5} alt="Award 1" />
    </div>

    <div
      className="recognition-img-frame"
      onClick={() => setFullscreenImg(img6)}
    >
      <img src={img6} alt="Award 2" />
    </div>
  </div>
</section>

{/* ==========================================
   CSR ACTIVITIES – CAMP DETAILS SECTION  
============================================== */}

<section
      id="star-csr"
      style={{
        width: "100%",
        background: "linear-gradient(180deg, #eef6ff 0%, #d8eaff 100%)",
        paddingBottom: "10px",
         maxWidth: "1400px",
    margin: "0 auto",
      }}
    >
      <style>{`
        
        .gallery-modal {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.92);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          opacity: 0;
          pointer-events: none;
          transition: 0.35s ease;
        }
        .gallery-modal.active {
          opacity: 1;
          pointer-events: all;
        }
        .gallery-modal img {
          max-width: 85%;
          max-height: 85%;
          border-radius: 20px;
          box-shadow: 0 25px 80px rgba(0,0,0,0.45);
          animation: zoomIn 0.4s ease;
        }

        @keyframes zoomIn {
          from { transform: scale(0.6); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .modal-close {
          position: absolute;
          top: 25px;
          right: 35px;
          font-size: 42px;
          color: #fff;
          cursor: pointer;
          font-weight: bold;
          z-index: 10001;
          transition: 0.3s ease;
        }
        .modal-close:hover {
          transform: scale(1.1);
          color: #ff4444;
        }

        
        .nav-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255,255,255,0.3);
          color: white;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          font-size: 28px;
          font-weight: bold;
          transition: 0.3s ease;
          z-index: 10001;
          user-select: none;
        }
        .nav-arrow:hover {
          background: rgba(255,255,255,0.25);
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 0 30px rgba(255,255,255,0.4);
        }
        .nav-arrow.left {
          left: 30px;
        }
        .nav-arrow.right {
          right: 30px;
        }

        
        .image-counter {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(10px);
          color: white;
          padding: 10px 24px;
          border-radius: 30px;
          font-size: 16px;
          font-weight: 600;
          z-index: 10001;
        }

      
        .ultra-premium-gallery {
          padding: 40px 10px;
        }
        .section-title-box {
          text-align: center;
          margin-bottom: 60px;
        }
            .section-subtitless {
          color: #0d6efd;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 10px;
        margin-left:auto;
          display: inline-block;
        }
        .section-title-tagline {
          font-size: 18px;
          color: #008cff;
          font-weight: 700;
        }
        .section-title-heading {
          font-size: 40px;
          font-weight: 700;
          color: #0a2b4f;
          margin-top: 10px;
        }
        .section-title-line {
          width: 90px;
          height: 5px;
          background: linear-gradient(120deg, #007bff, #00dbff);
          margin: 18px auto 0;
          border-radius: 20px;
        }

        .ultra-gallery-grid {
          max-width: 1400px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 28px;
        }

        .ultra-card {
          position: relative;
          height: 260px;
          border-radius: 22px;
          overflow: hidden;
          cursor: pointer;
          background: #ffffff10;
          backdrop-filter: blur(6px);
          transition: 0.6s ease;
          box-shadow: 0px 20px 50px rgba(0,0,0,0.18);
          transform-style: preserve-3d;
          perspective: 900px;
          animation: floatCard 9s infinite ease-in-out alternate;
        }

        @keyframes floatCard {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-12px); }
        }

        .ultra-card:hover {
          transform: scale(1.07) rotate3d(1, 1, 0, 5deg);
          box-shadow: 0px 30px 85px rgba(0,0,0,0.28);
        }
        .ultra-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.7s ease;
        }
        .ultra-card:hover img {
          transform: scale(1.25) rotate(-1deg);
        }

        .ultra-shine {
          position: absolute;
          top: -120%;
          left: -120%;
          width: 250%;
          height: 250%;
          background: linear-gradient(
            120deg,
            transparent 40%,
            rgba(255,255,255,0.45),
            transparent 60%
          );
          transform: rotate(20deg);
          transition: 0.7s ease;
        }
        .ultra-card:hover .ultra-shine {
          top: 120%;
          left: 120%;
        }

        .ultra-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.40);
          opacity: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: 0.4s ease;
        }
        .ultra-card:hover .ultra-overlay {
          opacity: 1;
        }

        .ultra-zoom-icon {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(6px);
          border: 3px solid #00c6ff;
          display: flex;
          justify-content: center;
          align-items: center;
          box-shadow: 0 0 25px rgba(0,200,255,0.7);
          transform: scale(0.8);
          transition: 0.4s ease;
          animation: glowingIcon 2s infinite alternate;
        }

        @keyframes glowingIcon {
          0% { box-shadow: 0 0 10px #00c6ff; }
          100% { box-shadow: 0 0 30px #00c6ff; }
        }

        .ultra-card:hover .ultra-zoom-icon {
          transform: scale(1);
        }

        .ultra-zoom-icon svg {
          width: 32px;
          height: 32px;
          stroke: #fff;
          fill: none;
          stroke-width: 2;
        }

      
        .premium-tab-btn {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.4);
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          padding: 12px 28px;
          margin: 0 8px;
          font-weight: 600;
          font-size: 18px;
          border-radius: 9999px;
          cursor: pointer;
        }
        .premium-tab-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 18px rgba(0,0,0,0.15);
        }

        .active-premium-tab {
          background: linear-gradient(135deg, #1d4ed8, #2563eb) !important;
          color: white !important;
          box-shadow: 0 6px 20px rgba(37, 99, 235, 0.45) !important;
          transform: translateY(-3px) scale(1.05);
        }

        
        .premium-3-gallery-container {
          max-width: 1250px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 35px;
        }

        .premium-3-card {
          position: relative;
          height: 320px;
          border-radius: 22px;
          overflow: hidden;
          cursor: pointer;
          background: #fff;
          box-shadow: 0 18px 45px rgba(0,0,0,0.12);
          transition: transform 0.6s ease, box-shadow 0.6s ease;
        }

        .premium-3-card:hover {
          transform: scale(1.06) rotate(-1deg);
          box-shadow: 0 28px 80px rgba(0,0,0,0.20);
        }

        .premium-3-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.7s ease;
        }

        .premium-3-card:hover img {
          transform: scale(1.18);
        }

        .premium-3-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.35);
          opacity: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: opacity 0.35s ease;
        }

        .premium-3-card:hover .premium-3-overlay {
          opacity: 1;
        }

        .premium-3-zoom-icon {
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(4px);
          border: 2px solid #00c2ff;
          display: flex;
          justify-content: center;
          align-items: center;
          transform: scale(0.8);
          transition: 0.35s ease;
          box-shadow: 0 0 22px rgba(0, 194, 255, 0.5);
        }

        .premium-3-card:hover .premium-3-zoom-icon {
          transform: scale(1);
          box-shadow: 0 0 35px rgba(0, 194, 255, 0.8);
        }

        .premium-3-zoom-icon svg {
          width: 30px;
          height: 30px;
          stroke: #fff;
          stroke-width: 2;
          fill: none;
        }

      
        .premium-5-gallery-container {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 25px;
        }

        .premium-5-card {
          position: relative;
          height: 260px;
          border-radius: 22px;
          overflow: hidden;
          cursor: pointer;
          background: #fff;
          transform-style: preserve-3d;
          transition: 0.6s ease;
          box-shadow: 0 18px 45px rgba(0,0,0,0.12);
        }

        .premium-5-card:hover {
          transform: scale(1.06) rotate3d(1, 1, 0, 6deg);
          box-shadow: 0 28px 90px rgba(0,0,0,0.25);
        }

        .premium-5-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.7s ease;
        }
        .premium-5-card:hover img {
          transform: scale(1.22);
        }

        .premium-5-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(0,0,0,0.6) 0%,
            rgba(0,0,0,0.3) 100%
          );
          opacity: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: opacity 0.4s ease;
        }
        .premium-5-card:hover .premium-5-overlay {
          opacity: 1;
        }

        .premium-5-shine {
          position: absolute;
          top: -100%;
          left: -100%;
          width: 250%;
          height: 250%;
          background: linear-gradient(
            120deg,
            transparent 40%,
            rgba(255,255,255,0.45),
            transparent 60%
          );
          transform: rotate(15deg);
          transition: 0.7s ease;
        }
        .premium-5-card:hover .premium-5-shine {
          top: 100%;
          left: 100%;
        }

        .premium-5-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(4px);
          border: 2px solid #00c8ff;
          display: flex;
          justify-content: center;
          align-items: center;
          box-shadow: 0 0 28px rgba(0, 188, 255, 0.7);
        }

        .premium-5-icon svg {
          width: 30px;
          height: 30px;
          stroke: #fff;
          stroke-width: 2;
          fill: none;
        }

        @media (max-width: 768px) {
          .nav-arrow {
            width: 50px;
            height: 50px;
            font-size: 24px;
          }
          .nav-arrow.left { left: 15px; }
          .nav-arrow.right { right: 15px; }
        }
      `}</style>

   
      {activeTab === "first" && (
        <section className="ultra-premium-gallery">
          <div className="section-title-box">
            <h4 className="section-subtitless">CSR Activities – Camp Details</h4>
            <h2 className="section-title-heading">
              Experience excellence through <br /> our comprehensive healthcare services
            </h2>
            <div className="section-title-line"></div>
          </div>

          <div style={{ textAlign: "center", padding: "40px 10px" }}>
            <button
              onClick={() => setActiveTab("first")}
              className={`premium-tab-btn ${activeTab === "first" ? "active-premium-tab" : ""}`}
              style={{ color: activeTab === "first" ? "white" : "#1d4ed8" }}
            >
              Camp Details
            </button>
            <button
              onClick={() => setActiveTab("second")}
              className={`premium-tab-btn ${activeTab === "second" ? "active-premium-tab" : ""}`}
              style={{ color: activeTab === "second" ? "white" : "#1d4ed8" }}
            >
              BLS Training
            </button>
            <button
              onClick={() => setActiveTab("third")}
              className={`premium-tab-btn ${activeTab === "third" ? "active-premium-tab" : ""}`}
              style={{ color: activeTab === "third" ? "white" : "#1d4ed8" }}
            >
              CSR Camps
            </button>
          </div>

          <div className="ultra-gallery-grid">
            {tab1Images.map((item, index) => (
              <div 
                className="ultra-card" 
                key={index} 
                onClick={() => openModal(item, tab1Images, setPopupImage)}
              >
                <img src={item} alt={`Gallery ${index + 1}`} />
                <div className="ultra-overlay">
                  <div className="ultra-zoom-icon">
                    <svg viewBox="0 0 24 24">
                      <circle cx="11" cy="11" r="7" />
                      <path d="M21 21l-5-5" />
                    </svg>
                  </div>
                </div>
                <div className="ultra-shine"></div>
              </div>
            ))}
          </div>

          {popupImage && (
            <div 
              className={`gallery-modal ${popupImage ? "active" : ""}`}
              onKeyDown={(e) => handleKeyPress(e, tab1Images, setPopupImage)}
              tabIndex={0}
            >
              <span className="modal-close" onClick={() => setPopupImage(null)}>&times;</span>
              <div className="nav-arrow left" onClick={() => navigateImage(-1, tab1Images, setPopupImage)}>
                &#8249;
              </div>
              <img src={popupImage} alt="popup-img" />
              <div className="nav-arrow right" onClick={() => navigateImage(1, tab1Images, setPopupImage)}>
                &#8250;
              </div>
              <div className="image-counter">
                {currentIndex + 1} / {tab1Images.length}
              </div>
            </div>
          )}
        </section>
      )}

       
      {activeTab === "second" && (
        <section style={{ background: "linear-gradient(180deg, #eef7ff 0%, #d9ecff 100%)", padding: "20px 20px" }}>
          <div className="section-title-box">
            <h4 className="section-subtitless">CSR Activities Students</h4>
            <h2 className="section-title-heading">CSR Activities – BLS Training for Students</h2>
            <div className="section-title-line"></div>
          </div>

          <div style={{ textAlign: "center", padding: "40px 10px" }}>
            <button
              onClick={() => setActiveTab("first")}
              className={`premium-tab-btn ${activeTab === "first" ? "active-premium-tab" : ""}`}
              style={{ color: activeTab === "first" ? "white" : "#1d4ed8" }}
            >
              Camp Details
            </button>
            <button
              onClick={() => setActiveTab("second")}
              className={`premium-tab-btn ${activeTab === "second" ? "active-premium-tab" : ""}`}
              style={{ color: activeTab === "second" ? "white" : "#1d4ed8" }}
            >
              BLS Training
            </button>
            <button
              onClick={() => setActiveTab("third")}
              className={`premium-tab-btn ${activeTab === "third" ? "active-premium-tab" : ""}`}
              style={{ color: activeTab === "third" ? "white" : "#1d4ed8" }}
            >
              CSR Camps
            </button>
          </div>

          <div className="premium-3-gallery-container">
            {tab2Images.map((photo, index) => (
              <div 
                key={index} 
                className="premium-3-card" 
                onClick={() => openModal(photo, tab2Images, setPopupImage2)}
              >
                <img src={photo} alt={`Gallery ${index + 1}`} />
                <div className="premium-3-overlay">
                  <div className="premium-3-zoom-icon">
                    <svg viewBox="0 0 24 24">
                      <circle cx="11" cy="11" r="7" />
                      <path d="M21 21l-5-5" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {popupImage2 && (
            <div 
              className={`gallery-modal ${popupImage2 ? "active" : ""}`}
              onKeyDown={(e) => handleKeyPress(e, tab2Images, setPopupImage2)}
              tabIndex={0}
            >
              <span className="modal-close" onClick={() => setPopupImage2(null)}>&times;</span>
              <div className="nav-arrow left" onClick={() => navigateImage(-1, tab2Images, setPopupImage2)}>
                &#8249;
              </div>
              <img src={popupImage2} alt="popup" />
              <div className="nav-arrow right" onClick={() => navigateImage(1, tab2Images, setPopupImage2)}>
                &#8250;
              </div>
              <div className="image-counter">
                {currentIndex + 1} / {tab2Images.length}
              </div>
            </div>
          )}
        </section>
      )}

   
      {activeTab === "third" && (
        <section style={{ background: "linear-gradient(180deg, #f3faff 0%, #d8eaff 100%)", padding: "20px 20px" }}>
          <div className="section-title-box">
            <h4 className="section-subtitless">CSR Activities – Camps</h4>
            <h2 className="section-title-heading">Community Healthcare Initiatives</h2>
            <div className="section-title-line"></div>
          </div>

          <div style={{ textAlign: "center", padding: "10px 10px" }}>
            <button
              onClick={() => setActiveTab("first")}
              className={`premium-tab-btn ${activeTab === "first" ? "active-premium-tab" : ""}`}
              style={{ color: activeTab === "first" ? "white" : "#1d4ed8" }}
            >
              Camp Details
            </button>
            <button
              onClick={() => setActiveTab("second")}
              className={`premium-tab-btn ${activeTab === "second" ? "active-premium-tab" : ""}`}
              style={{ color: activeTab === "second" ? "white" : "#1d4ed8" }}
            >
              BLS Training
            </button>
            <button
              onClick={() => setActiveTab("third")}
              className={`premium-tab-btn ${activeTab === "third" ? "active-premium-tab" : ""}`}
              style={{ color: activeTab === "third" ? "white" : "#1d4ed8" }}
            >
              CSR Camps
            </button>
          </div>

          <div className="premium-5-gallery-container">
            {tab3Images.map((photo, index) => (
              <div
                key={index}
                className="premium-5-card"
                onClick={() => openModal(photo, tab3Images, setPopupImage3)}
              >
                <img src={photo} alt={`Gallery ${index + 1}`} />
                <div className="premium-5-overlay">
                  <div className="premium-5-icon">
                    <svg viewBox="0 0 24 24">
                      <circle cx="11" cy="11" r="7" />
                      <path d="M21 21l-5-5" />
                    </svg>
                  </div>
                </div>
                <div className="premium-5-shine" />
              </div>
            ))}
          </div>

          {popupImage3 && (
            <div
              className={`gallery-modal ${popupImage3 ? "active" : ""}`}
              onKeyDown={(e) => handleKeyPress(e, tab3Images, setPopupImage3)}
              tabIndex={0}
            >
              <span className="modal-close" onClick={() => setPopupImage3(null)}>&times;</span>
              <div className="nav-arrow left" onClick={() => navigateImage(-1, tab3Images, setPopupImage3)}>
                &#8249;
              </div>
              <img src={popupImage3} alt="popup" />
              <div className="nav-arrow right" onClick={() => navigateImage(1, tab3Images, setPopupImage3)}>
                &#8250;
              </div>
              <div className="image-counter">
                {currentIndex + 1} / {tab3Images.length}
              </div>
            </div>
          )}
        </section>
      )}
</section>
 
      <StarFooter />
   
    </>
  );
};

export default StarSynergy;
