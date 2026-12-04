import React from "react";
import Header from "./Header";
import Footer from "./Footer";

import mobileMockup from "../assets/images/news-event/news-event.jpg";
import bannerImg from "../assets/images/banners/testimonial-2.jpg";
import whyImage from "../assets/images/banner/00 Synergy First App Launch Standee_CC Oct2025 (1)_page-0001.jpg";

const SynergyFirst = () => {
  return (
    <>
      <Header />

      <style>{`
        .synergy-wrapper {
          background: linear-gradient(135deg, #f8f9fc 0%, #e8f0f7 100%);
          font-family: "Inter", sans-serif;
        }

        /* HERO BANNER */
        .hero-banner {
          position: relative;
          height: 600px;
          display: flex;
          align-items: center;
          justify-content: left;
          text-align: left;
          color: white;
          background: url(${bannerImg}) center/cover no-repeat;
          overflow: hidden;
          vertical-align :center;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
       
        }

        .hero-content {
          position: relative;
          z-index: 10;
          padding: 0 20px;
          animation: fadeInUp 1s ease;
          margin-left: 40px;
          margin-top: 6%;
        }

        .hero-title {
          font-size: 64px;
          font-weight: 900;
          line-height: 1.1;
          text-shadow: 0 4px 20px rgba(0,0,0,0.3);
          margin-bottom: 15px;
        }

        .hero-subtitle {
          font-size: 24px;
          margin-top: 10px;
          font-weight: 300;
          letter-spacing: 1px;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* CONTENT BOX */
        .content-box {
          max-width: 1200px;
          margin: -100px auto 80px;
          background: #fff;
          padding: 60px 50px;
          border-radius: 30px;
          box-shadow: 0px 25px 70px rgba(0,0,0,0.12);
          position: relative;
          z-index: 20;
        }

        .content-title {
          font-size: 36px;
          font-weight: 800;
          color: #06355c;
          margin-bottom: 10px;
        }

        .divider {
          height: 5px;
          width: 100px;
          background: linear-gradient(135deg, #14A2A3, #1f06ff);
          border-radius: 5px;
          margin: 15px 0 35px;
        }

        .content-para {
          color: #444;
          font-size: 18px;
          line-height: 1.8;
          margin-bottom: 22px;
        }

        /* FEATURES GRID */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 35px;
          margin-top: 50px;
        }

        .feature-card {
          background: linear-gradient(135deg, #ffffff 0%, #f9fbfd 100%);
          border-radius: 20px;
          padding: 30px;
          border: 2px solid #e7eaf1;
          position: relative;
          box-shadow: 0px 8px 25px rgba(0,0,0,0.06);
          transition: all 0.4s ease;
          display: flex;
          flex-direction: column;
          gap: 12px;
          overflow: hidden;
        }

        .feature-card::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 8px;
          background: linear-gradient(135deg, #14A2A3, #2311c2ff);
          border-radius: 8px 0 0 8px;
          transition: width 0.4s ease;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0px 15px 40px rgba(20, 162, 163, 0.15);
          border-color: #14A2A3;
        }

        .feature-card:hover::before {
          width: 100%;
          opacity: 0.08;
          border-radius: 20px;
        }

        .feature-title {
          font-size: 22px;
          color: #06355c;
          font-weight: 800;
          position: relative;
          z-index: 1;
        }

        .feature-text {
          font-size: 17px;
          color: #555;
          line-height: 1.7;
          position: relative;
          z-index: 1;
        }

        /* WHY SECTION WITH IMAGE */
        .why-section {
          margin-top: 80px;
          padding: 60px 50px;
          background: linear-gradient(135deg, #f0f8ff 0%, #e6f4f9 100%);
          border-radius: 25px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: center;
          box-shadow: 0px 10px 30px rgba(0,0,0,0.08);
        }

        .why-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .why-title {
          font-size: 34px;
          font-weight: 800;
          color: #06355c;
          margin-bottom: 10px;
        }

        .why-para {
          font-size: 18px;
          color: #444;
          line-height: 1.8;
        }

        .download-title {
          margin-top: 30px;
          font-size: 28px;
          font-weight: 700;
          color: #06355c;
        }

        .why-image-container {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0px 15px 45px rgba(0,0,0,0.15);
          transition: transform 0.4s ease;
        }

        .why-image-container:hover {
          transform: scale(1.03);
        }

        .why-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 20px;
          display: block;
        }

        /* MOBILE MOCKUP SECTION */
        .mockup-section {
          margin: 100px auto 80px;
          text-align: center;
          padding: 0 20px;
        }

        .mockup-img {
          width: 400px;
          max-width: 100%;
          border-radius: 35px;
          box-shadow: 0px 20px 60px rgba(0,0,0,0.2);
          transition: transform 0.4s ease;
        }

        .mockup-img:hover {
          transform: scale(1.05) rotate(2deg);
        }

        .download-btn {
          margin-top: 40px;
          padding: 18px 45px;
          font-size: 20px;
          font-weight: 700;
          color: #fff;
          background: linear-gradient(135deg, #14A2A3, #1f06ff);
          border-radius: 50px;
          border: none;
          cursor: pointer;
          transition: all 0.4s ease;
          box-shadow: 0px 10px 30px rgba(31, 6, 255, 0.25);
          position: relative;
          overflow: hidden;
        }

        .download-btn::before {
          content: "";
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          transition: width 0.5s, height 0.5s;
        }

        .download-btn:hover::before {
          width: 300px;
          height: 300px;
        }

        .download-btn:hover {
          transform: translateY(-8px) scale(1.05);
          box-shadow: 0px 20px 50px rgba(31, 6, 255, 0.4);
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .hero-banner { height: 400px; justify-content: center; text-align: center; }
          .hero-content { margin-left: 0; margin-top: 10%; }
          .hero-title { font-size: 36px; }
          .hero-subtitle { font-size: 16px; }

          .content-box {
            padding: 30px 20px;
            margin: -40px 15px 40px;
            border-radius: 20px;
          }

          .content-title { font-size: 24px; text-align: center; }
          .divider { margin: 10px auto 25px; }
          .content-para { font-size: 15px; text-align: center; }

          .features-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          
          .feature-title { font-size: 18px; }
          .feature-text { font-size: 15px; }

          .why-section {
            grid-template-columns: 1fr;
            padding: 30px 20px;
            gap: 25px;
            text-align: center;
          }
          
          .why-title { font-size: 26px; }
          .why-para { font-size: 15px; }

          .why-image-container {
            order: -1;
          }

          .mockup-img {
            width: 250px;
          }

          .download-btn {
            font-size: 16px;
            padding: 14px 30px;
            width: 100%;
          }
        }
      `}</style>

      <div className="synergy-wrapper">
        {/* HERO BANNER */}
        <section className="hero-banner">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h1 className="hero-title">Synergy First</h1>
            <p className="hero-subtitle">Healthcare at Your Fingertips</p>
          </div>
        </section>

        {/* CONTENT BOX */}
        <div className="content-box">
          <h2 className="content-title">Welcome to Synergy First</h2>
          <div className="divider"></div>

          <p className="content-para">
            Synergy Superspeciality Hospital, Rajkot proudly introduces <strong>Synergy First</strong> —
            a smart and secure mobile app designed to bring advanced healthcare to your fingertips.
          </p>

          <p className="content-para">
            Connect with expert doctors, manage appointments, access reports, and stay updated in real-time.
          </p>

          {/* KEY FEATURES */}
          <h2 className="content-title" style={{ marginTop: "50px" }}>Key Features</h2>
          <div className="divider"></div>

          <div className="features-grid">
            {[
              { title: "Easy Online Appointments", text: "Book, reschedule, or cancel appointments instantly without waiting." },
              { title: "Digital Health Records", text: "View lab reports, prescriptions, and discharge summaries anytime." },
              { title: "Doctor Profiles", text: "Check details of superspecialist doctors and their schedules." },
              { title: "Notifications & Reminders", text: "Get alerts for appointments, reports, and hospital updates." },
              { title: "Health Packages & Services", text: "Explore preventive check-ups & special health services." },
              { title: "User-Friendly Interface", text: "Modern design, smooth experience, perfect for all age groups." }
            ].map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-title">✔ {f.title}</div>
                <div className="feature-text">{f.text}</div>
              </div>
            ))}
          </div>
 
          <div className="why-section">
            <div className="why-content">
  <h2 className="why-title">Why Synergy First?</h2>
  <div className="divider"></div>

  <p className="why-para">
    At Synergy Superspeciality Hospital, Rajkot, we are committed to delivering excellence in healthcare through
    advanced medical technology, experienced specialists, and compassionate care.
    <br /><br />
    <strong>Synergy First</strong> extends that commitment beyond our hospital walls—bringing convenience, trust,
    and expert care straight to your mobile device.
  </p>

  <p className="why-para">
    With Synergy First, patients can easily book appointments, access trusted medical services,
    stay connected with specialists, and receive timely healthcare support—anytime, anywhere.
    Our goal is to simplify your healthcare journey while maintaining the highest standards of
    safety, accuracy, and patient-centric care.
  </p>

  <p className="why-para">
    Because at Synergy, your health is not just our responsibility—it’s our priority.
  </p>
 

              <h3 className="download-title">Download Now</h3>
              <p className="why-para">
                Experience smarter healthcare with Synergy First.<br />
                Available on Google Play – just search <a
                      href={`https://play.google.com/store/apps/details?id=com.synergyprime`}
                       target="_blank"
                    ><strong>"Synergy First"</strong> </a>and get started today.
              </p>
            </div>

            <div className="why-image-container">
              <img src={whyImage} className="why-image" alt="Why Synergy First" />
            </div>
          </div>
        </div>

        {/* MOBILE MOCKUP SECTION */}
        <div className="mockup-section">
          <img src={mobileMockup} className="mockup-img" alt="Mobile App" />
          <br />
           <a
                      href={`https://play.google.com/store/apps/details?id=com.synergyprime`}
                       target="_blank"
                    >
          <button className="download-btn">
         
                      📱 Download Now on Google Play
                    
            
          </button></a>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default SynergyFirst;