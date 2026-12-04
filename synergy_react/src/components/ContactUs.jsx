import React, { useState, useEffect } from "react";
import headerImg from "../assets/images/banners/contact-us.jpg";
import Header from "./Header";
import Footer from "./Footer";
import qrImg from "../assets/images/contact/qrcode.png";
import '../assets/css/custom.css';



const ContactUs = () => {
  const [activeMap, setActiveMap] = useState(1);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.animationPlayState = "running";
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = document.querySelectorAll(".animate-left, .animate-right");
    elements.forEach((el) => {
      el.style.animationPlayState = "paused";
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const locations = {
    1: {
      name: "Synergy Hospital",
      address: " 150ft Ring Road, Ayodhya Chowk, Synergy Circle, Rajkot-360005, Gujarat, India",
      helpline: "0281 6195000 | +91 95121 40059",
      emergency: "0281 6195050/60 | +91 95121 40058",
      email: "enquiry@synergyhospital.co.in",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d29526.73461886392!2d70.768818!3d22.321821!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959c99f606cc7ad%3A0x8352964fcfd8fc8a!2sSynergy%20Superspeciality%20Hospital!5e0!3m2!1sen!2sus!4v1763699779173!5m2!1sen!2sus",
      liveMapLink: "https://maps.app.goo.gl/4dgpZujaeJdQHUrX6"
    },
    2: {
      name: "Star Synergy Hospital",
      address: "Somana Society, Opposite Vishweshwar Mahadev Temple, Mavdi Main Road, Chandreshnagar, Rajkot-360004, Gujarat, India",
      helpline : "+91 95121 40088 | 0281 6185000",
      emergency : "+91 95121 40091 | 0281 6185050",
      email: "star_enquiry@synergyhospital.co.in",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3692.2590279111664!2d70.78309927208728!3d22.268175699238213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959cbe88e03648b%3A0xef264ca25c83e214!2sStar%20synergy%20hospital!5e0!3m2!1sen!2sin!4v1765781966478!5m2!1sen!2sin",
      liveMapLink: "https://maps.app.goo.gl/4dgpZujaeJdQHUrX6"
    }
  };

  const currentLocation = locations[activeMap];

  return (
    <>
    <Header/>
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
            padding: 10px 0;
            background: linear-gradient(90deg, #064972, #064972, #064972);
            color: #ffffffff;
            padding-left: 20px;
            padding-right: 20px;
          }

          .page-header__bottom h3 {
            margin: 0;
            font-size: 32px;
            font-weight: 700;
            color: var(--careon-black);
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
            color: var(--careon-black);
          }

          .thm-breadcrumb li a {
            font-weight: 600;
            color: var(--careon-black);
          }
          .contact-left-p1
          {
              max-width: 60%;
              display: inline-block;
          }
          .contact-left-p2
          {
              max-width: 35%;
              float : right;
              margin-top: 35px;
          }
        `}</style>

        <div
          className="page-header__bg"
          style={{ backgroundImage: `url(${headerImg})` }}
        ></div>
      </section>

      <section className="containeraa">
        <div className="page-header__bottom">
          <h3>Contact Us</h3>
          <ul className="thm-breadcrumb list-unstyled">
            <li><a href="/">Home / Contact Us</a></li>
          </ul>
        </div>
      </section>

      <section className="contact-sections">
        <div className="containerwww">
         
          <div className="location-selector">
            <button
              className={`location-btn ${activeMap === 1 ? 'active' : ''}`}
              onClick={() => setActiveMap(1)}
            >
              <i className="fa fa-hospital"></i> Synergy Hospital
            </button>
            <button
              className={`location-btn ${activeMap === 2 ? 'active' : ''}`}
              onClick={() => setActiveMap(2)}
            >
              <i className="fa fa-star"></i> Star Synergy Hospital
            </button>
          </div>

          <div className="contact-wrapper">
            <div className="contact-info animate-left" key={`info-${activeMap}`}>
            <h2>Get In Touch - {currentLocation.name}</h2>
            <div className=" contact-left-p1 animate-left"  >
                

                  <div className="info-box">
                    <div className="icon">
                      <i className="fa fa-map-marker-alt"></i>
                    </div>
                    <div className="info-text">
                      <h3>Address</h3>
                      <p>{currentLocation.address}</p>
                    </div>
                  </div>
    
                  <div className="info-box">
                    <div className="icon">
                      <i className="fa fa-phone"></i>
                    </div>
                    <div className="info-text">
                      <h3>Contact Number</h3>
                      <p>
                        <strong>Helpline:</strong> {currentLocation.helpline}<br />
                        <strong>Emergency:</strong> {currentLocation.emergency}
                      </p>
                    </div>
                  </div>
    
                  <div className="info-box">
                    <div className="icon">
                      <i className="fa fa-envelope"></i>
                    </div>
                    <div className="info-text">
                      <h3>Send Us Mail</h3>
                      <p>{currentLocation.email}</p>
                    </div>
                  </div>
            </div>
            
            <div className=" contact-left-p2 animate-right" >
                
              <div className="qr-feedback-box">
                <h3>Scan Below QR Code & Give Your Valuable Feedback</h3>
                <div className="qr-code-container">
                  <img src={qrImg} alt="Feedback QR Code" className="qr-code-img" />
                </div>
              </div>
              
            </div>
            
              

              
              
            </div>

            <div className="contact-map animate-right" key={`map-${activeMap}`}>
              <iframe
                src={currentLocation.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${currentLocation.name} Map`}
              ></iframe>
            </div>

            <div className="floating-circle circle1"></div>
            <div className="floating-circle circle2"></div>
            <div className="floating-circle circle3"></div>
          </div>
        </div>

        <style>{`
          .contact-sections { 
            padding: 100px 20px; 
            background: linear-gradient(135deg, #14A2A3, #1f06ff); 
            color: #fff; 
            position: relative; 
            overflow: hidden; 
            font-family: 'Inter', sans-serif; 
          }

          .location-selector {
            display: flex;
            gap: 20px;
            justify-content: center;
            margin-bottom: 60px;
            flex-wrap: wrap;
          }

          .location-btn {
            padding: 16px 40px;
            font-size: 18px;
            font-weight: 700;
            border: 3px solid rgba(255, 255, 255, 0.3);
            background: rgba(255, 255, 255, 0.1);
            color: #fff;
            border-radius: 50px;
            cursor: pointer;
            transition: all 0.4s ease;
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            gap: 12px;
          }

          .location-btn i {
            font-size: 20px;
          }

          .location-btn:hover {
            transform: translateY(-5px);
            background: rgba(255, 255, 255, 0.2);
            border-color: rgba(255, 255, 255, 0.5);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          }

          .location-btn.active {
            background: #fff;
            color: #14A2A3;
            border-color: #fff;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
            transform: translateY(-8px) scale(1.05);
          }

          .contact-section h2 { 
            font-size: 42px; 
            margin-bottom: 50px; 
            font-weight: 800; 
            text-transform: uppercase; 
            letter-spacing: 1px; 
            position: relative; 
          }
          
          .contact-wrapper { 
            display: flex; 
            flex-wrap: wrap; 
            gap: 40px; 
            align-items: stretch; 
            justify-content: space-between; 
            position: relative; 
            z-index: 2; 
          }

          .contact-info {
            flex: 1 1 450px;
          }

          .info-box { 
            display: flex; 
            align-items: flex-start; 
            gap: 20px; 
            margin-top: 40px; 
            background: rgba(255, 255, 255, 0.1); 
            padding: 20px; 
            border-radius: 15px; 
            transition: 0.3s all; 
          }
          
          .info-box:hover { 
            transform: translateY(-5px); 
            background: rgba(255, 255, 255, 0.2); 
          }
          
          .icon { 
            font-size: 32px; 
            color: #fff; 
            background: rgba(255,255,255,0.15); 
            padding: 15px; 
            border-radius: 50%; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            transition: 0.3s all; 
          }
          
          .info-box:hover .icon { 
            background: #fff; 
            color: #14A2A3; 
            transform: scale(1.1); 
          }
          
          .info-text h3 { 
            font-size: 20px; 
            margin-bottom: 5px; 
            font-weight: 700; 
          }
          
          .info-text p { 
            font-size: 16px; 
            line-height: 1.6; 
          }

          .qr-feedback-box {
            margin-top: 5px;
            background: rgba(255, 255, 255, 0.15);
            padding: 30px;
            border-radius: 20px;
            text-align: center;
            transition: 0.3s all;
            border: 2px solid rgba(255, 255, 255, 0.2);
          }

          .qr-feedback-box:hover {
            transform: translateY(-5px);
            background: rgba(255, 255, 255, 0.25);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
          }

          .qr-feedback-box h3 {
            font-size: 25px;
            font-weight: 600;
            margin-bottom: 25px;
            color: #fff;
           
            letter-spacing: 0.5px;
            line-height: 45px;
          }

          .qr-code-container {
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
            background: #fff;
            border-radius: 15px;
            max-width: 250px;
            margin: 0 auto;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          }

          .qr-code-img {
            width: 100%;
            height: auto;
            max-width: 200px;
            display: block;
          }
          
          .btn-map { 
            display: inline-block; 
            margin-top: 25px; 
            padding: 14px 35px; 
            background: #fff; 
            color: #14A2A3; 
            font-weight: 700; 
            border-radius: 50px; 
            text-decoration: none; 
            transition: 0.3s all; 
          }
          
          .btn-map:hover { 
            background: #14A2A3; 
            color: #fff; 
            transform: scale(1.05); 
          }
          
          .contact-map { 
            flex: 1 1 500px; 
            min-height: 450px; 
            overflow: hidden; 
            animation: fadeInRight 1s ease forwards; 
          }
          
          .floating-circle { 
            position: absolute; 
            border-radius: 50%; 
            opacity: 0.15; 
            animation: floatCircle 12s linear infinite; 
            z-index: 1; 
          }
          
          .circle1 { 
            width: 200px; 
            height: 200px; 
            background: #fff; 
            top: -50px; 
            left: -50px; 
            animation-delay: 0s; 
          }
          
          .circle2 { 
            width: 150px; 
            height: 150px; 
            background: #fff; 
            bottom: 50px; 
            left: 150px; 
            animation-delay: 3s; 
          }
          
          .circle3 { 
            width: 100px; 
            height: 100px; 
            background: #fff; 
            top: -80px; 
            right: 20px; 
            animation-delay: 6s; 
          }
          
          @keyframes floatCircle { 
            0%, 100% { transform: translateY(0) translateX(0); } 
            50% { transform: translateY(-30px) translateX(20px); } 
          }
          
          @keyframes fadeInLeft { 
            0% { opacity: 0; transform: translateX(-50px); } 
            100% { opacity: 1; transform: translateX(0); } 
          }
          
          @keyframes fadeInRight { 
            0% { opacity: 0; transform: translateX(50px); } 
            100% { opacity: 1; transform: translateX(0); } 
          }
          
          @media (max-width: 900px) { 
            .contact-wrapper { 
              flex-direction: column; 
            } 
            .contact-map { 
              min-height: 300px; 
            }
            .location-selector {
              flex-direction: column;
              align-items: stretch;
            }
            .location-btn {
              justify-content: center;
            }
            .qr-code-container {
              max-width: 200px;
            }
            .qr-code-img {
              max-width: 160px;
            }
            .page-header { height: 260px !important; }
            .page-header__bg { top: 70px !important; }
            .page-header__bottom { flex-direction: column !important; text-align: center; gap: 10px; padding: 15px 10px; }
            .page-header__bottom h3 { font-size: 24px; }
            .thm-breadcrumb li { font-size: 14px; }
          }
          
          @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css');
        `}</style>
      </section>
      <Footer/>
    </>
  );
};

export default ContactUs;