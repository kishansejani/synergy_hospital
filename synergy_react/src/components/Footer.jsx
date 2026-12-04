import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Footer = () => {
  const [activeMap, setActiveMap] = useState(1);
  const navigate = useNavigate();

 
  const handleLinkClick = (e, to) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      navigate(to);
    }, 100);
  };

  const maps = {
    1: {
      title: "Synergy",
      src: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d29526.73461886392!2d70.768818!3d22.321821!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959c99f606cc7ad%3A0x8352964fcfd8fc8a!2sSynergy%20Superspeciality%20Hospital!5e0!3m2!1sen!2sin!4v1763441093656!5m2!1sen!2sin"
    },
    2: {
      title: "Star Synergy",
      src:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3692.2590279111664!2d70.78309927208728!3d22.268175699238213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959cbe88e03648b%3A0xef264ca25c83e214!2sStar%20synergy%20hospital!5e0!3m2!1sen!2sin!4v1765781966478!5m2!1sen!2sin" 
    }
  };

  return (
    <footer className="site-footer">
      <style>{`
         
        :root {
  --primary-teal: #14A2A3;
  --primary-blue: #1f06ff;
  --white: #fff;
  --dark: #0a0a0a;
  --glass-bg: rgba(255, 255, 255, 0.85);
  --shadow-sm: 0 2px 10px rgba(31, 6, 255, 0.08);
  --shadow-md: 0 4px 20px rgba(31, 6, 255, 0.12);
  --shadow-lg: 0 8px 30px rgba(31, 6, 255, 0.15);
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
        .site-footer {
          position: relative;
          background: #fff;
         
          overflow: hidden;
        }
          .containers {
  max-width: 1400px;
  margin: 0px auto;
  margin-bottom:1px;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  box-shadow: 0 0 10px rgba(0,0,0,0.1);
}
        .site-footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(circle at 20% 50%, rgba(20, 162, 163, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(31, 6, 255, 0.1) 0%, transparent 50%);
          animation: backgroundPulse 15s ease-in-out infinite;
        }
        @keyframes backgroundPulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }

        .container {
          max-width: 1400px;
          margin: 0 auto;
          
          padding: 0 20px;
          position: relative;
          z-index: 2;
        }

        /* Newsletter Section */
        .site-footer__newsletter {
          margin-bottom: 60px;
          animation: fadeInUp 0.8s ease;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .site-footer__newsletter-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: linear-gradient(135deg, rgba(20, 162, 163, 0.15), rgba(31, 6, 255, 0.1));
          backdrop-filter: blur(20px);
          padding: 20px 50px;
          border-radius: 30px;
          border: 2px solid rgba(20, 162, 163, 0.2);
          gap: 10px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }
    
        .site-footer__newsletter-inner::before {
          content: '';
          position: absolute;
          top: -30%;
          right: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent,
            rgba(20, 162, 163, 0.1),
            transparent
          );
          animation: shimmer 3s linear infinite;
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
          100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        }

        .site-footer__newsletter-inner-title-box h2 {
          font-size: 42px;
          font-weight: 800;
          line-height: 1.2;
          color: #fff;
          background: linear-gradient(135deg, #fff, rgba(20, 162, 163, 0.8));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .newsletter-social-box {
          display: flex;
          gap: 50px;
          margin-top: 5px;
        }

   
.newsletter-social-box a {
  background: #fff;
  width: 90px;          
  height: 90px;
  border-radius: 50%;    
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
  transition: all 0.3s ease;
}

.newsletter-social-box a i {
  font-size: 48px;      
  transition: 0.3s;
}


 
.newsletter-social-box a.fb i { color: #1877f2; }
.newsletter-social-box a.insta i { color: #e1306c; }
.newsletter-social-box a.youtube i { color: #ff0000; }
.newsletter-social-box a.linkedin i { color: #0a66c2; }

.newsletter-social-box a:hover {
  transform: translateY(-6px) scale(1.05);
}

 
        .site-footer__top-inner {
          padding: 20px 0 60px;
        }

     .rows {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr 1.4fr;
  gap: 40px;
}


        /* Footer Widgets */
        .footer-widget__title {
          font-size: 24px;
          font-weight: 800;
          color: #ffffffff;
          margin-bottom: 18px;
          text-align: left;
          position: relative;
        }
        .footer-widget__title::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 50px;
          height: 3px;
          background: linear-gradient(90deg, #14a2a3, #0d6efd);
          border-radius: 2px;
        }

        .footer-widget__contact-list {
          list-style: none;
          padding: 0;
        }

        .footer-widget__contact-list li {
          display: flex;
          gap: 18px;
          margin-bottom: 18px;
          padding: 15px;
          border-radius: 15px;
          background: rgba(255, 255, 255, 0.03);
          transition: all 0.3s ease;
        }
         .footer-widgets__contact-list li {
          display: flex;
          gap: 18px;
          margin-bottom: 18px;
          padding: 15px;
          border-radius: 15px;
          background: rgba(255, 255, 255, 0.03);
          transition: all 0.3s ease;
        }

        .footer-widget__contact-list li:hover {
          background: rgba(20, 162, 163, 0.1);
          transform: translateX(5px);
        }

        .footer-widget__contact-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #14a2a3, #0d6efd);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 5px 15px rgba(20, 162, 163, 0.3);
          transition: all 0.4s ease;
        }

        .footer-widget__contact-list li:hover .footer-widget__contact-icon {
          transform: rotate(360deg) scale(1.1);
        }

        .footer-widget__contact-icon i {
          font-size: 20px;
          color: #fff;
        }

        .footer-widget__contact-content span {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: #14a2a3;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 5px;
        }

        .footer-widget__contact-text {
          font-size: 16px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.6;
        }

        .footer-widget__contact-text a {
          color: rgba(255, 255, 255, 0.9);
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .footer-widget__contact-text a:hover {
          color: #14a2a3;
        }

        /* Services & Quick Links */
        .footer-widget__services-link-list {
          list-style: none;
          padding: 0;
        }

        .footer-widget__services-link-list li {
          margin-bottom: 25px;
          position: relative;
          padding-left: 15px;
        }

        .footer-widget__services-link-list li::before {
          content: '\\f105';
          font-family: 'Font Awesome 6 Free';
          font-weight: 900;
          position: absolute;
          left: 0;
          color: #14a2a3;
          transition: all 0.3s ease;
        }

        .footer-widget__services-link-list li:hover::before {
          left: 5px;
        }

        .footer-widget__services-link-list li a {
           
          color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    font-size: 14px;
    font-weight: normal;
    transition: all 0.3s ease;
    display: inline-block;
    font-family: "Poppins", sans-serif !important;
        }
        .footer-widget__services .footer-widget__title {
  margin-bottom: 26px;
}

            .footer-widget__services-link-list.with-icons li a {
  display: flex;
  align-items: center;
  gap: 14px;         
}

        .footer-widget__services-link-list li a:hover {
          color: #14a2a3;
          transform: translateX(5px);
        }

     
        .footer-widget__map {
          position: relative;
        }

        .map-tabs {
          display: flex;
          gap: 10px;
          margin-bottom: 15px;
        }

        .map-tab {
          flex: 1;
          padding: 5px 10px;
          background: rgba(255, 255, 255, 0.05);
          border: 2px solid rgba(20, 162, 163, 0.3);
          border-radius: 10px;
          color: rgba(255, 255, 255, 0.7);
          font-size: 14px;
          font-weight: normal;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: center;
          text-shadow: 0.2px 0px #fff;
        }

        .map-tab:hover {
          background: rgba(20, 162, 163, 0.1);
          border-color: rgba(20, 162, 163, 0.5);
        }

        .map-tab.active {
          background: linear-gradient(135deg, #14a2a3, #0d6efd);
          border-color: #14a2a3;
          color: #fff;
          box-shadow: 0 5px 15px rgba(20, 162, 163, 0.4);
        }

        .footer-map-frame {
          position: relative;
          overflow: hidden;
          border-radius: 15px;
        }

        .footer-map-frame iframe {
          width: 100%;
          height: 350px;
         
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
          transition: all 0.5s ease;
        }

       
        .site-footer__bottom-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
            padding: 30px 30px; 
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-top: 5px solid #018adaff;
          border-radius: 30px 30px 0 0;
          gap: 30px;
        }
.site-footer__bottom {
  margin-top: 30px;
}

.site-footer__bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 40px;

  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.08),
    rgba(255, 255, 255, 0.04)
  );
  backdrop-filter: blur(14px);

  border-radius: 22px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
}

.site-footer__copyright-text {
  margin-top: 0px;
  font-size: 14px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
}

.site-footer__copyright-text a {
  color: #14a2a3;
  font-weight: 700;
  text-decoration: none;
}

.site-footer__bottom-menu {
  display: flex;
  gap: 28px;
   margin-top:10px;
  list-style: none;
  
 
}

.site-footer__bottom-menu li a {
  font-size: 14px;

  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  position: relative;
}

.site-footer__bottom-menu li a::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 2px;
  background: #14a2a3;
  transition: width 0.3s ease;
}

.site-footer__bottom-menu li a:hover::after {
  width: 100%;
}

        .site-footer__copyright-text {
          color: rgba(255, 255, 255, 0.8);
          margin-top:20px;
          font-size: 15px;
        }

        .site-footer__copyright-text a {
          color: #14a2a3;
          text-decoration: none;
         
          font-weight: 700;
        }

        .site-footer__bottom-menu {
          display: flex;
          gap: 30px;
         
          list-style: none;
          padding: 0;
        }

        .site-footer__bottom-menu li a {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
    
          position: relative;
        }

        .site-footer__bottom-menu li a::after {
          content: '';
          position: absolute;
          bottom: -3px;
          left: 0;
          width: 0;
          height: 2px;
          background: #14a2a3;
          transition: width 0.3s ease;
        }

        .site-footer__bottom-menu li a:hover::after {
          width: 100%;
        }

        @media (max-width: 992px) {
          .rows {
            grid-template-columns: repeat(2, 1fr);
            gap: 30px;
          }
          .newsletter-social-box a { width: 75px; height: 75px; }
          .newsletter-social-box a i { font-size: 38px; }
        }

        @media (max-width: 768px) {
          .site-footer__newsletter-inner {
            flex-direction: column;
            text-align: center;
            padding: 30px 20px;
          }

          .site-footer__newsletter-inner-title-box h2 {
            font-size: 28px;
            margin-bottom: 20px;
          }

          .newsletter-social-box {
            justify-content: center;
            gap: 20px;
          }
          
          .newsletter-social-box a { width: 65px; height: 65px; }
          .newsletter-social-box a i { font-size: 32px; }

          .rows {
            grid-template-columns: 1fr;
            gap: 40px;
            text-align: left;
          }
          
          .footer-widget__title::after { left: 0; transform: none; }
          .footer-widget__contact-list li { 
            justify-content: flex-start; 
            text-align: left;
            padding: 12px 0;
          }
          
          .footer-widget__contact-content span { font-size: 11px; }
          .footer-widget__contact-text { font-size: 14px; }
          .footer-widget__contact-icon { width: 40px; height: 40px; }
          .footer-widget__contact-icon i { font-size: 16px; }

          .site-footer__bottom-inner {
            flex-direction: column;
            margin-bottom: 20px;
            padding: 25px 20px;
            text-align: center;
          }
    
          .site-footer__bottom-menu {
            flex-direction: row;
            flex-wrap: wrap;
            justify-content: center;
            gap: 15px;
            margin-top: 20px;
          }

          .map-tabs {
            flex-direction: row;
          }
          
          .map-tab { font-size: 13px; padding: 10px 5px; }
        }
        
        @media (max-width: 480px) {
          .site-footer__bottom-menu { flex-direction: column; gap: 10px; }
          .newsletter-social-box { gap: 10px; }
          .newsletter-social-box a { width: 55px; height: 55px; }
          .newsletter-social-box a i { font-size: 26px; }
        }

        @keyframes mapFadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .footer-map-frame iframe {
          animation: mapFadeIn 0.5s ease;
        }
      `}</style>

      <div className="containers">
        
        <div className="site-footer__newsletter">
          <div className="site-footer__newsletter-inner">
            <div className="site-footer__newsletter-inner-title-box">
              <h2>Let's Keep in Touch</h2>
            </div>
<div className="newsletter-social-box">
  <a href="https://www.facebook.com/synergyrajkot" target="_blank" rel="noreferrer" className="fb">
    <i className="fab fa-facebook-f"></i>
  </a>
  <a href="https://www.instagram.com/synergyrajkot/?hl=en" target="_blank" rel="noreferrer" className="insta">
    <i className="fab fa-instagram"></i>
  </a>
  <a href="https://www.youtube.com/@synergyhospitalapplication" target="_blank" rel="noreferrer" className="youtube">
    <i className="fab fa-youtube"></i>
  </a>
  <a href="https://in.linkedin.com/company/synergy-superspeciaility-hospital" target="_blank" rel="noreferrer" className="linkedin">
    <i className="fab fa-linkedin-in"></i>
  </a>
</div>

          </div>
        </div>

         
        <div className="site-footer__top">
          <div className="site-footer__top-inner">
            <div className="rows">
              
              <div className="footer-widget__contact-info">
                <h4 className="footer-widget__title">Contact Us</h4>
                <ul className="footer-widget__contact-list">
                
                  <li>
                    <div className="footer-widget__contact-icon">
                      <i className="fa fa-phone-square"></i>
                    </div>
                    <div className="footer-widget__contact-content">
                      <span>Phone Number</span>
                      <p className="footer-widget__contact-text">
                        <a href="tel:0281 6195000">0281 6195000</a><br />
                        <a href="tel:+91 95121 40059">+91 95121 40059</a>
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="footer-widget__contact-icon">
                      <i className="fas fa-envelope"></i>
                    </div>
                    <div className="footer-widget__contact-content">
                      <span>Email</span>
                      <p className="footer-widget__contact-text">
                        <a href="mailto:enquiry@synergyhospital.co.in">enquiry@synergyhospital.co.in</a>
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="footer-widget__contact-icon">
                      <i className="fas fa-map"></i>
                    </div>
                    <div className="footer-widget__contact-content">
                      <span>Address</span>
                      <p className="footer-widget__contact-text">150ft Ring Road, Ayodhya Chowk, Synergy Circle, Rajkot-360005, Gujarat, India</p>
                    </div>
                  </li>
                </ul>
              </div>

            
<div className="footer-widget__services">
  <h4 className="footer-widget__title">Patient Care</h4>
  <ul className="footer-widget__services-link-list with-icons">
    <li>
      <a href="/opd-service" onClick={(e) => handleLinkClick(e, '/opd-service')}>
        <i className="fas fa-stethoscope"></i> OPD Services
      </a>
    </li>
    <li>
      <a href="/room-facilities" onClick={(e) => handleLinkClick(e, '/room-facilities')}>
        <i className="fas fa-procedures"></i> Inpatient Services
      </a>
    </li>
    <li>
      <a href="/emergency-services" onClick={(e) => handleLinkClick(e, '/emergency-services')}>
        <i className="fas fa-ambulance"></i> Emergency
      </a>
    </li>
    <li>
      <a href="/health-checkup" onClick={(e) => handleLinkClick(e, '/health-checkup')}>
        <i className="fas fa-notes-medical"></i> Health Packages
      </a>
    </li>
    <li>
      <a href="/admission-process" onClick={(e) => handleLinkClick(e, '/admission-process')}>
        <i className="fas fa-sign-in-alt"></i> Admission / Discharge
      </a>
    </li>
    <li>
      <a href="/patient-rights" onClick={(e) => handleLinkClick(e, '/patient-rights')}>
        <i className="fas fa-user-shield"></i> Patient's Rights
      </a>
    </li>
  </ul>
</div>



<div className="footer-widget__services">
  <h4 className="footer-widget__title">Information Desk</h4>
  <ul className="footer-widget__services-link-list with-icons">
    <li>
      <a href="/visiting-hours" onClick={(e) => handleLinkClick(e, '/visiting-hours')}>
        <i className="fas fa-clock"></i> Visiting Hours
      </a>
    </li>
    <li>
      <a href="/hospital-rules" onClick={(e) => handleLinkClick(e, '/hospital-rules')}>
        <i className="fas fa-clipboard-list"></i> Hospital Rules
      </a>
    </li>
    <li>
      <a href="/billing-procedure" onClick={(e) => handleLinkClick(e, '/billing-procedure')}>
        <i className="fas fa-file-invoice"></i> Billing Procedure
      </a>
    </li>
    <li>
      <a href="/insurance-providers" onClick={(e) => handleLinkClick(e, '/insurance-providers')}>
        <i className="fas fa-hand-holding-medical"></i> Insurance Providers
      </a>
    </li>
    <li>
      <a href="/Synergyhome" onClick={(e) => handleLinkClick(e, '/Synergyhome')}>
        <i className="fas fa-id-card"></i> TPA Desk
      </a>
    </li>
  </ul>
</div>



 
              <div className="footer-widget__map">
                <h4 className="footer-widget__title">Locate Us</h4>
                <div className="map-tabs">
                  <div 
                    className={`map-tab ${activeMap === 1 ? 'active' : ''}`}
                    onClick={() => setActiveMap(1)}
                  >
                    <i className="fas fa-hospital"></i> Synergy
                  </div>
                  <div 
                    className={`map-tab ${activeMap === 2 ? 'active' : ''}`}
                    onClick={() => setActiveMap(2)}
                  >
                    <i className="fas fa-hospital"></i> Star Synergy
                  </div>
                </div>
                <div className="footer-map-frame">
                  <iframe
                    key={activeMap}
                    src={maps[activeMap].src}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={maps[activeMap].title}
                  ></iframe>
                </div>
              </div>

            </div>
          </div>
        </div>

        
        <div className="site-footer__bottom">
          <div className="site-footer__bottom-inner">
            <div className="site-footer__copyright">
              <p className="site-footer__copyright-text">
                Copyright © 2026 <a href="#">Synergy Superspeciality Hospital</a>. All rights reserved.
              </p>
            </div>
            <ul className="site-footer__bottom-menu">
              <li><a href="/terms-conditions" onClick={(e) => handleLinkClick(e, '/terms-conditions')}>Terms & Conditions</a></li>
              <li><a href="/privacy-policy" onClick={(e) => handleLinkClick(e, '/privacy-policy')}>Privacy Policy</a></li>
              <li><a href="/contact-us" onClick={(e) => handleLinkClick(e, '/contact-us')}>Contact Us</a></li>
            </ul>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;